import { useTranslation } from 'react-i18next'

export function useLanguage() {
  const { i18n } = useTranslation()

  const changeLanguage = (lang: 'ru' | 'kg' | 'uz') => {
    i18n.changeLanguage(lang)
    localStorage.setItem('flashcard-lang', lang)
  }

  const currentLang = i18n.language as 'ru' | 'kg' | 'uz'

  return { currentLang, changeLanguage }
}