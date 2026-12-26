// Connects the page (index.html) to the other files
window.CyberSathi = window.CyberSathi || {};
window.CyberSathi.createApp = (Base) => {
class App extends Base {
pickLang(lang) { this.store('lang', lang); this.setState({ lang, langOpen: false }); }
renderVals() {
if (!this.fit) { this.fit = () => { const w = document.documentElement.clientWidth, st = document.body.style; if (w < 1024) { st.zoom = 1; st.width = 'auto'; } else { st.zoom = Math.min(w / 1440, Math.max(window.innerHeight / 1080, 0.68)); st.width = '1440px'; st.margin = '0 auto'; st.position = 'relative'; } }; window.addEventListener('resize', this.fit); this.fit(); }
const st = this.state || {};
if (!this.scrollChat) { this.scrollChat = () => { const el = document.getElementById('chatBody'); if (el) el.scrollTop = el.scrollHeight; }; }
queueMicrotask(this.scrollChat);

const lang = st.lang || this.load('lang', 'ne');
if (!this.outside) { this.outside = (e) => { const x = this.state || {}; if (e.target.closest('.langbox')) return; if (x.langOpen) this.setState({ langOpen: false }); if (!(x.hist || x.photo || x.voice || x.result || x.error)) return; if (e.target.closest('.pop')) return; e.stopPropagation(); e.preventDefault(); if (x.voice === 'on' && this.rec) { this.rec.stop(); return; } if (this.rec) this.rec.abort(); this.setState({ hist: false, photo: false, voice: '', result: null, error: false }); }; document.addEventListener('click', this.outside, true); }
const HI = {'Uses lookalike characters': 'मिलते-जुलते अक्षर इस्तेमाल हुए हैं', 'May redirect you to another site': 'दूसरी साइट पर भेज सकता है', 'Found in the demo blocklist': 'डेमो ब्लॉकलिस्ट में मिला', "Choose file": "फ़ाइल चुनें", "Take photo": "फ़ोटो लें", "Close": "बंद करें", "The mic did not work. Please type instead.": "माइक नहीं चला। कृपया टाइप करें।", "Listening… speak now.": "सुन रहे हैं… बोलिए।", "Reading your photo…": "फ़ोटो पढ़ रहे हैं…", "Could not read the photo": "फ़ोटो पढ़ी नहीं जा सकी", "No warning signs found.": "खतरे का कोई संकेत नहीं मिला।", "Read from photo: ": "फ़ोटो से पढ़ा: ", "This is only an estimate. If unsure, do not open it.": "यह सिर्फ़ अनुमान है। शक हो तो न खोलें।", "Link is not encrypted (http)": "लिंक सुरक्षित (https) नहीं है", "Link uses a number address instead of a name": "लिंक में नाम की जगह नंबर है", "Unusual web address ending": "वेब पते का अंत अजीब है", "Short link hides the real address": "छोटा लिंक असली पता छिपाता है", "Address is disguised": "पता छिपाया गया है", "May be pretending to be a payment service or bank": "बैंक या भुगतान सेवा की नकल हो सकती है", "Has login, OTP or password words": "लॉगिन, OTP या पासवर्ड वाले शब्द हैं", "Offers a prize or free money": "इनाम या मुफ़्त पैसे का लालच है", "Rushes or threatens you": "जल्दी या धमकी दी गई है"};
const L = (n, e) => lang === 'ne' ? n : lang === 'hi' ? HI[e] || e : e;
const dark = st.dark ?? this.load('dark', false); document.body.classList.toggle('dark', dark);
const hist = this.hist || this.load('hist', []);
const words = window.CyberSathi.words;
const link = st.link || '';
const isLink = /(https?:\/\/|www\.|\.[a-z]{2,})/i.test(link);
return {
t: words[lang], lang: lang,
chatOpen: !!st.chatOpen,
fabIcon: st.chatOpen ? '✕' : '🤖',
chatLabel: lang === 'ne' ? 'सुरक्षा सहायक' : lang === 'hi' ? 'सुरक्षा सहायक' : 'Safety helper',
toggleChat: () => this.setState({ chatOpen: !st.chatOpen }),
needKey: false,
hasKey: true,
keyDraft: st.keyDraft || '',
onKeyType: (e) => this.setState({ keyDraft: e.target.value }),
keyIntro: lang === 'ne' ? 'च्याटबोटका लागि आफ्नो निःशुल्क Gemini API Key थप्नुहोस्। यो तपाईंको ब्राउजरमा मात्र सुरक्षित रहन्छ।' : lang === 'hi' ? 'चैटबॉट के लिए अपनी मुफ़्त Gemini API Key जोड़ें। यह केवल आपके ब्राउज़र में सुरक्षित रहती है।' : 'Add your free Gemini API key to turn on the chatbot. It stays only in this browser.',
keyPlaceholder: lang === 'ne' ? 'AIza... यहाँ टाँस्नुहोस्' : lang === 'hi' ? 'AIza... यहाँ पेस्ट करें' : 'Paste your key (AIza...)',
keyLink: lang === 'ne' ? 'निःशुल्क Key यहाँ बनाउनुहोस् ↗' : lang === 'hi' ? 'यहाँ मुफ़्त Key बनाएँ ↗' : 'Get a free key here ↗',
keySave: lang === 'ne' ? 'सुरक्षित गर्नुहोस्' : lang === 'hi' ? 'सेव करें' : 'Save key',
saveKey: () => { if ((st.keyDraft || '').trim()) { this.store('gkey', st.keyDraft.trim()); this.setState({ keyDraft: '' }); } },
chatMsgs: st.chatMsgs || [],
chatEmpty: !(st.chatMsgs || []).length,
chatHello: L('नमस्ते! म CyberSathi च्याटबोट हुँ। अनलाइन ठगी, OTP वा भुक्तानी सुरक्षाबारे सोध्नुहोस्।', 'Hi! I am the CyberSathi chatbot. Ask me about online scams, OTP or payment safety.'),
chatChips: (lang === 'ne' ? ['कसैले मेरो OTP माग्यो, के गर्ने?', 'नक्कली लिंक कसरी चिन्ने?', 'बलियो पासवर्ड कसरी बनाउने?'] : lang === 'hi' ? ['किसी ने मेरा OTP माँगा, क्या करूँ?', 'नकली लिंक कैसे पहचानें?', 'मज़बूत पासवर्ड कैसे बनाएँ?'] : ['Someone asked for my OTP. What do I do?', 'How do I spot a fake link?', 'How do I make a strong password?']).map(q => ({ text: q, ask: () => this.ask(q, lang) })),
chatWaiting: !!st.chatBusy && (st.chatMsgs || []).slice(-1)[0]?.who === 'user',
chatDraft: st.chatDraft ?? '',
chatPlaceholder: lang === 'ne' ? 'सोध्नुहोस्...' : lang === 'hi' ? 'पूछें...' : 'Ask something...',
chatSend: L('पठाउनुहोस्', 'Send'),
onChatType: (e) => this.setState({ chatDraft: e.target.value }),
sendChat: (e) => { e.preventDefault(); this.ask((this.state || {}).chatDraft, lang); },
t: words[lang], lang: lang,
langWord: lang === 'en' ? 'Language' : 'भाषा',
langOpen: !!st.langOpen, toggleLang: () => this.setState({ langOpen: !st.langOpen }),
isNe: String(lang === 'ne'), isEn: String(lang === 'en'), isHi: String(lang === 'hi'),
setNe: () => this.pickLang('ne'), setEn: () => this.pickLang('en'), setHi: () => this.pickLang('hi'),
glow: dark ? 'none' : '0 0 0 2px #FFC53D, 0 0 12px #FFC53D80', bulbF: dark ? 'grayscale(1) brightness(.6)' : 'none',
bulb: () => { this.store('dark', !dark); this.setState({ dark: !dark }); },
histOpen: !!st.hist, openHist: () => this.setState({ hist: !st.hist }),
histLabel: L('इतिहास', 'History') === 'History' && lang === 'hi' ? 'इतिहास' : L('इतिहास', 'History'),
wipeText: lang === 'en' ? 'Clear history' : lang === 'hi' ? 'इतिहास मिटाएँ' : 'इतिहास मेटाउनुहोस्',
histNone: !hist.length,
histEmpty: lang === 'en' ? 'Nothing checked yet.' : lang === 'hi' ? 'अभी कुछ जाँचा नहीं।' : 'अहिलेसम्म केही जाँचिएको छैन।',
histItems: hist.map(h => ({ text: h.u, score: h.score + '/100', color: h.score >= 60 ? '#FF3B30' : h.score >= 30 ? '#FF9500' : '#28A745', time: h.t ? new Date(h.t).toLocaleString(lang === 'ne' ? 'ne-NP' : lang === 'hi' ? 'hi-IN' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }) : (lang === 'en' ? 'Time not saved' : lang === 'hi' ? 'समय सेव नहीं हुआ' : 'समय सुरक्षित छैन') })),
wipe: () => { this.hist = []; this.store('hist', []); this.setState({}); },
other: L('English', 'नेपाली'),
toggle: () => this.setState({ lang: L('en', 'ne') }),
openVoice: () => this.setState({ focus: st.focus === 'voice' ? '' : 'voice' }),
openWhy: () => this.setState({ focus: st.focus === 'why' ? '' : 'why' }),
voiceT: st.focus === 'voice' ? 'translate(495px,15px) scale(1.6)' : 'rotate(-6deg)',
whyT: st.focus === 'why' ? 'translate(-495px,10px) scale(1.5)' : 'rotate(5deg)',
msgT: st.focus === 'voice' ? 'translate(-495px,-15px) scale(.6) rotate(-6deg)' : st.focus === 'why' ? 'translate(495px,-10px) scale(.6) rotate(5deg)' : 'rotate(-3deg)',
stamp: st.focus ? '0' : '1',
photoOpen: !!st.photo,
togglePhoto: () => this.setState({ photo: !st.photo }),
picked: (e) => this.readImage(e.target.files[0]),
fileName: st.file || '',
fileLabel: L('फाइल छान्नुहोस्', 'Choose file'),
cameraLabel: L('फोटो खिच्नुहोस्', 'Take photo'),
arrowD: st.focus === 'voice' ? 'M504 600C260 650 220 1031 462 1031' : 'M200 640C180 900 300 1031 462 1031',
close: () => this.setState({ focus: '' }),
isVoice: st.focus === 'voice',
isWhy: st.focus === 'why',
link: link,
onType: (e) => this.setState({ link: e.target.value, result: '' }),
detect: () => { if (link.trim()) this.setState({ result: this.keep(link, this.analyze(link)), error: false }); },
pick: (e) => { if (e.target.tagName !== 'SPAN') return; const u = e.target.textContent.replace('⚠','').trim(); this.setState({ link: u, result: this.keep(u, this.analyze(u)), error: false }); },
voiceOpen: !!st.voice,
listening: st.voice === 'on',
talkClass: st.talking ? 'talking' : '',
closeText: L('बन्द गर्नुहोस्', 'Close'),
voiceText: st.voice === 'fail' && st.why ? ({ 'not-allowed': 'Microphone is blocked. Allow it and try again.', network: 'Voice needs an internet connection.', 'language-not-supported': 'This language is not supported for voice. Try English.', 'no-speech': 'No speech was heard. Try again.' }[st.why] || 'Mic error: ' + st.why) : st.voice === 'fail' ? (L('माइक चलेन। कृपया टाइप गर्नुहोस्।', 'The mic did not work. Please type instead.')) : (L('सुन्दैछौँ… बोल्नुहोस्।', 'Listening… speak now.')),
speak: () => {
const R = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!R) { this.setState({ voice: 'fail' }); return; }
const r = this.rec = new R(); r.lang = L('ne-NP', 'en-US');
r.onspeechstart = () => this.setState({ talking: true });
r.onspeechend = () => this.setState({ talking: false });
r.continuous = true; r.interimResults = true;
let said = '';
const finish = (why) => {
if (this.rec !== r || this.state.voice !== 'on') return;
if (!said) { this.setState({ voice: 'fail', why: why || 'no-speech' }); return; }
this.setState({ voice: '', talking: false, link: said, result: this.keep(said, this.analyze(said)), error: false });
};
r.onresult = (e) => {
let parts = [];
for (const res of e.results) { const s = res[0].transcript.trim(); if (parts.length && s.startsWith(parts[parts.length - 1])) parts.pop(); parts.push(s); }
said = parts.join(' ').trim();
this.setState({ link: said, result: null });
};
r.onerror = (e) => finish(e.error);
r.onend = () => finish();
this.setState({ voice: 'on', why: '', talking: false, link: '', result: null }); try { r.start(); } catch (x) { this.setState({ voice: 'fail' }); }
},
stopVoice: () => { if (st.voice === 'on' && this.rec) { this.rec.stop(); return; } this.setState({ voice: '' }); if (this.rec) this.rec.abort(); },
heard: st.voice === 'on' ? link : '',
voiceBtn: st.voice === 'on' ? (lang === 'ne' ? 'बोलिसकेँ' : lang === 'hi' ? 'बोलना पूरा हुआ' : 'Finish talking') : L('बन्द गर्नुहोस्', 'Close'),
camera: () => { this.setState({ photo: false }); this.openCamera(lang); },
clear: () => this.setState({ result: null, error: false, busy: false }),
showResult: !!(st.result || st.busy || st.error),
...(() => {
const ne = lang === 'ne', r = st.result;
const out = { title: '', color: '#161310', bar: '0%', reasons: '', readText: '', advice: '', closeLabel: L('बन्द गर्नुहोस्', 'Close') };
if (st.busy) out.title = L('फोटो पढ्दैछौँ…', 'Reading your photo…');
else if (st.error) out.title = L('फोटो पढ्न सकिएन', 'Could not read the photo');
else if (r) {
const i = r.score >= 50 ? 2 : r.score >= 20 ? 1 : 0;
out.title = ({ ne: ['कम जोखिम', 'मध्यम जोखिम', 'उच्च जोखिम'], hi: ['कम जोखिम', 'मध्यम जोखिम', 'ज़्यादा जोखिम'], en: ['Low risk', 'Medium risk', 'High risk'] })[lang][i] + ' (' + r.score + '/100)';
out.color = ['#55504A', '#9A6500', '#C4261D'][i];
out.bar = r.score + '%';
out.reasons = r.hits.map(h => '• ' + L(h.ne, h.en)).join('\n') || (L('खतराको संकेत भेटिएन।', 'No warning signs found.'));
out.readText = r.read ? (L('फोटोबाट पढिएको: ', 'Read from photo: ')) + r.read : '';
out.advice = L('यो अनुमान मात्र हो। शंका लागे नखोल्नुहोस्।', 'This is only an estimate. If unsure, do not open it.');
}
return out;
})()
};
}
}
Object.assign(App.prototype, window.CyberSathi.storage, window.CyberSathi.scam, window.CyberSathi.chat, window.CyberSathi.photo);
return App;
};
