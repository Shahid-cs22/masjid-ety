import { useEffect, useState } from 'react';
import { fetchSiteContent } from '../lib/api';

export default function useSiteContent() {
  const [siteContent, setSiteContent] = useState({});

  useEffect(() => {
    let active = true;
    const load = () => {
      fetchSiteContent()
        .then((data) => {
          if (active && data) setSiteContent(data);
        })
        .catch(() => {});
    };
    load();
    window.addEventListener('site-content-updated', load);
    return () => {
      active = false;
      window.removeEventListener('site-content-updated', load);
    };
  }, []);

  return siteContent;
}
