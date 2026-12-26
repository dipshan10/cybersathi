// Camera and reading text from a photo
window.CyberSathi = window.CyberSathi || {};
window.CyberSathi.photo = {
async openCamera(lang) {
const word = (n, e, h) => lang === 'ne' ? n : lang === 'hi' ? h : e;
let stream;
try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }); }
catch (e) { alert(word('क्यामेरा खुलेन। अनुमति दिनुहोस् वा फाइल छान्नुहोस्।', 'Camera did not open. Allow access, or choose a file.', 'कैमरा नहीं खुला। अनुमति दें या फ़ाइल चुनें।')); return; }
const box = document.createElement('div'); box.style.cssText = 'position:fixed;inset:0;z-index:50;background:#000d;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px';
const v = document.createElement('video'); v.autoplay = true; v.playsInline = true; v.muted = true; v.srcObject = stream; v.style.cssText = 'max-width:92%;max-height:70%;border-radius:16px';
const done = () => { stream.getTracks().forEach(x => x.stop()); box.remove(); };
const btn = (text, fn) => { const b = document.createElement('button'); b.textContent = text; b.style.cssText = 'height:52px;font-size:18px;background:#fff;color:#161310'; b.onclick = fn; box.appendChild(b); };
box.appendChild(v);
btn(word('खिच्नुहोस्', 'Capture', 'खींचें'), () => { if (!v.videoWidth) return; const c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight; c.getContext('2d').drawImage(v, 0, 0); done(); c.toBlob(f => { f.name = 'camera.png'; this.readImage(f); }); });
btn(word('बन्द गर्नुहोस्', 'Close', 'बंद करें'), done);
box.onclick = (e) => { if (e.target === box) done(); };
document.body.appendChild(box);
},
readImage(file) {
if (!file) return;
this.setState({ file: file.name, photo: false, busy: true, result: null, error: false });
const load = window.Tesseract ? Promise.resolve() : new Promise((ok, no) => { const el = document.createElement('script'); el.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js'; el.onload = ok; el.onerror = no; document.head.appendChild(el); });
load.then(() => window.Tesseract.recognize(file, 'eng+nep')).then(({ data }) => {
const text = data.text.trim();
if (!text) throw new Error('empty');
this.setState({ busy: false, result: Object.assign(this.keep(text, this.analyze(text)), { read: text.slice(0, 140) }) });
}).catch(() => this.setState({ busy: false, error: true }));
}
};
