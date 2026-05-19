import { useTranslation } from 'react-i18next';
import './LangToggle.css';

const NEXT_LANG: Record<string, 'en' | 'zh' | 'ja'> = {
  en: 'zh',
  zh: 'ja',
  ja: 'en',
};

export default function LangToggle() {
  const { i18n, t } = useTranslation();

  const cycle = () => {
    const next = NEXT_LANG[i18n.language] || 'en';
    i18n.changeLanguage(next);
    window.api.updateSettings({ language: next });
  };

  return (
    <button className="lang-toggle" onClick={cycle} title={t('settings.language')}>
      {t(`lang.${i18n.language}`)}
    </button>
  );
}
