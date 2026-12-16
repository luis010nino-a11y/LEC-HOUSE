import { useEffect } from 'react';

export const usePageTitle = (title, { description, noindex = false } = {}) => {
  useEffect(() => {
    document.title = title ? `${title} | LEC HOUSE` : 'LEC HOUSE — Streetwear con Propósito';

    if (description) {
      let descTag = document.querySelector('meta[name="description"]');
      if (descTag) descTag.setAttribute('content', description);
    }

    let robotsTag = document.querySelector('meta[name="robots"]');
    if (noindex) {
      if (!robotsTag) {
        robotsTag = document.createElement('meta');
        robotsTag.setAttribute('name', 'robots');
        document.head.appendChild(robotsTag);
      }
      robotsTag.setAttribute('content', 'noindex, nofollow');
    } else if (robotsTag) {
      robotsTag.remove();
    }

    return () => {
      const tag = document.querySelector('meta[name="robots"]');
      if (noindex && tag) tag.remove();
    };
  }, [title, description, noindex]);
};
