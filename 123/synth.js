// NEON BEAT - Web Audio Procedural Music & Sound FX Engine

class SynthEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.bpm = 120;
    this.schedulerTimerId = null;
    
    // Audio Clock Tracking
    this.startTime = 0;
    this.nextStepTime = 0.0;
    this.currentStep = 0;
    
    // Settings
    this.lookahead = 25.0; // ms
    this.scheduleAheadTime = 0.1; // seconds
    
    // Sequencer Data
    this.activeSong = null;
    this.totalSteps = 256; // 16 bars * 16 steps
    
    // Master nodes
    this.masterVolume = null;
    this.delayNode = null;
    this.delayFeedback = null;
  }

  init() {
    if (this.ctx) return;
    
    // Create Audio Context
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioContextClass();
    
    // Master Volume Setup
    this.masterVolume = this.ctx.createGain();
    this.masterVolume.gain.setValueAtTime(0.5, this.ctx.currentTime);
    
    // Delay/Echo Effect Setup
    this.delayNode = this.ctx.createDelay(1.0);
    this.delayNode.delayTime.setValueAtTime(0.3, this.ctx.currentTime); // 300ms echo
    
    this.delayFeedback = this.ctx.createGain();
    this.delayFeedback.gain.setValueAtTime(0.35, this.ctx.currentTime); // 35% feedback
    
    // Routing: Synth -> Delay -> Master
    //          Synth -> Master
    this.delayNode.connect(this.delayFeedback);
    this.delayFeedback.connect(this.delayNode);
    
    this.delayNode.connect(this.masterVolume);
    this.masterVolume.connect(this.ctx.destination);
  }

  // --- Sound FX Generation ---
  
  // Play hit feedback sound (e.g. key press or perfect hit)
  playHitSound(pitch = 440, type = 'sine', duration = 0.08) {
    if (!this.ctx) return;
    this.resumeContext();
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(pitch, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(pitch / 2, this.ctx.currentTime + duration);
    
    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(this.masterVolume);
    
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  playMissSound() {
    if (!this.ctx) return;
    this.resumeContext();
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(100, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(60, this.ctx.currentTime + 0.15);
    
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18);
    
    osc.connect(gain);
    gain.connect(this.masterVolume);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.18);
  }

  // --- Drum Synthesizers ---

  playKick(time) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.frequency.setValueAtTime(150, time);
    osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.1);
    
    gain.gain.setValueAtTime(1.0, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);
    
    osc.connect(gain);
    gain.connect(this.masterVolume);
    
    osc.start(time);
    osc.stop(time + 0.12);
  }

  playSnare(time) {
    // White Noise Snare
    const bufferSize = this.ctx.sampleRate * 0.15; // 150ms
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noiseNode = this.ctx.createBufferSource();
    noiseNode.buffer = buffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1000;
    
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.3, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.15);
    
    noiseNode.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterVolume);
    
    // Snare tone body
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180, time);
    oscGain.gain.setValueAtTime(0.2, time);
    oscGain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
    
    osc.connect(oscGain);
    oscGain.connect(this.masterVolume);
    
    noiseNode.start(time);
    osc.start(time);
    
    noiseNode.stop(time + 0.15);
    osc.stop(time + 0.15);
  }

  playHihat(time) {
    const bufferSize = this.ctx.sampleRate * 0.04; // 40ms
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noiseNode = this.ctx.createBufferSource();
    noiseNode.buffer = buffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 8000;
    
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.12, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);
    
    noiseNode.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterVolume);
    
    noiseNode.start(time);
    noiseNode.stop(time + 0.04);
  }

  // --- Melodic Synthesizers ---
  
  playBass(time, pitch, duration) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    
    osc.type = 'sawtooth';
    osc.frequency.value = pitch;
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, time);
    filter.frequency.exponentialRampToValueAtTime(800, time + 0.05);
    filter.frequency.exponentialRampToValueAtTime(150, time + duration);
    
    gain.gain.setValueAtTime(0.2, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterVolume);
    
    osc.start(time);
    osc.stop(time + duration);
  }

  playLead(time, pitch, duration) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.value = pitch;
    
    // Add simple vibrato
    const vibrato = this.ctx.createOscillator();
    const vibratoGain = this.ctx.createGain();
    vibrato.frequency.value = 6; // 6Hz vibrato
    vibratoGain.gain.value = 4; // Freq pitch swing
    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc.frequency);
    
    gain.gain.setValueAtTime(0.15, time);
    gain.gain.linearRampToValueAtTime(0.15, time + duration - 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    
    osc.connect(gain);
    gain.connect(this.masterVolume);
    // Connect to echo delay unit too
    gain.connect(this.delayNode);
    
    vibrato.start(time);
    osc.start(time);
    
    vibrato.stop(time + duration);
    osc.stop(time + duration);
  }

  // --- Sequencer & Loop Setup ---
  
  startSequencer(song, startStep = 0, onStepCallback) {
    this.init();
    this.resumeContext();
    
    this.activeSong = song;
    this.bpm = song.bpm;
    this.totalSteps = song.patternLength * 16; // 16 steps per pattern
    
    this.isPlaying = true;
    this.currentStep = startStep;
    
    // Align start timing
    this.startTime = this.ctx.currentTime + 0.1;
    this.nextStepTime = this.startTime;
    
    this.schedulerTimerId = setInterval(() => {
      this.scheduler(onStepCallback);
    }, this.lookahead);

    return this.startTime;
  }

  stopSequencer() {
    this.isPlaying = false;
    if (this.schedulerTimerId) {
      clearInterval(this.schedulerTimerId);
      this.schedulerTimerId = null;
    }
  }

  resumeContext() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  scheduler(onStepCallback) {
    // Schedule notes while nextStepTime falls in scheduling window
    while (this.nextStepTime < this.ctx.currentTime + this.scheduleAheadTime) {
      this.scheduleStep(this.currentStep, this.nextStepTime);
      
      // Trigger callback to sync game loops visually
      if (onStepCallback) {
        onStepCallback(this.currentStep, this.nextStepTime);
      }
      
      this.advanceStep();
    }
  }

  advanceStep() {
    // Move to next 16th note step
    const secondsPerStep = 60.0 / this.bpm / 4.0; // 16th note duration
    this.nextStepTime += secondsPerStep;
    
    this.currentStep++;
    // Loop/stop handling happens inside game manager or when step reaches limit
  }

  scheduleStep(step, time) {
    if (!this.activeSong) return;
    
    const pIndex = Math.floor(step / 16) % this.activeSong.patterns.length;
    const stepInPattern = step % 16;
    const pattern = this.activeSong.patterns[pIndex];
    
    // 1. Kick Drum (Typically steps 0, 4, 8, 12)
    if (pattern.kick[stepInPattern]) {
      this.playKick(time);
    }
    
    // 2. Snare Drum (Typically steps 4, 12)
    if (pattern.snare[stepInPattern]) {
      this.playSnare(time);
    }
    
    // 3. Hihat (Various steps)
    if (pattern.hihat[stepInPattern]) {
      this.playHihat(time);
    }
    
    // 4. Bass synth
    const bassNote = pattern.bass[stepInPattern];
    if (bassNote) {
      const freq = this.midiToFreq(bassNote);
      const stepDuration = 60.0 / this.bpm / 4.0;
      this.playBass(time, freq, stepDuration * 0.95);
    }
    
    // 5. Lead Melody synth
    const leadNote = pattern.lead[stepInPattern];
    if (leadNote) {
      const freq = this.midiToFreq(leadNote);
      const stepDuration = 60.0 / this.bpm / 4.0;
      // Melody note can be slightly longer (e.g. 1.5 steps)
      this.playLead(time, freq, stepDuration * 1.4);
    }
  }

  midiToFreq(note) {
    return 440 * Math.pow(2, (note - 69) / 12);
  }

  // --- Helper to Generate Playable Static Game Charts ---
  // Generates note timestamps and lanes matching sequencer lead/snare melodies.
  generateChart(song) {
    const notes = [];
    const bpm = song.bpm;
    const secondsPerStep = 60.0 / bpm / 4.0;
    const totalPatterns = song.patternLength; // e.g. 8 patterns
    const totalSteps = totalPatterns * 16;
    
    for (let step = 0; step < totalSteps; step++) {
      const pIndex = Math.floor(step / 16) % song.patterns.length;
      const stepInPattern = step % 16;
      const pattern = song.patterns[pIndex];
      const time = step * secondsPerStep;
      
      // Let's map lead melody notes to game lanes
      const leadNote = pattern.lead[stepInPattern];
      if (leadNote) {
        // Map lead pitch class to one of the 4 lanes (0, 1, 2, 3)
        // A simple mod:
        const lane = (leadNote % 4);
        notes.push({
          time: time,
          lane: lane,
          hit: false
        });
      } else {
        // If there's no lead note, add a snare drum hit occasionally in lane 0 or 3
        const snare = pattern.snare[stepInPattern];
        if (snare) {
          const lane = (step % 2 === 0) ? 0 : 3;
          notes.push({
            time: time,
            lane: lane,
            hit: false
          });
        }
      }
    }
    
    // Return sorted notes list
    return notes.sort((a, b) => a.time - b.time);
  }
}

// Global Synth Engine instance
const synth = new SynthEngine();
