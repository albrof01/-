/* =====================================================================
   إعدادات المنصة — عدّل هذا الملف فقط لتغيير بيانات المالك وقنوات التواصل.
   اترك أي قناة فارغة ('') وسيختفي زرها تلقائياً.
   ===================================================================== */
window.PLATFORM = {
  owner: 'Mohamed Saadabi',
  year: 2026,
  contacts: {
    whatsapp: '249127004555',   // رقم واتساب بالصيغة الدولية بدون + مثل: 249127004555
    phone: '',      // رقم الاتصال مثل: +249912345678
    email: '',      // مثل: name@example.com
    telegram: 'albrof0',   // اسم المستخدم بدون @ مثل: mohamed_saadabi
    facebook: 'https://www.facebook.com/profile.php?id=61579917364062',   // رابط كامل مثل: https://facebook.com/...
    instagram: ''   // رابط كامل مثل: https://instagram.com/...
  }
};

/* يبني تذييل حقوق الملكية وقنوات التواصل (تستخدمه كل الصفحات) */
window.platformFooterHTML = function (lang) {
  const P = window.PLATFORM || {}, c = P.contacts || {}, en = lang === 'en';
  const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const safeUrl = u => /^https:\/\//i.test(u || '') ? e(u) : '';
  const links = [];
  if (c.whatsapp && /^\d{8,15}$/.test(c.whatsapp)) links.push(['💬 ' + (en ? 'WhatsApp' : 'واتساب'), 'https://wa.me/' + c.whatsapp]);
  if (c.phone && /^\+?[\d\s-]{6,20}$/.test(c.phone)) links.push(['📞 ' + (en ? 'Call' : 'اتصال'), 'tel:' + c.phone.replace(/[\s-]/g, '')]);
  if (c.email && /^[^\s@<>"']+@[^\s@<>"']+$/.test(c.email)) links.push(['✉️ ' + (en ? 'Email' : 'البريد'), 'mailto:' + c.email]);
  if (c.telegram && /^[A-Za-z0-9_]{3,32}$/.test(c.telegram)) links.push(['✈️ Telegram', 'https://t.me/' + c.telegram]);
  if (safeUrl(c.facebook)) links.push(['👍 Facebook', c.facebook]);
  if (safeUrl(c.instagram)) links.push(['📷 Instagram', c.instagram]);
  return '<div class="pfoot-in" data-notr>' +
    (links.length ? '<div class="pfoot-title">' + (en ? 'Contact the platform owner' : 'تواصل مع مالك المنصة') + '</div><div class="pfoot-links">' +
      links.map(l => '<a href="' + e(l[1]) + '" target="_blank" rel="noopener">' + e(l[0]) + '</a>').join('') + '</div>' : '') +
    '<div class="pfoot-copy">© ' + e(P.year || new Date().getFullYear()) + ' ' + e(P.owner || '') + (en ? '. All rights reserved.' : '. جميع الحقوق محفوظة.') + '</div></div>';
};
window.PFOOT_CSS = '.pfoot{text-align:center;color:#78716c;font-size:13px;padding:8px 16px 24px}.pfoot-title{font-weight:700;margin-bottom:8px}.pfoot-links{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:10px}.pfoot-links a{padding:7px 14px;border-radius:99px;background:#fff;border:1px solid #e7dfd7;text-decoration:none;color:#1c1917;font-weight:700}.pfoot-copy{font-size:12px;opacity:.85}';
