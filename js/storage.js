// Saving settings and history in this browser
window.CyberSathi = window.CyberSathi || {};
window.CyberSathi.storage = {
load(key, d) { try { return JSON.parse(localStorage.getItem(key)) ?? d; } catch (e) { return d; } },
store(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} },
keep(text, r) { const u = text.replace(/\d{4,}/g, '••••').slice(0, 60); this.hist = [{ u, score: r.score, t: Date.now() }, ...(this.hist || this.load('hist', []))].slice(0, 10); this.store('hist', this.hist); return r; }
};
