// Synthesised mechanical "clack" — no audio files needed.
let ctx: AudioContext | null = null;

export function playClick(down: boolean) {
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.04);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 6);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = down ? 2400 : 3600;
    filter.Q.value = 1.2;
    const gain = ctx.createGain();
    gain.gain.value = down ? 0.35 : 0.18;
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(now);
  } catch {
    // audio unavailable — stay silent
  }
}
