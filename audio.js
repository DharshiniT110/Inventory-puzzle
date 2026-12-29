/**
 * audio.js — Zero-dependency Web Audio synthesizer for Clockwork Attic
 */
(function () {
  "use strict";

  let ctx = null;
  let enabled = true;

  function ensureContext() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type, gainPeak, freqEnd, delay = 0) {
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type || "triangle";
    osc.frequency.setValueAtTime(freq, t);
    if (freqEnd && freqEnd > 0) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, t + duration);
    }
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(gainPeak || 0.12, t + Math.min(0.02, duration * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  function noiseBurst(duration, filterFreq, gainPeak, delay = 0) {
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime + delay;
    const bufferSize = Math.floor(c.sampleRate * duration);
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const src = c.createBufferSource();
    src.buffer = buffer;

    const filter = c.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(filterFreq, t);
    filter.Q.setValueAtTime(1.4, t);

    const gain = c.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(gainPeak, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    src.start(t);
    src.stop(t + duration + 0.02);
  }

  const Sound = {
    unlock() {
      ensureContext();
    },
    setEnabled(val) {
      enabled = !!val;
    },
    isEnabled() {
      return enabled;
    },
    step() {
      noiseBurst(0.045, 380 + Math.random() * 140, 0.028);
    },
    climb() {
      tone(150 + Math.random() * 40, 0.06, "triangle", 0.04, 110);
    },
    pickup() {
      tone(520, 0.11, "triangle", 0.11, 780, 0);
      tone(780, 0.16, "sine", 0.1, 1040, 0.07);
    },
    equip() {
      tone(340, 0.07, "square", 0.035, 480);
    },
    wrong() {
      tone(185, 0.14, "sawtooth", 0.075, 120, 0);
      tone(140, 0.18, "sawtooth", 0.065, 95, 0.09);
    },
    duckSqueak() {
      tone(680, 0.11, "sawtooth", 0.08, 1280, 0);
      tone(1280, 0.15, "sine", 0.09, 620, 0.1);
      noiseBurst(0.28, 2200, 0.055, 0.22);
    },
    iceBeam() {
      tone(880, 0.35, "sine", 0.07, 1320, 0);
      tone(1174, 0.4, "triangle", 0.06, 1760, 0.08);
      noiseBurst(0.45, 3400, 0.035, 0.18);
    },
    chimeFork() {
      tone(1046.5, 1.1, "sine", 0.12, 1044, 0);
      tone(2093, 0.75, "sine", 0.05, 2088, 0.01);
      tone(3136, 0.45, "sine", 0.025, 3130, 0.01);
    },
    catMeow() {
      tone(520, 0.18, "triangle", 0.09, 760, 0);
      tone(760, 0.28, "triangle", 0.08, 410, 0.17);
    },
    coinSpark() {
      tone(1800, 0.09, "sine", 0.09, 2400, 0);
      noiseBurst(0.22, 4200, 0.08, 0.06);
      tone(110, 0.35, "sawtooth", 0.05, 220, 0.14);
      tone(440, 0.25, "triangle", 0.08, 660, 0.22);
    },
    hatchOpen() {
      tone(180, 0.25, "square", 0.06, 130, 0);
      tone(330, 0.22, "triangle", 0.08, 495, 0.15);
    },
    victory() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        tone(n, 0.32, "triangle", 0.11, n * 1.01, i * 0.11);
        tone(n * 2, 0.24, "sine", 0.04, n * 2, i * 0.11);
      });
    },
  };

  window.AtticAudio = Sound;
})();
