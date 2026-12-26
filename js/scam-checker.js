// Rules that score a link or message
window.CyberSathi = window.CyberSathi || {};
window.CyberSathi.scam = {
analyze(text) {
const s = text.toLowerCase(), hits = [];
const add = (re, pts, en, ne) => { if (re.test(s)) hits.push({ pts, en, ne }); };
add(/http:\/\//, 10, 'Link is not encrypted (http)', 'लिंक सुरक्षित (https) छैन');
add(/(\d{1,3}\.){3}\d{1,3}/, 20, 'Link uses a number address instead of a name', 'लिंकमा नामको सट्टा नम्बर छ');
add(/\.(xyz|top|tk|ml|click|example)\b/, 15, 'Unusual web address ending', 'वेब ठेगानाको अन्त्य अनौठो छ');
add(/\b(bit\.ly|tinyurl\.com|t\.co|cutt\.ly|is\.gd)\//, 15, 'Short link hides the real address', 'छोटो लिंकले असली ठेगाना लुकाउँछ');
add(/https?:\/\/[^\/\s]*@/, 20, 'Address is disguised', 'ठेगाना लुकाइएको छ');
const urls = s.match(/(https?:\/\/)?[^\s\/?#]+\.[a-z\-0-9]{2,}[^\s]*/g) || [];
const hosts = urls.map(u => u.replace(/^https?:\/\//, '').split(/[\/?#]/)[0].split('@').pop().split(':')[0]);
const official = h => /(^|\.)(esewa\.com\.np|khalti\.com)$/.test(h);
const brand = /esewa|khalti/;
const flag = (ok, pts, en, ne) => { if (ok) hits.push({ pts, en, ne }); };
flag(hosts.some(h => !official(h) && (brand.test(h) || /bank[a-z0-9]*[-.](verify|login|secure|reward|bonus|win)/.test(h))), 25, 'May be pretending to be a payment service or bank', 'बैंक वा भुक्तानी सेवाको नक्कल हुन सक्छ');
flag(hosts.some(h => /xn--|[^\x00-\x7f]/.test(h) || (!brand.test(h) && brand.test(h.replace(/0/g, 'o').replace(/1/g, 'l').replace(/3/g, 'e').replace(/5/g, 's')))), 30, 'Uses lookalike characters', 'उस्तै देखिने अक्षर प्रयोग भएको छ');
flag(urls.some(u => /[?&](url|redirect|next|goto|return)=(https?|\/\/)/.test(u) || /.https?(:\/\/|%3a)/.test(u)), 20, 'May redirect you to another site', 'अर्को साइटमा पठाउन सक्छ');
flag(hosts.some(h => ['bank-verify.example', 'lottery-winner.example'].includes(h)), 50, 'Found in the demo blocklist', 'डेमो ब्लकलिस्टमा भेटियो');
add(/log-?in|sign-?in|verify|otp|password|\bpin\b|पासवर्ड/, 10, 'Has login, OTP or password words', 'लगइन, OTP वा पासवर्डका शब्द छन्');
add(/won|winner|prize|lottery|reward|bonus|free|जित्नुभयो|जीता|जीते|इनाम|लॉटरी|पुरस्कार|चिट्ठा/, 10, 'Offers a prize or free money', 'पुरस्कार वा सित्तैको लोभ छ');
add(/urgent|immediately|\bnow\b|blocked|closed|तुरुन्त|तुरंत|अभी|बंद|अहिले|बन्द/, 10, 'Rushes or threatens you', 'हतार गराइएको वा धम्की छ');
const score = Math.min(100, hits.reduce((a, h) => a + h.pts, 0));
return { score, hits };
}
};
