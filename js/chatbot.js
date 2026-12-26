// Chatbot: sends questions to Gemini
window.CyberSathi = window.CyberSathi || {};
window.CyberSathi.chat = {
ask(question, lang) {
const st = this.state || {}, text = (question || '').trim();
if (!text || st.chatBusy) return;
const msgs = [...(st.chatMsgs || []), { who: 'user', text }];
const show = (reply, who, busy) => this.setState({ chatMsgs: [...msgs, { who, text: reply }], chatBusy: busy });
this.setState({ chatMsgs: msgs, chatDraft: '', chatBusy: true });
this.sendToServer(msgs.filter(m => m.who !== 'bot err'), lang, part => this.setState({ chatMsgs: [...msgs, { who: 'bot', text: part }] })).then(reply => show(reply, 'bot', false)).catch(err => {
show(lang === 'ne' ? 'माफ गर्नुहोस्, जवाफ ल्याउन सकिएन (' + err.message + ')। इन्टरनेट जाँच्नुहोस्।' : lang === 'hi' ? 'माफ़ करें, जवाब नहीं मिल सका (' + err.message + ')। इंटरनेट जाँचें।' : "Sorry, couldn't get a reply (" + err.message + '). Check your internet.', 'bot err', false);
});
},
async sendToServer(history, lang, onText) {
  const stop = new AbortController();
  let timer;
  const wait = () => { clearTimeout(timer); timer = setTimeout(() => stop.abort(), 30000); };
  try {
    wait();
    const res = await fetch('https://cybersathichatbotserver.vercel.app/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang, messages: history.slice(-8) }),
      signal: stop.signal
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const reader = res.body.getReader(), decoder = new TextDecoder();
    let text = '';
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      wait();
      text += decoder.decode(value, { stream: true });
      onText(text);
    }
    if (!text.trim()) throw new Error('empty');
    return text.trim();
  } catch (e) {
    throw e.name === 'AbortError' ? new Error('timeout') : e;
  } finally { clearTimeout(timer); }
}
};
