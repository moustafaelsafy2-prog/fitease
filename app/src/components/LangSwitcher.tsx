import { useTranslation } from 'react-i18next'

export default function LangSwitcher() {
  const { i18n } = useTranslation()
  const toggle = () => {
    const next = i18n.language === 'ar' ? 'en' : 'ar'
    i18n.changeLanguage(next)
    document.documentElement.lang = next
    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr'
  }
  return (
    <button className="btn btn-outline" onClick={toggle} type="button">
      {i18n.language === 'ar' ? 'EN' : 'AR'}
    </button>
  )
}
