// NEON BEAT - Game Engine

// --- Song Patterns and Database ---
// MIDI Note helper: 0 is Rest.
// Lanes mapping will use Note % 4.
const SONGS = [
  {
    id: "neon-drive",
    title: "NEON DRIVE",
    bpm: 120,
    difficulty: "Normal",
    difficultyClass: "diff-normal",
    patternLength: 8, // 8 patterns of 16 steps = 128 steps
    patterns: [
      // Pattern 0: Intro (Bass & hihats)
      {
        kick:  [1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0],
        snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
        hihat: [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,1],
        bass:  [45,0,45,0, 48,0,48,0, 50,0,50,0, 47,0,47,0],
        lead:  [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
      },
      // Pattern 1: Melodic buildup
      {
        kick:  [1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0],
        snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
        hihat: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,1],
        bass:  [45,0,45,45, 48,0,48,48, 50,0,50,50, 47,0,47,47],
        lead:  [57,0,60,0, 62,0,64,0, 67,0,64,0, 62,0,60,0]
      },
      // Pattern 2: Main Theme
      {
        kick:  [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0],
        snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
        hihat: [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
        bass:  [45,45,45,45, 48,48,48,48, 50,50,50,50, 47,47,47,47],
        lead:  [69,0,69,72, 0,74,0,76, 0,74,0,72, 69,0,67,69]
      },
      // Pattern 3: High Theme Variation
      {
        kick:  [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0],
        snare: [0,0,0,0, 1,0,0,0, 0,0,1,0, 1,0,0,0],
        hihat: [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
        bass:  [45,45,45,45, 48,48,48,48, 50,50,50,50, 47,47,47,47],
        lead:  [72,0,72,76, 0,77,0,79, 0,77,0,76, 74,0,72,74]
      }
    ],
    sequence: [0, 1, 2, 3, 2, 3, 2, 0] // 8 patterns total
  },
  {
    id: "cosmic-pulse",
    title: "COSMIC PULSE",
    bpm: 140,
    difficulty: "Hard",
    difficultyClass: "diff-hard",
    patternLength: 8,
    patterns: [
      // Pattern 0: Intro (Fast tempo)
      {
        kick:  [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0],
        snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
        hihat: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,1,1,1],
        bass:  [40,40,40,40, 40,40,40,40, 43,43,43,43, 45,45,45,45],
        lead:  [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
      },
      // Pattern 1: Arpeggiated buildup
      {
        kick:  [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0],
        snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
        hihat: [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
        bass:  [40,40,40,40, 40,40,40,40, 43,43,43,43, 45,45,45,45],
        lead:  [64,67,71,76, 64,67,71,76, 67,71,74,79, 69,72,76,81]
      },
      // Pattern 2: Heavy Techno melody
      {
        kick:  [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
        snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,1,1],
        hihat: [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
        bass:  [40,40,43,40, 40,40,43,40, 43,43,45,43, 45,45,48,45],
        lead:  [76,0,74,76, 0,79,0,76, 74,74,76,74, 71,0,74,0]
      },
      // Pattern 3: Peak intensity
      {
        kick:  [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
        snare: [0,0,1,0, 1,0,0,1, 0,0,1,0, 1,0,1,1],
        hihat: [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
        bass:  [40,40,43,40, 40,40,43,40, 43,43,45,43, 45,45,48,45],
        lead:  [76,79,81,83, 81,79,76,74, 76,74,76,79, 81,83,86,88]
      }
    ],
    sequence: [0, 1, 2, 2, 3, 3, 2, 1] // 8 patterns total
  },
  {
    id: "cyber-chill",
    title: "CYBER CHILL",
    bpm: 96,
    difficulty: "Easy",
    difficultyClass: "diff-easy",
    patternLength: 8,
    patterns: [
      // Pattern 0: Intro (Chill beat)
      {
        kick:  [1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0],
        snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
        hihat: [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0],
        bass:  [48,0,0,0, 48,0,0,0, 52,0,0,0, 50,0,0,0],
        lead:  [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
      },
      // Pattern 1: Smooth chords
      {
        kick:  [1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0],
        snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
        hihat: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
        bass:  [48,0,48,0, 48,0,48,0, 52,0,52,0, 50,0,50,0],
        lead:  [60,0,64,0, 67,0,72,0, 64,0,67,0, 62,0,59,0]
      },
      // Pattern 2: Ambient Lead
      {
        kick:  [1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0],
        snare: [0,0,0,0, 1,0,0,0, 0,0,1,0, 1,0,0,0],
        hihat: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
        bass:  [48,0,48,0, 48,0,48,0, 52,0,52,0, 50,0,50,0],
        lead:  [72,0,0,67, 0,0,64,0, 72,0,0,69, 0,0,67,0]
      }
    ],
    sequence: [0, 1, 2, 1, 2, 1, 2, 0] // 8 patterns total
  }
];

class GameManager {
  constructor() {
    this.gameState = 'MENU'; // MENU, PLAYING, RESULTS, PAUSED
    
    // Song configurations
    this.selectedSong = SONGS[0];
    this.scrollSpeed = 3.0;
    this.audioOffset = 0.0; // in seconds
    
    // Notes track chart
    this.notes = [];
    this.totalNotesCount = 0;
    
    // Live Game Stats
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.perfectCount = 0;
    this.goodCount = 0;
    this.missCount = 0;
    
    // Visual Canvas Config
    this.canvas = null;
    this.ctx = null;
    this.lanesCount = 4;
    this.keysPressed = [false, false, false, false];
    
    // Time tracking
    this.startTime = null;
    this.pauseTime = 0;
    this.accumulatedPauseDuration = 0;
    this.duration = 0; // Song duration in seconds
    
    // Visual effects
    this.particles = [];
    this.laneFlashes = [0, 0, 0, 0]; // Timestamps for hit flashes
    
    // Web Audio Analyser
    this.analyser = null;
    this.frequencyData = null;
    
    // HTML elements references
    this.dom = {};
  }

  init() {
    this.canvas = document.getElementById('game-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());

    // Cache DOM Elements
    this.dom.menuScreen = document.getElementById('menu-screen');
    this.dom.gameScreen = document.getElementById('game-screen');
    this.dom.resultsScreen = document.getElementById('results-screen');
    this.dom.pauseOverlay = document.getElementById('pause-overlay');
    this.dom.songCards = document.getElementById('song-cards');
    
    this.dom.speedSlider = document.getElementById('speed-slider');
    this.dom.speedVal = document.getElementById('speed-val');
    this.dom.offsetSlider = document.getElementById('offset-slider');
    this.dom.offsetVal = document.getElementById('offset-val');
    
    this.dom.liveSongTitle = document.getElementById('live-song-title');
    this.dom.liveScore = document.getElementById('live-score');
    this.dom.liveAccuracy = document.getElementById('live-accuracy');
    this.dom.liveMaxCombo = document.getElementById('live-max-combo');
    this.dom.songProgress = document.getElementById('song-progress');
    this.dom.judgementText = document.getElementById('judgement-text');
    this.dom.comboContainer = document.getElementById('combo-container');
    this.dom.comboNum = document.getElementById('combo-num');
    
    this.dom.resultSongTitle = document.getElementById('result-song-title');
    this.dom.resultGrade = document.getElementById('result-grade');
    this.dom.statPerfect = document.getElementById('stat-perfect');
    this.dom.statGood = document.getElementById('stat-good');
    this.dom.statMiss = document.getElementById('stat-miss');
    this.dom.resultMaxCombo = document.getElementById('result-max-combo');
    this.dom.resultScore = document.getElementById('result-score');
    
    // Bind Controls
    this.bindEvents();
    
    // Initialize Song Cards UI
    this.renderSongCards();
    
    // Start drawing loop (runs always, updates based on state)
    this.loop();
  }

  resizeCanvas() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width;
    this.canvas.height = rect.height;
  }

  renderSongCards() {
    this.dom.songCards.innerHTML = '';
    SONGS.forEach(song => {
      const highscore = localStorage.getItem(`neonbeat_hs_${song.id}`) || 0;
      
      const card = document.createElement('div');
      card.className = `song-card ${this.selectedSong.id === song.id ? 'selected' : ''}`;
      card.innerHTML = `
        <div class="song-thumbnail">🎵</div>
        <div class="song-info">
          <div class="song-title">${song.title}</div>
          <div class="song-meta">
            <span class="song-bpm">${song.bpm} BPM</span>
            <span class="song-difficulty ${song.difficultyClass}">${song.difficulty}</span>
          </div>
        </div>
        <div class="song-highscore">
          <span class="highscore-label">HIGH SCORE</span>
          <span class="highscore-value font-numeric">${Number(highscore).toLocaleString()}</span>
        </div>
      `;
      
      card.addEventListener('click', () => {
        document.querySelectorAll('.song-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        this.selectedSong = song;
      });
      
      this.dom.songCards.appendChild(card);
    });
  }

  bindEvents() {
    // Sliders
    this.dom.speedSlider.addEventListener('input', (e) => {
      this.scrollSpeed = parseFloat(e.target.value);
      this.dom.speedVal.innerText = `${this.scrollSpeed.toFixed(1)}x`;
    });
    
    this.dom.offsetSlider.addEventListener('input', (e) => {
      const offsetMs = parseInt(e.target.value);
      this.audioOffset = offsetMs / 1000.0;
      this.dom.offsetVal.innerText = `${offsetMs > 0 ? '+' : ''}${offsetMs}ms`;
    });

    // Keyboard controls
    const keyMap = {
      'd': 0, 'D': 0, 'ㅇ': 0,
      'f': 1, 'F': 1, 'ㄹ': 1,
      'j': 2, 'J': 2, 'ㅓ': 2,
      'k': 3, 'K': 3, 'ㅏ': 3
    };

    window.addEventListener('keydown', (e) => {
      if (this.gameState !== 'PLAYING') return;
      if (e.repeat) return;
      
      const lane = keyMap[e.key];
      if (lane !== undefined) {
        this.keysPressed[lane] = true;
        this.handleHit(lane);
        this.laneFlashes[lane] = Date.now();
      }
    });

    window.addEventListener('keyup', (e) => {
      const lane = keyMap[e.key];
      if (lane !== undefined) {
        this.keysPressed[lane] = false;
      }
    });

    // Pause / Resume buttons
    document.getElementById('pause-btn').addEventListener('click', () => this.pauseGame());
    document.getElementById('resume-btn').addEventListener('click', () => this.resumeGame());
    document.getElementById('pause-retry-btn').addEventListener('click', () => this.restartGame());
    document.getElementById('pause-exit-btn').addEventListener('click', () => this.quitToMenu());
    
    // Result screen actions
    document.getElementById('retry-btn').addEventListener('click', () => this.restartGame());
    document.getElementById('menu-btn').addEventListener('click', () => this.quitToMenu());
  }

  // --- Game State Flow ---
  
  startGame(song) {
    this.selectedSong = song;
    
    // Setup procedural chart
    const fullSongStructure = this.buildFullSongData(song);
    this.notes = synth.generateChart(fullSongStructure);
    this.totalNotesCount = this.notes.length;
    
    // Reset stats
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.perfectCount = 0;
    this.goodCount = 0;
    this.missCount = 0;
    this.particles = [];
    this.keysPressed = [false, false, false, false];
    
    // Update live HUD
    this.dom.liveSongTitle.innerText = song.title;
    this.updateHUD();
    
    // Calculate total duration in seconds
    const secondsPerStep = 60.0 / song.bpm / 4.0;
    this.duration = song.patternLength * 16 * secondsPerStep;
    
    // Screen transition
    this.dom.menuScreen.classList.remove('active');
    this.dom.resultsScreen.classList.remove('active');
    this.dom.gameScreen.classList.add('active');
    
    // Setup Synth Audio Analyser
    synth.init();
    if (!this.analyser) {
      this.analyser = synth.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      synth.masterVolume.connect(this.analyser);
      this.frequencyData = new Uint8Array(this.analyser.frequencyBinCount);
    }
    
    // Audio engine start
    this.gameState = 'PLAYING';
    this.accumulatedPauseDuration = 0;
    
    this.startTime = null; // Set to null initially!
    
    synth.startSequencer(fullSongStructure, 0, (step, time) => {
      // Synchronize visual clock using high precision time
      if (step === 0) {
        this.startTime = time;
      }
      
      // End game check (when song steps finish)
      if (step >= fullSongStructure.patternLength * 16) {
        setTimeout(() => {
          this.endGame();
        }, 2000);
      }
    });
  }

  // Re-creates the full song structure based on pattern sequence loops
  buildFullSongData(song) {
    const fullSong = {
      bpm: song.bpm,
      patterns: song.patterns,
      patternLength: song.sequence.length,
      patternsSequence: []
    };
    
    // Map sequence of index to patterns
    const songPatterns = [];
    song.sequence.forEach(index => {
      songPatterns.push(song.patterns[index]);
    });
    fullSong.patterns = songPatterns;
    
    return fullSong;
  }

  pauseGame() {
    if (this.gameState !== 'PLAYING') return;
    this.gameState = 'PAUSED';
    this.pauseTime = synth.ctx.currentTime;
    synth.stopSequencer();
    this.dom.pauseOverlay.classList.add('active');
  }

  resumeGame() {
    if (this.gameState !== 'PAUSED') return;
    this.dom.pauseOverlay.classList.remove('active');
    this.gameState = 'PLAYING';
    
    const pauseDuration = synth.ctx.currentTime - this.pauseTime;
    this.accumulatedPauseDuration += pauseDuration;
    
    // Re-trigger sequencer from the exact step
    const secondsPerStep = 60.0 / this.selectedSong.bpm / 4.0;
    
    // Calculate elapsed time using the last valid startTime before setting it to null
    const elapsedSoFar = this.pauseTime - this.startTime - (this.accumulatedPauseDuration - pauseDuration);
    const currentStep = Math.max(0, Math.floor(elapsedSoFar / secondsPerStep));
    
    this.startTime = null; // Set to null until callback registers resumed step time
    
    const fullSongStructure = this.buildFullSongData(this.selectedSong);
    
    synth.startSequencer(fullSongStructure, currentStep, (step, time) => {
      if (step === currentStep) {
        this.startTime = time - (currentStep * secondsPerStep);
      }
      if (step >= fullSongStructure.patternLength * 16) {
        setTimeout(() => {
          this.endGame();
        }, 2000);
      }
    });
  }

  restartGame() {
    synth.stopSequencer();
    this.dom.pauseOverlay.classList.remove('active');
    this.startGame(this.selectedSong);
  }

  quitToMenu() {
    synth.stopSequencer();
    this.gameState = 'MENU';
    this.dom.pauseOverlay.classList.remove('active');
    this.dom.gameScreen.classList.remove('active');
    this.dom.resultsScreen.classList.remove('active');
    this.dom.menuScreen.classList.add('active');
    this.renderSongCards();
  }

  endGame() {
    if (this.gameState !== 'PLAYING') return;
    this.gameState = 'RESULTS';
    synth.stopSequencer();
    
    // Compute grade
    const totalHits = this.perfectCount + this.goodCount;
    const accuracy = this.totalNotesCount > 0 ? (totalHits / this.totalNotesCount) * 100 : 0;
    let grade = 'F';
    if (accuracy >= 98 && this.missCount === 0) grade = 'S';
    else if (accuracy >= 95) grade = 'A';
    else if (accuracy >= 85) grade = 'B';
    else if (accuracy >= 70) grade = 'C';
    
    // Show results DOM
    this.dom.resultSongTitle.innerText = this.selectedSong.title;
    this.dom.resultGrade.innerText = grade;
    this.dom.statPerfect.innerText = this.perfectCount;
    this.dom.statGood.innerText = this.goodCount;
    this.dom.statMiss.innerText = this.missCount;
    this.dom.resultMaxCombo.innerText = this.maxCombo;
    this.dom.resultScore.innerText = this.score.toLocaleString();
    
    // Grade styling
    this.dom.resultGrade.className = `result-grade grade-${grade.toLowerCase()}`;
    
    // Save High Score
    const savedHighScore = localStorage.getItem(`neonbeat_hs_${this.selectedSong.id}`) || 0;
    if (this.score > savedHighScore) {
      localStorage.setItem(`neonbeat_hs_${this.selectedSong.id}`, this.score);
    }
    
    this.dom.gameScreen.classList.remove('active');
    this.dom.resultsScreen.classList.add('active');
  }

  // --- Gameplay Core Math ---
  
  getGameTime() {
    if (!synth.ctx || this.startTime === null) return 0;
    // Query output latency to calibrate visual-audio offset dynamically
    const latency = (synth.ctx && typeof synth.ctx.outputLatency === 'number') ? synth.ctx.outputLatency : 0.08;
    if (this.gameState === 'PAUSED') {
      return this.pauseTime - this.startTime - this.accumulatedPauseDuration + this.audioOffset - latency;
    }
    return synth.ctx.currentTime - this.startTime - this.accumulatedPauseDuration + this.audioOffset - latency;
  }

  handleHit(lane) {
    const gameTime = this.getGameTime();
    
    // Search for closest active note in this lane (expanded window to 300ms to tolerate latency)
    const targetNote = this.notes.find(note => !note.hit && note.lane === lane && Math.abs(note.time - gameTime) < 0.3);
    
    if (targetNote) {
      const diff = Math.abs(targetNote.time - gameTime);
      targetNote.hit = true;
      
      let judge = '';
      if (diff <= 0.08) { // 80ms window for Perfect
        judge = 'PERFECT';
        this.perfectCount++;
        this.score += 1000 + (this.combo * 10);
        this.combo++;
        this.spawnParticles(lane, '#00f0ff');
        synth.playHitSound(600, 'sine', 0.05); // High pitch synth chirp
      } else if (diff <= 0.18) { // 180ms window for Good
        judge = 'GOOD';
        this.goodCount++;
        this.score += 500 + (this.combo * 5);
        this.combo++;
        this.spawnParticles(lane, '#ffea00');
        synth.playHitSound(440, 'sine', 0.06);
      } else {
        judge = 'MISS';
        this.missCount++;
        this.combo = 0;
        synth.playMissSound();
      }
      
      if (this.combo > this.maxCombo) {
        this.maxCombo = this.combo;
      }
      
      this.triggerJudgementAnimation(judge);
      this.updateHUD();
    }
  }

  // Visual effects: Exploding particle system on hits
  spawnParticles(lane, color) {
    const laneWidth = this.canvas.width / this.lanesCount;
    const x = (lane * laneWidth) + (laneWidth / 2);
    const y = this.canvas.height - 100; // Judgement line position
    
    for (let i = 0; i < 12; i++) {
      this.particles.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.7) * 8 - 3,
        color: color,
        alpha: 1,
        size: Math.random() * 5 + 3
      });
    }
  }

  triggerJudgementAnimation(judge) {
    const textEl = this.dom.judgementText;
    textEl.className = 'judgement-text';
    
    // Force DOM reflow
    void textEl.offsetWidth;
    
    if (judge === 'PERFECT') {
      textEl.innerText = 'PERFECT';
      textEl.classList.add('hit-perfect');
    } else if (judge === 'GOOD') {
      textEl.innerText = 'GOOD';
      textEl.classList.add('hit-good');
    } else {
      textEl.innerText = 'MISS';
      textEl.classList.add('hit-miss');
    }
    
    // Combo popping
    const comboEl = this.dom.comboContainer;
    const comboNumEl = this.dom.comboNum;
    if (this.combo > 0) {
      comboEl.classList.add('active');
      comboNumEl.innerText = this.combo;
      comboNumEl.className = 'combo-num pop';
      void comboNumEl.offsetWidth; // Reflow
    } else {
      comboEl.classList.remove('active');
    }
  }

  updateHUD() {
    // Score string pad
    const scoreStr = String(this.score).padStart(6, '0');
    this.dom.liveScore.innerText = scoreStr.slice(0, 3) + ',' + scoreStr.slice(3);
    
    // Accuracy
    const totalHits = this.perfectCount + this.goodCount;
    const processedNotes = totalHits + this.missCount;
    const accuracy = processedNotes > 0 ? (totalHits / processedNotes) * 100 : 100.00;
    this.dom.liveAccuracy.innerText = `${accuracy.toFixed(2)}%`;
    
    this.dom.liveMaxCombo.innerText = this.maxCombo;
  }

  // --- Rendering loop ---
  
  loop() {
    requestAnimationFrame(() => this.loop());
    
    if (this.gameState === 'MENU' || this.gameState === 'RESULTS') {
      // Just clear canvas or draw ambient graphics
      if (this.ctx && this.canvas) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      }
      return;
    }
    
    // If start time is not set yet, skip note processing
    if (this.startTime === null) {
      this.draw(0);
      return;
    }
    
    const gameTime = this.getGameTime();
    
    // Auto miss check: if notes passed judgment line by > 250ms without being hit
    this.notes.forEach(note => {
      if (!note.hit && (gameTime - note.time) > 0.25) {
        note.hit = true; // Mark as hit (or processed) so we don't double count
        this.missCount++;
        this.combo = 0;
        this.triggerJudgementAnimation('MISS');
        this.updateHUD();
        synth.playMissSound();
      }
    });
    
    // Clear and draw everything on canvas
    this.draw(gameTime);
  }

  draw(gameTime) {
    const ctx = this.ctx;
    const width = this.canvas.width;
    const height = this.canvas.height;
    
    ctx.clearRect(0, 0, width, height);
    
    // Draw background visualizer (bouncing to beat)
    this.drawVisualizer(ctx, width, height);
    
    const laneWidth = width / this.lanesCount;
    const judgementY = height - 100;
    
    // 1. Draw lanes, borders, and glows
    for (let i = 0; i < this.lanesCount; i++) {
      const x = i * laneWidth;
      
      // Lane separation lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
      
      // Lane press glow
      if (this.keysPressed[i]) {
        const grad = ctx.createLinearGradient(0, judgementY, 0, judgementY - 200);
        grad.addColorStop(0, 'rgba(0, 240, 255, 0.15)');
        grad.addColorStop(1, 'rgba(0, 240, 255, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(x, judgementY - 200, laneWidth, 200);
      }
      
      // Lane hit flash ripple (decays over time)
      const flashAge = Date.now() - this.laneFlashes[i];
      if (flashAge < 150) {
        const opacity = (150 - flashAge) / 150;
        ctx.fillStyle = `rgba(255, 0, 127, ${opacity * 0.25})`;
        ctx.fillRect(x, 0, laneWidth, height);
      }
    }
    
    // 2. Draw Judgement Line
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.4)';
    ctx.lineWidth = 4;
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#00f0ff';
    ctx.beginPath();
    ctx.moveTo(0, judgementY);
    ctx.lineTo(width, judgementY);
    ctx.stroke();
    
    // Reset shadow
    ctx.shadowBlur = 0;
    
    // 3. Draw key labels on judgment zone
    const keyLabels = ['D', 'F', 'J', 'K'];
    for (let i = 0; i < this.lanesCount; i++) {
      const x = (i * laneWidth) + (laneWidth / 2);
      ctx.fillStyle = this.keysPressed[i] ? '#00f0ff' : 'rgba(255, 255, 255, 0.3)';
      ctx.font = 'bold 16px Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(keyLabels[i], x, judgementY + 25);
    }
    
    // 4. Draw falling notes
    // Note properties
    const speedScale = this.scrollSpeed * 130; // Scale speed factor
    
    this.notes.forEach(note => {
      if (note.hit) return;
      
      // Draw notes falling from top to bottom
      const noteY = judgementY - (note.time - gameTime) * speedScale;
      
      // Only draw if within viewport
      if (noteY > -50 && noteY < height) {
        const x = (note.lane * laneWidth) + (laneWidth / 2);
        
        // Note color styling by lane
        let color = '#00f0ff';
        let shadowColor = 'rgba(0, 240, 255, 0.5)';
        if (note.lane === 1 || note.lane === 2) {
          color = '#ff007f';
          shadowColor = 'rgba(255, 0, 127, 0.5)';
        }
        
        // Draw capsule note (rounded rectangle)
        ctx.save();
        ctx.shadowBlur = 12;
        ctx.shadowColor = color;
        ctx.fillStyle = color;
        
        ctx.beginPath();
        const noteWidth = laneWidth * 0.75;
        const noteHeight = 16;
        ctx.roundRect(x - noteWidth/2, noteY - noteHeight/2, noteWidth, noteHeight, 8);
        ctx.fill();
        ctx.restore();
      }
    });
    
    // 5. Update and Draw Particles
    this.drawParticles(ctx);
    
    // 6. Update song progress bar
    if (this.duration > 0) {
      const progressPercent = Math.min(100, (gameTime / this.duration) * 100);
      this.dom.songProgress.style.width = `${progressPercent}%`;
    }
  }

  drawVisualizer(ctx, width, height) {
    if (!this.analyser) return;
    
    this.analyser.getByteFrequencyData(this.frequencyData);
    
    const barCount = this.analyser.frequencyBinCount;
    const barWidth = width / barCount;
    
    ctx.save();
    ctx.globalCompositeOperation = 'destination-over'; // Draw behind gameplay highway
    
    for (let i = 0; i < barCount; i++) {
      const freqValue = this.frequencyData[i];
      const percent = freqValue / 255;
      const barHeight = percent * 180;
      
      // Draw neon bars pulsing from the bottom up (behind note highway)
      const grad = ctx.createLinearGradient(0, height, 0, height - barHeight);
      grad.addColorStop(0, 'rgba(157, 0, 255, 0.01)');
      grad.addColorStop(0.5, 'rgba(255, 0, 127, 0.05)');
      grad.addColorStop(1, 'rgba(0, 240, 255, 0.15)');
      
      ctx.fillStyle = grad;
      ctx.fillRect(i * barWidth, height - barHeight, barWidth - 2, barHeight);
    }
    ctx.restore();
  }

  drawParticles(ctx) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.1; // gravity
      p.alpha -= 0.03;
      
      if (p.alpha <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}

// Global Game Manager instance
const game = new GameManager();

// Initialize on DOM load
window.addEventListener('DOMContentLoaded', () => {
  game.init();
  
  // Custom song card selection to play
  document.getElementById('song-cards').addEventListener('click', (e) => {
    const card = e.target.closest('.song-card');
    if (card) {
      const index = Array.from(card.parentNode.children).indexOf(card);
      game.selectedSong = SONGS[index];
    }
  });

  // Start button triggers selection
  document.body.addEventListener('click', (e) => {
    if (e.target && e.target.classList.contains('song-card') || e.target.closest('.song-card')) {
      return; // Handled by cards listener
    }
  });

  // Start button trigger
  const startBtn = document.getElementById('start-game-btn');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      game.startGame(game.selectedSong);
    });
  }
});
