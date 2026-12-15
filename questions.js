/* أسئلة لعبة اجمعي العسل — مشتركة بين اللعبة وصفحة التعديل */
(function () {
  const KEY = 'honeyMeadowSubtractionQuestions';

  // الأسئلة ١–٦ من ملف العرض (الخيارات مرتبة من اليمين إلى اليسار كما في الشرائح)
  // الأسئلة ٧–١٠ أُضيفت لإكمال اللعبة على نفس الدرس (الطرح)
  // المسألة يمكن أن تكون سطرين أو أكثر (كل سطر مسألة)، و«؟» مكان العدد المطلوب
  const DEFAULT_QUESTIONS = [
    { text: 'أوجدي ناتج الطرح:', expr: '٨ − ٣ = ؟', options: ['٥', '٤', '٣'], answer: 0 },
    { text: 'أوجدي ناتج الطرح:', expr: '٧ − ٧ = ؟', options: ['١٤', '٠', '٧'], answer: 1 },
    { text: 'أكملي الحقائق المترابطة:', expr: '٤ + ؟ = ٨\n٨ − ٤ = ؟', options: ['١٢', '٥', '٤'], answer: 2 },
    { text: 'أوجدي العدد الناقص:', expr: '٦ − ؟ = ٣', options: ['٣', '٤', '٦'], answer: 0 },
    { text: 'أوجدي ناتج الطرح:', expr: '١٤ − ٧ = ؟', options: ['١٠', '٧', '٥'], answer: 1 },
    { text: 'أوجدي ناتج الطرح:', expr: '٧ − ٠ = ؟', options: ['٠', '٥', '٧'], answer: 2 },
    { text: 'أوجدي ناتج الطرح:', expr: '٩ − ٦ = ؟', options: ['٤', '٣', '١٥'], answer: 1 },
    { text: 'أوجدي العدد الناقص:', expr: '١٠ − ؟ = ٤', options: ['٦', '١٤', '٥'], answer: 0 },
    { text: 'أكملي الحقائق المترابطة:', expr: '٥ + ؟ = ٩\n٩ − ٥ = ؟', options: ['٣', '١٤', '٤'], answer: 2 },
    { text: 'في الحديقة ١٢ زهرة، جمعت النحلة رحيق ٩ زهرات منها. كم زهرة بقيت؟', expr: '١٢ − ٩ = ؟', options: ['٢١', '٣', '٤'], answer: 1 },
  ];

  // أرقام عربية + رموز صحيحة
  const toArabic = s => String(s ?? '')
    .replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d])
    .replace(/[–—]/g, '−')
    .replace(/(^|[\s٠-٩])-(?=[\s٠-٩]|$)/gm, '$1−')
    .replace(/\*/g, '×')
    .replace(/\?/g, '؟');

  const clone = o => JSON.parse(JSON.stringify(o));

  function normalize(list) {
    if (!Array.isArray(list) || !list.length) return null;
    return list.map(q => {
      const options = (Array.isArray(q?.options) ? q.options : []).slice(0, 4).map(o => toArabic(o).trim());
      while (options.length < 2) options.push('');
      const answer = Math.min(Math.max(0, (q?.answer | 0)), options.length - 1);
      const expr = toArabic(q?.expr || '').split('\n').map(l => l.trim()).filter(Boolean).join('\n');
      return { text: toArabic(q?.text).trim(), expr, options, answer };
    });
  }

  // رابط قابل للمشاركة: الأسئلة مضمّنة في الرابط نفسه
  function encode(list) {
    const bytes = new TextEncoder().encode(JSON.stringify(list));
    let bin = '';
    bytes.forEach(b => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decode(str) {
    try {
      const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/'));
      const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
      return normalize(JSON.parse(new TextDecoder().decode(bytes)));
    } catch (e) { return null; }
  }

  function loadSaved() {
    try { return normalize(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return null; }
  }
  function save(list) { localStorage.setItem(KEY, JSON.stringify(list)); }
  function reset() { localStorage.removeItem(KEY); }

  // اللعبة: الرابط أولاً، ثم المحفوظ على هذا الجهاز، ثم الأسئلة الأصلية
  function loadForGame() {
    const m = location.hash.match(/[#&]q=([^&]+)/);
    if (m) { const fromLink = decode(m[1]); if (fromLink) return fromLink; }
    return loadSaved() || normalize(clone(DEFAULT_QUESTIONS));
  }

  // «سؤال» مع العدد بحسب قواعد العدد والمعدود
  function countWord(n) {
    if (n === 1) return 'سؤال واحد';
    if (n === 2) return 'سؤالان';
    if (n >= 3 && n <= 10) return toArabic(n) + ' أسئلة';
    return toArabic(n) + ' سؤالًا';
  }

  window.HoneyQuestions = {
    DEFAULT_QUESTIONS, normalize, toArabic, encode, decode, loadSaved, save, reset, loadForGame, countWord,
    defaults: () => normalize(clone(DEFAULT_QUESTIONS)),
  };
})();
