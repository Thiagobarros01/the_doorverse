// Synthesized sound effects. Audio starts only after a user gesture.
export function createSound() {
  let context, bus, muted = false;
  const effects = {
    step:[72,44,.07,'triangle',.045], jump:[142,90,.13,'triangle',.12],
    activate:[280,590,.36,'sine',.2], danger:[74,39,.46,'sawtooth',.12],
    fall:[108,32,.35,'triangle',.22], wrong:[120,82,.28,'square',.1],
    lamp:[410,620,.17,'sine',.12], splash:[98,38,.22,'triangle',.13]
  };
  function unlock() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    if (!context) {
      context = new Audio();
      bus = context.createGain();
      bus.gain.value = muted ? 0 : .30;
      bus.connect(context.destination);
    }
    context.resume().catch(() => {});
  }
  function play(name, note) {
    if (!context || muted || context.state !== 'running') return;
    const [from,to,duration,wave,volume] = effects[name];
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(note || from,now);
    oscillator.frequency.exponentialRampToValueAtTime(note ? note * .97 : to,now + duration);
    envelope.gain.setValueAtTime(.001,now);
    envelope.gain.exponentialRampToValueAtTime(volume,now + .018);
    envelope.gain.exponentialRampToValueAtTime(.001,now + duration);
    oscillator.connect(envelope).connect(bus);
    oscillator.start(now);
    oscillator.stop(now + duration);
  }
  return { unlock,play,toggle() {
    muted = !muted;
    if (bus) bus.gain.setTargetAtTime(muted ? 0 : .30,context.currentTime,.02);
    return muted;
  }};
}
