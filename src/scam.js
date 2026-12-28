// On-device heuristics only; nothing is uploaded.
const rules = [
  [/http:\/\//i, 'http (not encrypted)'],
  [/https?:\/\/\d{1,3}(\.\d{1,3}){3}/i, 'IP address link'],
  [/xn--/i, 'look-alike domain (punycode)'],
  [/https?:\/\/[^\/\s]*@/i, '@ hides the real domain'],
  [/\b(bit\.ly|tinyurl\.com|t\.co|cutt\.ly|is\.gd)\//i, 'shortened link'],
  [/(urgent|verify|suspended|prize|winner|عاجل|تحقق|جائزة|ربحت|דחוף|אמת|זכית|נחסם)/i, 'pressure or prize wording'],
  [/(password|otp|cvv|pin code|كلمة المرور|رمز التحقق|סיסמה|קוד אימות)/i, 'asks for secrets'],
];
export const scan = (t) => rules.filter(([r]) => r.test(t)).map(([, m]) => m);
