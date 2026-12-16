// نصوص العرض فقط. القيم المحفوظة في Firestore بتضل زي ما هي بالإنجليزي.
export const EVENT_TYPES = {
  Wedding: 'عرس',
  Birthday: 'عيد ميلاد',
  Corporate: 'مناسبة شركة',
  Anniversary: 'ذكرى سنوية',
  Graduation: 'تخرّج',
  Other: 'غير ذلك',
}

const CATEGORIES = { music: 'موسيقى', dj: 'DJ', decoration: 'ديكور', photography: 'تصوير', venue: 'قاعة' }

const CITIES = {
  nazareth: 'الناصرة', haifa: 'حيفا', tayibe: 'الطيبة', 'umm al-fahm': 'أم الفحم', sakhnin: 'سخنين',
  'shefa-amr': 'شفاعمرو', 'tel-aviv': 'تل أبيب', nahariya: 'نهاريا',
}

const FEATURES = {
  Stage: 'كوشة', Flowers: 'ورد', Tables: 'طاولات', 'Floral Design': 'تنسيق ورد', Entrance: 'مدخل',
  Centerpieces: 'قطع وسط الطاولة', 'Premium Flowers': 'ورد فاخر', Lighting: 'إضاءة', 'Floral Concepts': 'أفكار ورد',
  Sound: 'صوت', 'LED Lights': 'إضاءة LED', 'Party Effects': 'مؤثرات', 'Premium Sound': 'صوت فاخر',
  'Smoke Machine': 'ماكينة دخان', 'Sound System': 'نظام صوت', 'Zaffa Music': 'موسيقى زفة', MC: 'عريف حفل',
  'LED Screens': 'شاشات LED', 'Professional Sound System': 'نظام صوت احترافي', 'Lighting Setup Included': 'إضاءة مشمولة',
  'MC Services': 'عريف حفل', 'Custom Playlist': 'قائمة أغاني حسب الطلب', 'Wireless Microphones': 'ميكروفونات لاسلكية',
  'Full Day': 'يوم كامل', Drone: 'درون', Album: 'ألبوم', 'Highlight Video': 'فيديو ملخّص',
  'Cinematic Video': 'فيديو سينمائي', Video: 'فيديو', Wedding: 'أعراس', Pop: 'بوب', Party: 'حفلات', Band: 'فرقة', Live: 'عزف حي', Catering: 'ضيافة', Parking: 'موقف سيارات',
}

const key = (v) => String(v ?? '').trim()

export const eventLabel = (v) => EVENT_TYPES[key(v)] || key(v) || 'حجز'
export const categoryLabel = (v) => CATEGORIES[key(v).toLowerCase()] || key(v)
export const cityLabel = (v) => CITIES[key(v).toLowerCase()] || key(v)
export const featureLabel = (v) => FEATURES[key(v)] || key(v)

export const money = (n) => `₪${Number(n || 0).toLocaleString('en-US')}`

const LOCALE = 'ar-u-nu-latn'
export const toDate = (v) => {
  if (!v) return null
  if (typeof v.toDate === 'function') return v.toDate()
  if (typeof v.seconds === 'number') return new Date(v.seconds * 1000)
  const d = new Date(v)
  return Number.isNaN(d.getTime()) ? null : d
}
export const dateLabel = (v) => toDate(v)?.toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' }) || ''

const AUTH_ERRORS = {
  'auth/invalid-credential': 'الإيميل أو كلمة السر غلط.',
  'auth/wrong-password': 'الإيميل أو كلمة السر غلط.',
  'auth/user-not-found': 'الإيميل أو كلمة السر غلط.',
  'auth/invalid-email': 'الإيميل مش مكتوب صح.',
  'auth/missing-password': 'اكتب كلمة السر.',
  'auth/email-already-in-use': 'هالإيميل إلو حساب. سجّل دخول.',
  'auth/weak-password': 'كلمة السر لازم تكون 6 أحرف على الأقل.',
  'auth/too-many-requests': 'محاولات كثيرة. استنى شوي وجرّب كمان مرة.',
  'auth/network-request-failed': 'ما في اتصال بالإنترنت. جرّب كمان مرة.',
}
export const authError = (err) => AUTH_ERRORS[err?.code] || 'ما زبط الدخول. جرّب كمان مرة.'

export const providerImage = (p) => p.image || p.photoURL || p.profileImage || p.cover || p.imageUrl || ''
export const providerName = (p) => p.name || p.title || categoryLabel(p.category) || 'خدمة'
