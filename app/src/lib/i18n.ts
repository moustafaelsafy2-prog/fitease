import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  ar: { translation: {
    app: { title: 'FitEase 360', desc: 'منصة ذكية لتوليد وصفات غذائية' },
    nav: { home: 'الرئيسية', fav: 'المفضلة', pricing: 'الأسعار', logout: 'تسجيل الخروج' },
    login: { title: 'تسجيل الدخول', email: 'البريد الإلكتروني', pass: 'كلمة المرور', withEmail: 'دخول بالبريد', withGoogle: 'دخول عبر Google', forgot: 'نسيت كلمة المرور؟' },
    dash: { title: 'لوحة التحكم', gen: 'توليد وصفات', generating: 'يتم التوليد...', summary: 'ملخص الماكروز اليومي', calories: 'السعرات', export: 'تصدير PDF' },
    pricing: { free: 'مجاني', pro: 'Pro', trial: 'ابدأ التجربة 7 أيام' }
  }},
  en: { translation: {
    app: { title: 'FitEase 360', desc: 'Smart meal generation platform' },
    nav: { home: 'Home', fav: 'Favorites', pricing: 'Pricing', logout: 'Logout' },
    login: { title: 'Sign in', email: 'Email', pass: 'Password', withEmail: 'Sign in with Email', withGoogle: 'Sign in with Google', forgot: 'Forgot password?' },
    dash: { title: 'Dashboard', gen: 'Generate Recipes', generating: 'Generating...', summary: 'Daily macros summary', calories: 'Calories', export: 'Export PDF' },
    pricing: { free: 'Free', pro: 'Pro', trial: 'Start 7‑day trial' }
  }}
}

i18n.use(initReactI18next).init({ resources, lng: 'ar', fallbackLng: 'en', interpolation: { escapeValue: false } })
export default i18n
