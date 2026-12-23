(() => {
  const STORAGE_KEY = 'saudi_health_cards_v1';

  const DEFAULT_PREVIEW = {
    certNumber: '41717-1448',
    issuePlace: 'أمانة مدينة الرياض',
    expiryDate: '06/06/1449',
    fullName: 'حميد احمد العماري',
    idNumber: '2634610337',
    gender: 'ذكر',
    nationality: 'اليمن',
    profession: 'عامل تعبئة وتغليف',
    photoDataUrl: ''
  };

  const I18N = {
    ar: {
      portalTitle: 'أمانة منطقة الرياض',
      newCertificate: 'شهادة جديدة',
      createTitle: 'إنشاء شهادة صحية',
      editTitle: 'تعديل الشهادة',
      reset: 'مسح',
      certNumber: 'رقم الشهادة',
      issuePlace: 'مكان الاصدار',
      expiryDate: 'نهاية الصلاحية',
      fullName: 'الاسم',
      idNumber: 'رقم الهوية',
      gender: 'الجنس',
      nationality: 'الجنسية',
      profession: 'المهنة',
      qrUrl: 'رابط رمز الاستجابة السريعة (QR URL)',
      siteBaseUrl: 'رابط الموقع المستضاف للتحقق (اختياري عند التجربة محلياً)',
      uploadQr: 'رفع صورة QR',
      resetQr: 'استعادة',
      testQrView: 'معاينة رابط QR',
      choosePhoto: 'اختر الصورة الشخصية',
      cropPhoto: 'قص الصورة',
      removePhoto: 'إزالة',
      cropModalTitle: 'قص وتعديل الصورة الشخصية',
      cropHint: 'اسحب الصورة لتحريكها واستخدم شريط التكبير لضبط القص',
      zoomLabel: 'التكبير',
      resetCrop: 'إعادة ضبط',
      cancel: 'إلغاء',
      applyCrop: 'اعتماد القص',
      saveCard: 'إنشاء وحفظ الشهادة',
      updateCard: 'تحديث الشهادة',
      livePreview: 'معاينة الشهادة',
      frontSide: 'الوجه الأمامي',
      backSide: 'الوجه الخلفي',
      printCard: 'طباعة / PDF',
      savedRecords: 'الشهادات المحفوظة',
      colPhoto: 'الصورة',
      colActions: 'إجراءات',
      noRecords: 'لا توجد شهادات محفوظة.',
      searchPlaceholder: 'بحث بالاسم، رقم الهوية، أو رقم الشهادة...',
      btnPreview: 'معاينة',
      btnEdit: 'تعديل',
      btnDelete: 'حذف',
      confirmDelete: 'هل أنت متأكد من حذف هذه الشهادة؟',
      langBtn: 'English'
    },
    en: {
      portalTitle: 'Riyadh Region Municipality',
      newCertificate: 'New Certificate',
      createTitle: 'Create Health Certificate',
      editTitle: 'Edit Certificate',
      reset: 'Clear',
      certNumber: 'Certificate No.',
      issuePlace: 'Place of Issue',
      expiryDate: 'Expiry Date',
      fullName: 'Name',
      idNumber: 'ID Number',
      gender: 'Gender',
      nationality: 'Nationality',
      profession: 'Profession',
      qrUrl: 'QR Redirect URL',
      siteBaseUrl: 'Hosted Site URL for QR Verification (optional when local)',
      uploadQr: 'Upload QR Image',
      resetQr: 'Reset',
      testQrView: 'Open QR Link',
      choosePhoto: 'Choose Personal Photo',
      cropPhoto: 'Crop Photo',
      removePhoto: 'Remove',
      cropModalTitle: 'Crop & Adjust Photo',
      cropHint: 'Drag the photo to position and use the zoom slider to crop',
      zoomLabel: 'Zoom',
      resetCrop: 'Reset',
      cancel: 'Cancel',
      applyCrop: 'Apply Crop',
      saveCard: 'Create & Save Certificate',
      updateCard: 'Update Certificate',
      livePreview: 'Certificate Preview',
      frontSide: 'Front',
      backSide: 'Back',
      printCard: 'Print / PDF',
      savedRecords: 'Saved Certificates',
      colPhoto: 'Photo',
      colActions: 'Actions',
      noRecords: 'No saved certificates yet.',
      searchPlaceholder: 'Search by name, ID number, or certificate no...',
      btnPreview: 'View',
      btnEdit: 'Edit',
      btnDelete: 'Delete',
      confirmDelete: 'Delete this certificate?',
      langBtn: 'العربية'
    }
  };

  let currentLang = 'ar';
  let currentCardLang = 'ar';
  let currentPhotoDataUrl = '';
  let originalPhotoDataUrl = '';
  let currentQrPhotoThumb = '';
  let currentQrImageDataUrl = '';
  let currentShortCode = '';
  let records = loadRecords();
  let translateTimer = null;
  let viewerRecord = null;

  const EN_TO_AR_DICT = {
    'male': 'ذكر',
    'female': 'أنثى',
    'riyadh municipality': 'أمانة مدينة الرياض',
    'riyadh region municipality': 'أمانة منطقة الرياض',
    'al-muzahimiyah municipality': 'بلدية المزاحمية',
    'al muzahimiyah municipality': 'بلدية المزاحمية',
    'india': 'الهند',
    'yemen': 'اليمن',
    'pakistan': 'باكستان',
    'bangladesh': 'بنغلاديش',
    'egypt': 'مصر',
    'sudan': 'السودان',
    'philippines': 'الفلبين',
    'nepal': 'نيبال',
    'syria': 'سوريا',
    'jordan': 'الأردن',
    'saudi arabia': 'المملكة العربية السعودية',
    'sales representative': 'مندوب مبيعات',
    'packing worker': 'عامل تعبئة وتغليف',
    'computer technician': 'فني كمبيوتر',
    'technician': 'فني',
    'engineer': 'مهندس',
    'manager': 'مدير',
    'supervisor': 'مشرف',
    'accountant': 'محاسب',
    'electrician': 'كهربائي',
    'plumber': 'سباك',
    'carpenter': 'نجار',
    'helper': 'مساعد',
    'worker': 'عامل',
    'chef': 'طباخ',
    'cook': 'طباخ',
    'waiter': 'نادل',
    'cleaner': 'عامل نظافة',
    'baker': 'خباز',
    'butcher': 'جزار',
    'driver': 'سائق',
    'cashier': 'أمين صندوق',
    'barista': 'معد قهوة'
  };

  const AR_TO_EN_DICT = {
    'ذكر': 'Male',
    'أنثى': 'Female',
    'أمانة مدينة الرياض': 'Riyadh Municipality',
    'أمانة منطقة الرياض': 'Riyadh Region Municipality',
    'بلدية المزاحمية': 'Al-Muzahimiyah Municipality',
    'حميد احمد العماري': 'Hameed Ahmed Al-Ammari',
    'عبد الغفور ثودوكا ثودوكا': 'Abdul Ghafoor Thoduka',
    'الهند': 'India',
    'اليمن': 'Yemen',
    'باكستان': 'Pakistan',
    'بنغلاديش': 'Bangladesh',
    'مصر': 'Egypt',
    'السودان': 'Sudan',
    'الفلبين': 'Philippines',
    'نيبال': 'Nepal',
    'سوريا': 'Syria',
    'الأردن': 'Jordan',
    'المملكة العربية السعودية': 'Saudi Arabia',
    'مندوب مبيعات': 'Sales Representative',
    'عامل تعبئة وتغليف': 'Packing Worker',
    'عامل': 'Worker',
    'طباخ': 'Chef',
    'نادل': 'Waiter',
    'عامل نظافة': 'Cleaner',
    'خباز': 'Baker',
    'جزار': 'Butcher',
    'سائق': 'Driver',
    'أمين صندوق': 'Cashier',
    'معد قهوة': 'Barista'
  };

  const translationCache = new Map();
  const translationCacheEn = new Map();

  function hasLatin(text) {
    return /[A-Za-z]/.test(text || '');
  }

  function hasArabic(text) {
    return /[\u0600-\u06FF]/.test(text || '');
  }

  async function translateEnToAr(text) {
    const clean = (text || '').trim();
    if (!clean || !hasLatin(clean)) return clean;

    const lower = clean.toLowerCase();
    if (EN_TO_AR_DICT[lower]) return EN_TO_AR_DICT[lower];
    if (translationCache.has(lower)) return translationCache.get(lower);

    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&q=${encodeURIComponent(clean)}`;
      const res = await fetch(url);
      if (!res.ok) return clean;
      const data = await res.json();
      const translated = Array.isArray(data?.[0])
        ? data[0].map((part) => part?.[0] || '').join('').trim()
        : '';
      if (translated) {
        translationCache.set(lower, translated);
        return translated;
      }
    } catch {
      // Offline or blocked; fall back to original text
    }
    return clean;
  }

  async function translateArToEn(text) {
    const clean = (text || '').trim();
    if (!clean || !hasArabic(clean)) return clean;

    if (AR_TO_EN_DICT[clean]) return AR_TO_EN_DICT[clean];
    if (translationCacheEn.has(clean)) return translationCacheEn.get(clean);

    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl=en&dt=t&q=${encodeURIComponent(clean)}`;
      const res = await fetch(url);
      if (!res.ok) return clean;
      const data = await res.json();
      const translated = Array.isArray(data?.[0])
        ? data[0].map((part) => part?.[0] || '').join('').trim()
        : '';
      if (translated) {
        translationCacheEn.set(clean, translated);
        return translated;
      }
    } catch {
      // Offline or blocked; fall back to original text
    }
    return clean;
  }

  const form = document.getElementById('cardForm');
  const editingIdInput = document.getElementById('editingId');
  const formHeading = document.getElementById('formHeading');
  const saveBtn = document.getElementById('saveBtn');

  const fields = {
    certNumber: document.getElementById('certNumber'),
    issuePlace: document.getElementById('issuePlace'),
    expiryDate: document.getElementById('expiryDate'),
    fullName: document.getElementById('fullName'),
    idNumber: document.getElementById('idNumber'),
    gender: document.getElementById('gender'),
    nationality: document.getElementById('nationality'),
    profession: document.getElementById('profession')
  };

  const previews = {
    certNumber: document.getElementById('prevCertNumber'),
    issuePlace: document.getElementById('prevIssuePlace'),
    expiryDate: document.getElementById('prevExpiryDate'),
    fullName: document.getElementById('prevFullName'),
    idNumber: document.getElementById('prevIdNumber'),
    gender: document.getElementById('prevGender'),
    nationality: document.getElementById('prevNationality'),
    profession: document.getElementById('prevProfession')
  };

  const photoInput = document.getElementById('photoInput');
  const recropPhotoBtn = document.getElementById('recropPhotoBtn');
  const clearPhotoBtn = document.getElementById('clearPhotoBtn');
  const previewPhotoImg = document.getElementById('previewPhotoImg');
  const photoPlaceholder = document.getElementById('photoPlaceholder');
  const previewQrBox = document.getElementById('previewQrBox');
  const qrUrlInput = document.getElementById('qrUrl');
  const qrImageInput = document.getElementById('qrImageInput');
  const clearQrImageBtn = document.getElementById('clearQrImageBtn');

  const cropModal = document.getElementById('cropModal');
  const cropViewport = document.getElementById('cropViewport');
  const cropSourceImg = document.getElementById('cropSourceImg');
  const cropZoom = document.getElementById('cropZoom');
  const cropResetBtn = document.getElementById('cropResetBtn');
  const cropCloseBtn = document.getElementById('cropCloseBtn');
  const cropCancelBtn = document.getElementById('cropCancelBtn');
  const cropApplyBtn = document.getElementById('cropApplyBtn');

  const cardFront = document.getElementById('cardFront');
  const cardBack = document.getElementById('cardBack');
  const cardLangButtons = document.querySelectorAll('[data-card-lang]');
  const showFrontBtn = document.getElementById('showFrontBtn');
  const showBackBtn = document.getElementById('showBackBtn');
  const printCardBtn = document.getElementById('printCardBtn');
  const openScannedViewBtn = document.getElementById('openScannedViewBtn');
  const printContainer = document.getElementById('printContainer');
  const viewerShell = document.getElementById('viewerShell');
  const viewerCards = document.getElementById('viewerCards');

  const resetFormBtn = document.getElementById('resetFormBtn');
  const addNewBtn = document.getElementById('addNewBtn');
  const langToggle = document.getElementById('langToggle');
  const searchInput = document.getElementById('searchInput');
  const recordsBody = document.getElementById('recordsBody');
  const emptyState = document.getElementById('emptyState');

  function loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // Ignore storage errors
    }
    return [];
  }

  function persistRecords() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // Ignore quota errors
    }
  }

  // Real scannable QR code generator (with high-density SVG fallback)
  function renderQrSvg(payloadText) {
    if (currentQrImageDataUrl) {
      previewQrBox.innerHTML = `<img src="${currentQrImageDataUrl}" alt="QR Code" />`;
      clearQrImageBtn.hidden = false;
      return;
    }
    clearQrImageBtn.hidden = true;

    if (typeof window.qrcode === 'function') {
      try {
        let qr = null;
        // Force Version 14+ (73x73 with 4x4 alignment grid) to match the exact dense QR model
        const attempts = [
          [14, 'H'],
          [14, 'M'],
          [14, 'L'],
          [16, 'M'],
          [18, 'L'],
          [22, 'L'],
          [0, 'L']
        ];
        for (const [ver, ec] of attempts) {
          try {
            const candidate = window.qrcode(ver, ec);
            candidate.addData(payloadText);
            candidate.make();
            qr = candidate;
            break;
          } catch {
            // Try larger version / lower EC if payload is longer
          }
        }
        if (qr) {
          const count = qr.getModuleCount();
          let rects = '';
          for (let r = 0; r < count; r++) {
            for (let c = 0; c < count; c++) {
              if (qr.isDark(r, c)) {
                rects += `<rect x="${c}" y="${r}" width="1" height="1" fill="#111111" />`;
              }
            }
          }
          previewQrBox.innerHTML = `<svg viewBox="0 0 ${count} ${count}" shape-rendering="crispEdges">${rects}</svg>`;
          return;
        }
      } catch {
        // Fall back to offline matrix
      }
    }

    const size = 65;
    const matrix = Array.from({ length: size }, () => Array(size).fill(false));
    const reserved = Array.from({ length: size }, () => Array(size).fill(false));

    function drawFinder(r0, c0) {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = r0 + r;
          const cc = c0 + c;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          reserved[rr][cc] = true;
          if (r >= 0 && r < 7 && c >= 0 && c < 7) {
            const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
            const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
            matrix[rr][cc] = isBorder || isCenter;
          }
        }
      }
    }

    function drawAlignment(cr, cc) {
      for (let r = -2; r <= 2; r++) {
        for (let c = -2; c <= 2; c++) {
          const rr = cr + r;
          const cc2 = cc + c;
          if (rr < 0 || rr >= size || cc2 < 0 || cc2 >= size) continue;
          reserved[rr][cc2] = true;
          const isBorder = Math.abs(r) === 2 || Math.abs(c) === 2;
          const isCenter = r === 0 && c === 0;
          matrix[rr][cc2] = isBorder || isCenter;
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      reserved[6][i] = true;
      reserved[i][6] = true;
      matrix[6][i] = i % 2 === 0;
      matrix[i][6] = i % 2 === 0;
    }

    // Internal 5x5 alignment squares matching high-density QR layout
    const alignCoords = [6, 22, 38, 58];
    for (const r of alignCoords) {
      for (const c of alignCoords) {
        if ((r === 6 && c === 6) || (r === 6 && c === 58) || (r === 58 && c === 6)) continue;
        drawAlignment(r, c);
      }
    }

    let seed = 2166136261;
    for (let i = 0; i < payloadText.length; i++) {
      seed ^= payloadText.charCodeAt(i);
      seed = Math.imul(seed, 16777619);
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (reserved[r][c]) continue;
        seed ^= (r * 37 + c * 19) + 0x9e3779b9;
        seed = Math.imul(seed, 16777619);
        matrix[r][c] = ((seed >>> 0) % 10) < 5;
      }
    }

    let rects = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (matrix[r][c]) {
          rects += `<rect x="${c}" y="${r}" width="1" height="1" fill="#111111" />`;
        }
      }
    }

    previewQrBox.innerHTML = `<svg viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges">${rects}</svg>`;
  }

  function formatDateDDMMYYYY(val) {
    const clean = (val || '').trim();
    const match = clean.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);
    if (match) {
      const [, yyyy, mm, dd] = match;
      return `${dd.padStart(2, '0')}/${mm.padStart(2, '0')}/${yyyy}`;
    }
    return clean;
  }

  function formatGenderForCard(val) {
    if (currentCardLang === 'en') {
      return val === 'ذكر' ? 'Male' : val === 'أنثى' ? 'Female' : val;
    }
    return val === 'Male' ? 'ذكر' : val === 'Female' ? 'أنثى' : val;
  }

  async function ensureTranslationsForPreview() {
    const keysToTranslate = ['issuePlace', 'fullName', 'nationality', 'profession'];
    const targetMode = currentCardLang;
    const tasks = keysToTranslate.map(async (key) => {
      const raw = fields[key].value.trim() || DEFAULT_PREVIEW[key];
      if (targetMode === 'ar' && hasLatin(raw)) {
        const ar = await translateEnToAr(raw);
        if (currentCardLang === 'ar') {
          previews[key].textContent = ar;
        }
      } else if (targetMode === 'en' && hasArabic(raw)) {
        const en = await translateArToEn(raw);
        if (currentCardLang === 'en') previews[key].textContent = en;
      }
    });
    await Promise.all(tasks);
    if (targetMode === 'ar' && !viewerRecord && !qrUrlInput.value.trim()) {
      renderQrSvg(buildShareUrlForCard());
    }
  }

  function applyCardLanguage(mode) {
    currentCardLang = mode;
    const classes = ['card-lang-ar', 'card-lang-en'];
    [cardFront, cardBack].forEach((card) => {
      card.classList.remove(...classes);
      card.classList.add(`card-lang-${mode}`);
      card.setAttribute('dir', mode === 'en' ? 'ltr' : 'rtl');
    });
    cardLangButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cardLang === mode);
    });
    if (!viewerRecord) {
      updatePreview();
      ensureTranslationsForPreview();
    }
  }

  function utf8ToBase64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function base64UrlToUtf8(b64) {
    const pad = b64.length % 4 ? '='.repeat(4 - (b64.length % 4)) : '';
    const norm = b64.replace(/-/g, '+').replace(/_/g, '/') + pad;
    const bin = atob(norm);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function compressPhotoForQr(dataUrl) {
    return new Promise((resolve) => {
      if (!dataUrl) {
        resolve('');
        return;
      }
      const img = new Image();
      img.onload = () => {
        const w = 28;
        const h = 36;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const webp = canvas.toDataURL('image/webp', 0.22);
        if (webp.startsWith('data:image/webp')) {
          resolve('w:' + webp.slice(23));
          return;
        }
        const jpg = canvas.toDataURL('image/jpeg', 0.22);
        resolve('j:' + jpg.slice(23));
      };
      img.onerror = () => resolve('');
      img.src = dataUrl;
    });
  }

  function getActiveCardSnapshot() {
    const pickArabicOrInput = (key) => {
      const raw = fields[key].value.trim() || DEFAULT_PREVIEW[key];
      const shown = (previews[key].textContent || '').trim();
      if (currentCardLang === 'ar' && shown && !hasLatin(shown)) return shown;
      if (hasLatin(raw)) {
        const lower = raw.toLowerCase();
        return EN_TO_AR_DICT[lower] || translationCache.get(lower) || raw;
      }
      return raw;
    };

    return {
      id: editingIdInput.value || '',
      c: fields.certNumber.value.trim() || DEFAULT_PREVIEW.certNumber,
      i: pickArabicOrInput('issuePlace'),
      e: formatDateDDMMYYYY(fields.expiryDate.value.trim() || DEFAULT_PREVIEW.expiryDate),
      n: pickArabicOrInput('fullName'),
      d: fields.idNumber.value.trim() || DEFAULT_PREVIEW.idNumber,
      g: formatGenderForCard(fields.gender.value || DEFAULT_PREVIEW.gender),
      t: pickArabicOrInput('nationality'),
      p: pickArabicOrInput('profession'),
      l: 'ar',
      ph: currentQrPhotoThumb || ''
    };
  }

  const SITE_BASE_KEY = 'saudi_health_site_base_v1';
  const siteBaseUrlInput = document.getElementById('siteBaseUrl');
  try {
    siteBaseUrlInput.value = localStorage.getItem(SITE_BASE_KEY) || '';
  } catch {
    // Ignore storage errors
  }

  function getVerificationBaseUrl() {
    const customBase = (siteBaseUrlInput.value || '').trim();
    if (customBase) return customBase.split('#')[0].split('?')[0];
    return window.location.href.split('#')[0].split('?')[0];
  }

  function getCardApiUrl() {
    const base = getVerificationBaseUrl();
    try {
      const target = new URL(base);
      if (target.protocol === 'http:' || target.protocol === 'https:') {
        return `${target.origin}/api/card`;
      }
    } catch {
      // Ignore invalid URL
    }
    return '/api/card';
  }

  function isCloudCodeValid(code) {
    return typeof code === 'string' && /^[A-Za-z0-9]{6,16}$/.test(code);
  }

  function generateShortCode(length = 10) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    if (window.crypto && window.crypto.getRandomValues) {
      const bytes = new Uint8Array(length);
      window.crypto.getRandomValues(bytes);
      for (let i = 0; i < length; i++) out += chars[bytes[i] % chars.length];
    } else {
      for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
  }

  async function saveCardToCloud(snap) {
    try {
      const apiUrl = getCardApiUrl();
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(snap)
      });
      if (!res.ok) return null;
      const data = await res.json();
      return data && isCloudCodeValid(data.code) ? data.code.toUpperCase() : null;
    } catch {
      return null;
    }
  }

  function buildShareUrlForCard() {
    const base = getVerificationBaseUrl();
    if (currentShortCode && isCloudCodeValid(currentShortCode)) {
      return `${base}?${currentShortCode.toUpperCase()}`;
    }
    const snap = getActiveCardSnapshot();
    const cleanField = (v) => String(v || '').replace(/\x1f/g, ' ');
    const packed = [
      cleanField(snap.id),
      cleanField(snap.c),
      cleanField(snap.i),
      cleanField(snap.e),
      cleanField(snap.n),
      cleanField(snap.d),
      cleanField(snap.g),
      cleanField(snap.t),
      cleanField(snap.p),
      cleanField(snap.ph)
    ].join('\x1f');
    const encoded = utf8ToBase64Url(packed);
    return `${base}#c=${encoded}`;
  }

  function updatePreview() {
    Object.keys(fields).forEach((key) => {
      const val = fields[key].value.trim();
      const displayVal = val || DEFAULT_PREVIEW[key];
      if (key === 'gender') {
        previews[key].textContent = formatGenderForCard(displayVal);
      } else if (key === 'expiryDate') {
        previews[key].textContent = formatDateDDMMYYYY(displayVal);
      } else if (currentCardLang === 'ar' && hasLatin(displayVal)) {
        const lower = displayVal.toLowerCase();
        previews[key].textContent = EN_TO_AR_DICT[lower] || translationCache.get(lower) || displayVal;
      } else if (currentCardLang === 'en' && hasArabic(displayVal)) {
        previews[key].textContent = AR_TO_EN_DICT[displayVal] || translationCacheEn.get(displayVal) || displayVal;
      } else {
        previews[key].textContent = displayVal;
      }
    });

    clearTimeout(translateTimer);
    translateTimer = setTimeout(() => {
      ensureTranslationsForPreview();
    }, 400);

    if (currentPhotoDataUrl) {
      previewPhotoImg.src = currentPhotoDataUrl;
      previewPhotoImg.hidden = false;
      photoPlaceholder.hidden = true;
      recropPhotoBtn.hidden = false;
    } else {
      previewPhotoImg.hidden = true;
      photoPlaceholder.hidden = false;
      recropPhotoBtn.hidden = true;
    }

    const customUrl = qrUrlInput.value.trim();
    const qrPayload = customUrl || buildShareUrlForCard();
    renderQrSvg(qrPayload);
  }

  function fillForm(data, editingId = '') {
    editingIdInput.value = editingId;
    Object.keys(fields).forEach((key) => {
      fields[key].value = data[key] || '';
    });
    qrUrlInput.value = data.qrUrl || '';
    currentShortCode = data.shortCode || '';
    currentPhotoDataUrl = data.photoDataUrl || '';
    originalPhotoDataUrl = data.photoDataUrl || '';
    currentQrImageDataUrl = data.qrImageDataUrl || '';
    formHeading.textContent = editingId ? I18N[currentLang].editTitle : I18N[currentLang].createTitle;
    saveBtn.textContent = editingId ? I18N[currentLang].updateCard : I18N[currentLang].saveCard;
    compressPhotoForQr(currentPhotoDataUrl).then((thumb) => {
      currentQrPhotoThumb = thumb;
      updatePreview();
    });
  }

  function resetForm() {
    fillForm({
      certNumber: '',
      issuePlace: '',
      expiryDate: '',
      fullName: '',
      idNumber: '',
      gender: 'ذكر',
      nationality: '',
      profession: '',
      qrUrl: '',
      qrImageDataUrl: '',
      shortCode: '',
      photoDataUrl: ''
    });
    photoInput.value = '';
    qrImageInput.value = '';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderTable() {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = records.filter((rec) => {
      if (!query) return true;
      return (
        rec.fullName.toLowerCase().includes(query) ||
        rec.idNumber.toLowerCase().includes(query) ||
        rec.certNumber.toLowerCase().includes(query) ||
        rec.issuePlace.toLowerCase().includes(query) ||
        rec.profession.toLowerCase().includes(query)
      );
    });

    recordsBody.innerHTML = '';
    emptyState.hidden = filtered.length > 0;

    filtered.forEach((rec) => {
      const tr = document.createElement('tr');
      const thumbHtml = rec.photoDataUrl
        ? `<img class="table-thumb" src="${rec.photoDataUrl}" alt="" />`
        : `<div class="table-thumb"></div>`;

      tr.innerHTML = `
        <td>${thumbHtml}</td>
        <td><strong>${escapeHtml(rec.certNumber)}</strong></td>
        <td>${escapeHtml(rec.fullName)}</td>
        <td>${escapeHtml(rec.idNumber)}</td>
        <td>${escapeHtml(rec.issuePlace)}</td>
        <td>${escapeHtml(rec.profession)}</td>
        <td>${escapeHtml(rec.expiryDate)}</td>
        <td>
          <div class="table-actions">
            <button type="button" class="btn btn-outline btn-sm" data-action="preview" data-id="${rec.id}">${I18N[currentLang].btnPreview}</button>
            <button type="button" class="btn btn-ghost btn-sm" data-action="edit" data-id="${rec.id}">${I18N[currentLang].btnEdit}</button>
            <button type="button" class="btn btn-danger-ghost btn-sm" data-action="delete" data-id="${rec.id}">${I18N[currentLang].btnDelete}</button>
          </div>
        </td>
      `;
      recordsBody.appendChild(tr);
    });
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    // Update gender dropdown labels while keeping canonical values
    const genderOpts = fields.gender.options;
    if (genderOpts.length >= 2) {
      genderOpts[0].textContent = lang === 'en' ? 'Male' : 'ذكر';
      genderOpts[1].textContent = lang === 'en' ? 'Female' : 'أنثى';
    }

    // Update placeholders for current language
    fields.issuePlace.placeholder = lang === 'en' ? 'Riyadh Municipality' : 'أمانة مدينة الرياض';
    fields.fullName.placeholder = lang === 'en' ? 'Hameed Ahmed Al-Ammari' : 'حميد احمد العماري';
    fields.nationality.placeholder = lang === 'en' ? 'Yemen' : 'اليمن';
    fields.profession.placeholder = lang === 'en' ? 'Packing Worker' : 'عامل تعبئة وتغليف';

    langToggle.textContent = dict.langBtn;
    searchInput.placeholder = dict.searchPlaceholder;
    formHeading.textContent = editingIdInput.value ? dict.editTitle : dict.createTitle;
    saveBtn.textContent = editingIdInput.value ? dict.updateCard : dict.saveCard;

    // Sync certificate card language with the selected language
    applyCardLanguage(lang);
    renderTable();
  }

  // Event Listeners
  cardLangButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyCardLanguage(btn.dataset.cardLang));
  });

  Object.values(fields).forEach((input) => {
    input.addEventListener('input', updatePreview);
    input.addEventListener('change', updatePreview);
  });

  // Interactive Photo Cropper State
  const CROP_W = 216;
  const CROP_H = 276;
  let cropState = {
    natW: 0,
    natH: 0,
    baseScale: 1,
    zoom: 1,
    x: 0,
    y: 0,
    dragging: false,
    startX: 0,
    startY: 0,
    startOffX: 0,
    startOffY: 0
  };

  function clampCropOffsets() {
    const scale = cropState.baseScale * cropState.zoom;
    const imgW = cropState.natW * scale;
    const imgH = cropState.natH * scale;
    const minX = Math.min(0, CROP_W - imgW);
    const minY = Math.min(0, CROP_H - imgH);
    cropState.x = Math.max(minX, Math.min(0, cropState.x));
    cropState.y = Math.max(minY, Math.min(0, cropState.y));
  }

  function renderCropTransform() {
    const scale = cropState.baseScale * cropState.zoom;
    cropSourceImg.style.transform = `translate(${cropState.x}px, ${cropState.y}px) scale(${scale})`;
  }

  function resetCropPosition() {
    cropState.zoom = 1;
    cropZoom.value = '1';
    const scale = cropState.baseScale;
    cropState.x = (CROP_W - cropState.natW * scale) / 2;
    cropState.y = (CROP_H - cropState.natH * scale) / 2;
    clampCropOffsets();
    renderCropTransform();
  }

  function openCropModal(src) {
    cropSourceImg.onload = () => {
      cropState.natW = cropSourceImg.naturalWidth || 1;
      cropState.natH = cropSourceImg.naturalHeight || 1;
      cropState.baseScale = Math.max(CROP_W / cropState.natW, CROP_H / cropState.natH);
      resetCropPosition();
      cropModal.hidden = false;
    };
    cropSourceImg.src = src;
  }

  function closeCropModal() {
    cropModal.hidden = true;
    photoInput.value = '';
  }

  cropViewport.addEventListener('pointerdown', (e) => {
    cropState.dragging = true;
    cropState.startX = e.clientX;
    cropState.startY = e.clientY;
    cropState.startOffX = cropState.x;
    cropState.startOffY = cropState.y;
    cropViewport.setPointerCapture(e.pointerId);
  });

  cropViewport.addEventListener('pointermove', (e) => {
    if (!cropState.dragging) return;
    cropState.x = cropState.startOffX + (e.clientX - cropState.startX);
    cropState.y = cropState.startOffY + (e.clientY - cropState.startY);
    clampCropOffsets();
    renderCropTransform();
  });

  cropViewport.addEventListener('pointerup', () => {
    cropState.dragging = false;
  });

  cropViewport.addEventListener('pointercancel', () => {
    cropState.dragging = false;
  });

  cropZoom.addEventListener('input', () => {
    const prevScale = cropState.baseScale * cropState.zoom;
    const nextZoom = parseFloat(cropZoom.value) || 1;
    const nextScale = cropState.baseScale * nextZoom;

    // Zoom around the center of the viewport
    const cx = CROP_W / 2;
    const cy = CROP_H / 2;
    cropState.x = cx - ((cx - cropState.x) / prevScale) * nextScale;
    cropState.y = cy - ((cy - cropState.y) / prevScale) * nextScale;
    cropState.zoom = nextZoom;

    clampCropOffsets();
    renderCropTransform();
  });

  cropResetBtn.addEventListener('click', resetCropPosition);
  cropCloseBtn.addEventListener('click', closeCropModal);
  cropCancelBtn.addEventListener('click', closeCropModal);

  cropApplyBtn.addEventListener('click', () => {
    const outW = 288;
    const outH = 368;
    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');

    const scale = cropState.baseScale * cropState.zoom;
    const sx = -cropState.x / scale;
    const sy = -cropState.y / scale;
    const sW = CROP_W / scale;
    const sH = CROP_H / scale;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, outW, outH);
    ctx.drawImage(cropSourceImg, sx, sy, sW, sH, 0, 0, outW, outH);

    currentPhotoDataUrl = canvas.toDataURL('image/jpeg', 0.92);
    compressPhotoForQr(currentPhotoDataUrl).then((thumb) => {
      currentQrPhotoThumb = thumb;
      updatePreview();
    });
    closeCropModal();
  });

  qrUrlInput.addEventListener('input', updatePreview);

  qrImageInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      currentQrImageDataUrl = String(reader.result || '');
      updatePreview();
    };
    reader.readAsDataURL(file);
  });

  clearQrImageBtn.addEventListener('click', () => {
    currentQrImageDataUrl = '';
    qrImageInput.value = '';
    updatePreview();
  });

  photoInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      originalPhotoDataUrl = String(reader.result || '');
      openCropModal(originalPhotoDataUrl);
    };
    reader.readAsDataURL(file);
  });

  recropPhotoBtn.addEventListener('click', () => {
    const src = originalPhotoDataUrl || currentPhotoDataUrl;
    if (src) openCropModal(src);
  });

  clearPhotoBtn.addEventListener('click', () => {
    currentPhotoDataUrl = '';
    originalPhotoDataUrl = '';
    currentQrPhotoThumb = '';
    photoInput.value = '';
    updatePreview();
  });

  showFrontBtn.addEventListener('click', () => {
    showFrontBtn.classList.add('active');
    showBackBtn.classList.remove('active');
    cardFront.hidden = false;
    cardBack.hidden = true;
  });

  showBackBtn.addEventListener('click', () => {
    showBackBtn.classList.add('active');
    showFrontBtn.classList.remove('active');
    cardFront.hidden = true;
    cardBack.hidden = false;
  });

  function generateUuid() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (ch) => {
      const r = (Math.random() * 16) | 0;
      const v = ch === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  printCardBtn.addEventListener('click', async () => {
    printCardBtn.disabled = true;
    try {
      await ensureTranslationsForPreview();
    } finally {
      printCardBtn.disabled = false;
    }
    printContainer.innerHTML = '';
    const frontClone = cardFront.cloneNode(true);
    const backClone = cardBack.cloneNode(true);
    frontClone.hidden = false;
    backClone.hidden = false;
    printContainer.appendChild(frontClone);
    printContainer.appendChild(backClone);
    const prevTitle = document.title;
    document.title = generateUuid();
    window.addEventListener('afterprint', () => {
      document.title = prevTitle;
    }, { once: true });
    window.print();
  });

  resetFormBtn.addEventListener('click', resetForm);

  addNewBtn.addEventListener('click', () => {
    resetForm();
    fields.certNumber.focus();
    document.getElementById('formPanel').scrollIntoView({ behavior: 'smooth' });
  });

  langToggle.addEventListener('click', () => {
    applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
  });

  siteBaseUrlInput.addEventListener('input', () => {
    try {
      localStorage.setItem(SITE_BASE_KEY, siteBaseUrlInput.value.trim());
    } catch {
      // Ignore storage errors
    }
    updatePreview();
  });

  searchInput.addEventListener('input', renderTable);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    saveBtn.disabled = true;
    try {
      await ensureTranslationsForPreview();

      const editingId = editingIdInput.value;
      const existing = editingId ? records.find((r) => r.id === editingId) : null;
      const shortCode = (currentShortCode || existing?.shortCode || generateShortCode(10)).toUpperCase();
      currentShortCode = shortCode;

      const cardId = editingId || 'card-' + Date.now();
      editingIdInput.value = cardId;

      const payload = {
        certNumber: fields.certNumber.value.trim(),
        issuePlace: fields.issuePlace.value.trim(),
        expiryDate: fields.expiryDate.value.trim(),
        fullName: fields.fullName.value.trim(),
        idNumber: fields.idNumber.value.trim(),
        gender: fields.gender.value,
        nationality: fields.nationality.value.trim(),
        profession: fields.profession.value.trim(),
        qrUrl: qrUrlInput.value.trim(),
        qrImageDataUrl: currentQrImageDataUrl,
        photoDataUrl: currentPhotoDataUrl,
        shortCode
      };

      if (editingId) {
        records = records.map((r) => (r.id === editingId ? { ...r, ...payload } : r));
      } else {
        records.unshift({
          id: cardId,
          ...payload,
          createdAt: new Date().toISOString()
        });
      }

      persistRecords();
      renderTable();

      // Upload full card (including full-res photo) to Netlify Blobs under the 10-char short code
      const snap = getActiveCardSnapshot();
      snap.id = cardId;
      snap.code = shortCode;
      snap.ph = currentPhotoDataUrl || '';
      const savedCode = await saveCardToCloud(snap);
      if (savedCode) {
        currentShortCode = savedCode;
        records = records.map((r) => (r.id === cardId ? { ...r, shortCode: savedCode } : r));
        persistRecords();
      }

      updatePreview();
    } finally {
      saveBtn.disabled = false;
    }
  });

  recordsBody.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;
    const record = records.find((r) => r.id === id);
    if (!record) return;

    if (action === 'preview') {
      fillForm(record, record.id);
      cardFront.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (action === 'edit') {
      fillForm(record, record.id);
      fields.certNumber.focus();
      document.getElementById('formPanel').scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'delete') {
      if (confirm(I18N[currentLang].confirmDelete)) {
        records = records.filter((r) => r.id !== id);
        persistRecords();
        renderTable();
        if (editingIdInput.value === id) resetForm();
      }
    }
  });

  openScannedViewBtn.addEventListener('click', () => {
    const customUrl = qrUrlInput.value.trim();
    const targetUrl = customUrl || buildShareUrlForCard();
    window.open(targetUrl, '_blank', 'noopener');
  });

  function renderViewerMode(rec) {
    viewerRecord = rec;
    document.body.classList.add('viewer-mode');
    viewerShell.hidden = false;

    // Always render scanned QR card in Arabic (only RIYADH REGION MUNICIPALITY stays in English)
    applyCardLanguage('ar');

    const fastAr = (text) => {
      const clean = (text || '').trim();
      if (!clean || !hasLatin(clean)) return clean;
      const lower = clean.toLowerCase();
      return EN_TO_AR_DICT[lower] || translationCache.get(lower) || clean;
    };

    // Populate cardFront/cardBack from the scanned record
    previews.certNumber.textContent = rec.c || '';
    previews.issuePlace.textContent = fastAr(rec.i || '');
    previews.expiryDate.textContent = formatDateDDMMYYYY(rec.e || '');
    previews.fullName.textContent = fastAr(rec.n || '');
    previews.idNumber.textContent = rec.d || '';
    previews.gender.textContent = formatGenderForCard(rec.g || 'ذكر');
    previews.nationality.textContent = fastAr(rec.t || '');
    previews.profession.textContent = fastAr(rec.p || '');

    // Upgrade to full-res local photo if matching record exists in this browser
    const localMatch = rec.id ? records.find((r) => r.id === rec.id) : null;
    let rawThumb = '';
    if (rec.ph) {
      if (rec.ph.startsWith('data:')) {
        rawThumb = rec.ph;
      } else if (rec.ph.startsWith('w:')) {
        rawThumb = `data:image/webp;base64,${rec.ph.slice(2)}`;
      } else if (rec.ph.startsWith('j:')) {
        rawThumb = `data:image/jpeg;base64,${rec.ph.slice(2)}`;
      } else {
        rawThumb = `data:image/jpeg;base64,${rec.ph}`;
      }
    }
    const photoSrc = localMatch?.photoDataUrl || rawThumb;
    if (photoSrc) {
      previewPhotoImg.src = photoSrc;
      previewPhotoImg.hidden = false;
      photoPlaceholder.hidden = true;
    } else {
      previewPhotoImg.hidden = true;
      photoPlaceholder.hidden = false;
    }

    // Render this holder's own QR code on their card
    const shareUrl = window.location.href;
    renderQrSvg(shareUrl);

    const mountViewerCards = () => {
      viewerCards.innerHTML = '';
      const frontClone = cardFront.cloneNode(true);
      const backClone = cardBack.cloneNode(true);
      frontClone.hidden = false;
      backClone.hidden = false;
      viewerCards.appendChild(frontClone);
      viewerCards.appendChild(backClone);
    };
    mountViewerCards();

    // Translate any remaining English fields to Arabic asynchronously and refresh viewer
    const asyncPairs = [
      ['issuePlace', rec.i || ''],
      ['fullName', rec.n || ''],
      ['nationality', rec.t || ''],
      ['profession', rec.p || '']
    ];
    Promise.all(
      asyncPairs.map(async ([key, raw]) => {
        if (!hasLatin(raw)) return false;
        const translated = await translateEnToAr(raw);
        if (viewerRecord === rec && translated && previews[key].textContent !== translated) {
          previews[key].textContent = translated;
          return true;
        }
        return false;
      })
    ).then((results) => {
      if (viewerRecord === rec && results.some(Boolean)) {
        mountViewerCards();
      }
    });
  }

  function extractQueryShortCode() {
    const search = (window.location.search || '').replace(/^\?/, '').trim();
    if (!search) return '';
    if (isCloudCodeValid(search)) return search.toUpperCase();
    const params = new URLSearchParams(window.location.search);
    const paramCode = (params.get('code') || '').trim();
    if (isCloudCodeValid(paramCode)) return paramCode.toUpperCase();
    return '';
  }

  function checkAndRenderViewerMode() {
    const queryCode = extractQueryShortCode();
    if (queryCode) {
      document.body.classList.add('viewer-mode');
      viewerShell.hidden = false;
      viewerCards.innerHTML = '<div style="padding:24px;text-align:center;color:#00703C;font-weight:700;">جاري تحميل الشهادة...</div>';

      const apiUrl = `${getCardApiUrl()}?code=${encodeURIComponent(queryCode)}`;
      fetch(apiUrl, { cache: 'no-store' })
        .then((res) => (res.ok ? res.json() : Promise.reject(new Error('not-found'))))
        .then((rec) => renderViewerMode(rec))
        .catch(() => {
          // Fallback to localStorage record if viewing from same browser before deploy
          const localRec = records.find((r) => (r.shortCode || '').toUpperCase() === queryCode);
          if (localRec) {
            renderViewerMode({
              id: localRec.id,
              c: localRec.certNumber,
              i: localRec.issuePlace,
              e: localRec.expiryDate,
              n: localRec.fullName,
              d: localRec.idNumber,
              g: localRec.gender,
              t: localRec.nationality,
              p: localRec.profession,
              ph: localRec.photoDataUrl || ''
            });
          } else {
            viewerCards.innerHTML = '<div style="padding:24px;text-align:center;color:#C62828;font-weight:700;">لم يتم العثور على الشهادة</div>';
          }
        });
      return true;
    }

    const hash = window.location.hash || '';
    const isShort = hash.startsWith('#c=');
    const isLegacy = hash.startsWith('#card=');
    if (!isShort && !isLegacy) {
      document.body.classList.remove('viewer-mode');
      viewerShell.hidden = true;
      viewerRecord = null;
      return false;
    }
    try {
      const encoded = hash.slice(isShort ? 3 : 6);
      const raw = base64UrlToUtf8(encoded);
      let rec;
      if (isShort) {
        const parts = raw.split('\x1f');
        rec = {
          id: parts[0] || '',
          c: parts[1] || '',
          i: parts[2] || '',
          e: parts[3] || '',
          n: parts[4] || '',
          d: parts[5] || '',
          g: parts[6] || '',
          t: parts[7] || '',
          p: parts[8] || '',
          ph: parts[9] || ''
        };
      } else {
        rec = JSON.parse(raw);
      }
      renderViewerMode(rec);
      return true;
    } catch {
      return false;
    }
  }

  window.addEventListener('hashchange', () => {
    if (!checkAndRenderViewerMode()) {
      updatePreview();
    }
  });

  // Initialize
  if (!checkAndRenderViewerMode()) {
    updatePreview();
  }
  renderTable();
})();
