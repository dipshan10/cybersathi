// Records the microphone and asks your server to turn it into text.
window.recordVoice = function (lang, on) {
  let recorder, stream, timer, cancelled = false;
  const stopMic = () => { clearTimeout(timer); if (stream) stream.getTracks().forEach(t => t.stop()); };

  // Change the recording into a small 16 kHz WAV file
  async function toWav(blob) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const input = await ctx.decodeAudioData(await blob.arrayBuffer());
    ctx.close();
    const off = new OfflineAudioContext(1, Math.ceil(input.duration * 16000), 16000);
    const src = off.createBufferSource(); src.buffer = input; src.connect(off.destination); src.start();
    const s = (await off.startRendering()).getChannelData(0);
    const view = new DataView(new ArrayBuffer(44 + s.length * 2));
    const word = (at, t) => [...t].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
    word(0, 'RIFF'); view.setUint32(4, 36 + s.length * 2, true); word(8, 'WAVE'); word(12, 'fmt ');
    view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
    view.setUint32(24, 16000, true); view.setUint32(28, 32000, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true);
    word(36, 'data'); view.setUint32(40, s.length * 2, true);
    let loud = 0;
    s.forEach((v, i) => { loud = Math.max(loud, Math.abs(v)); view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, v)) * 32767, true); });
    if (loud < 0.01) throw new Error('no-speech');
    const bytes = new Uint8Array(view.buffer);
    let bin = '';
    for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return btoa(bin);
  }

  async function send(blob) {
    try {
      on.working();
      const audio = await toWav(blob);
      const stop = new AbortController();
      const limit = setTimeout(() => stop.abort(), 30000);
      const res = await fetch('https://cybersathichatbotserver.vercel.app/api/transcribe', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, audio }), signal: stop.signal
      });
      clearTimeout(limit);
      if (!res.ok) throw new Error(res.status === 429 ? 'busy' : 'network');
      const text = (await res.text()).trim();
      if (!text) throw new Error('no-speech');
      if (!cancelled) on.text(text);
    } catch (e) {
      if (!cancelled) on.fail(['no-speech', 'busy'].includes(e.message) ? e.message : 'network');
    }
  }

  (async () => {
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (cancelled) return stopMic();
      const chunks = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = e => chunks.push(e.data);
      recorder.onstop = () => { stopMic(); if (!cancelled) send(new Blob(chunks, { type: recorder.mimeType })); };
      recorder.start();
      timer = setTimeout(() => recorder.stop(), 30000); // 30 seconds at most
    } catch (e) {
      stopMic();
      if (!cancelled) on.fail(e.name === 'NotAllowedError' ? 'not-allowed' : 'mic');
    }
  })();

  const abort = () => { cancelled = true; if (recorder && recorder.state !== 'inactive') recorder.stop(); stopMic(); };
  return {
    abort,
    stop: () => { if (recorder && recorder.state === 'recording') recorder.stop(); else if (!recorder) { abort(); on.fail('no-speech'); } }
  };
};
