import { useTranslation } from 'react-i18next';
import { usePageTitle } from '../hooks/usePageTitle';

const GenericPage = ({ titleKey, contentKey, content }) => {
  const { t } = useTranslation();
  const resolvedTitle = t(titleKey) || titleKey;

  usePageTitle(resolvedTitle);

  return (
    <div style={{ padding: '150px 5%', minHeight: '80vh', textAlign: 'center' }}>
      <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', marginBottom: '2rem' }}>
        {resolvedTitle}
      </h1>
      <p style={{ color: 'var(--text-secondary)', maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem', lineHeight: '1.8' }}>
        {contentKey ? t(contentKey) : (content || 'Información disponible próximamente.')}
      </p>
    </div>
  );
};

export default GenericPage;
