import { useTranslation } from 'react-i18next';
import './LangToggle.css';

const NEXT_LANG: Record<string, 'en' | 'zh' | 'ja'> = {
  en: 'zh',
  zh: 'ja',
  ja: 'en',
};

const LABEL: Record<string, string> = {
  en: 'EN',
  zh: '中',
  ja: '日',
};

export default function LangToggle() {
  const { i18n } = useTranslation();

  const cycle = () => {
    const next = NEXT_LANG[i18n.language] || 'en';
    i18n.changeLanguage(next);
    window.api.updateSettings({ language: next });
  };

  return (
    <button className="lang-toggle" onClick={cycle}>
      <span className="lang-toggle-icon">&#127760;</span>
      {LABEL[i18n.language] || 'EN'}
    </button>
  );
}
