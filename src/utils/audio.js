let context;
let output;
let lastTick = -Infinity;

export function setEffects(enabled) {
  if (!enabled) {
    // Disconnect pending notes too, including the end of a victory jingle.
    output?.disconnect();
    output = null;
    return;
  }
  if (output) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  context ??= new Audio();
  output = context.createGain();
  output.connect(context.destination);
  playEnterSound();
}

function tone(freq, duration, volume, delay = 0, end = freq, type = 'triangle') {
  if (!output) return;
  if (context.state === 'suspended') context.resume().catch(() => {});
  const start = context.currentTime + delay;
  const osc = context.createOscillator();
  const envelope = context.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  osc.frequency.exponentialRampToValueAtTime(end, start + duration);
  envelope.gain.setValueAtTime(0, start);
  envelope.gain.linearRampToValueAtTime(volume, start + .003);
  envelope.gain.exponentialRampToValueAtTime(.0001, start + duration);
  osc.connect(envelope).connect(output);
  osc.start(start);
  osc.stop(start + duration);
}

export function playTypeSound() {
  tone(750, .032, .048, 0, 500);
}

export function playButtonClick() {
  const now = performance.now();
  if (now - lastTick < 45) return;
  lastTick = now;
  tone(680, .055, .13, 0, 930);
  tone(325, .03, .035, 0, 150, 'square');
}

export function playEnterSound() {
  tone(622, .08, .14);
  tone(932, .125, .13, .055);
  tone(1244, .06, .025, .055, 1244, 'square');
}

export function playStrike() {
  tone(400, .12, .14, 0, 1568, 'sawtooth');
  tone(1175, .14, .11, .08, 2350);
}

export function playDamage() {
  tone(220, .25, .11, 0, 58, 'square');
}

export function playVictory() {
  [523, 659, 784, 1047].forEach((note, i) => tone(note, .17, .13, i * .075));
}

export function playDefeat() {
  tone(330, .14, .11, 0, 266);
  tone(233, .18, .11, .11, 165);
}
