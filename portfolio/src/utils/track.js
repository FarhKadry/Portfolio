import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getCountryForTimezone } from 'countries-and-timezones';
import { supabase } from './supabase';

/* TRACKS THE LIVE SITE ONLY, SO LOCALHOST NEVER WRITES TO THE STATS */
const isLive = window.location.hostname.endsWith('farhkadry.com');

/* COUNTRY FROM THE BROWSER TIMEZONE: NO IP LOOKUP, NO COOKIES */
const visitorCountry = () => {
  try {
    return getCountryForTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone)?.id ?? null;
  } catch {
    return null;
  }
};

const firstTimeThisSession = (key) => {
  try {
    if (sessionStorage.getItem(key)) return false;
    sessionStorage.setItem(key, '1');
  } catch {}
  return true;
};

export const trackVisit = (path) => {
  if (!isLive || !firstTimeThisSession(`visit:${path}`)) return;
  supabase
    .from('visits')
    .insert({ path, country: visitorCountry() })
    .then(({ error }) => error && console.error(error));
};

export const trackClick = (projectID) => {
  if (!isLive || !firstTimeThisSession(`click:${projectID}`)) return;
  supabase.rpc('bump_clicks', { pid: projectID }).then(({ error }) => error && console.error(error));
};

export const Tracker = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    trackVisit(pathname);
  }, [pathname]);
  return null;
};
