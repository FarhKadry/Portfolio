const srcOf = (raw) => {
  const s = String(raw || '').trim();
  const m = s.match(/<iframe[^>]*\ssrc=["']([^"']+)["']/i);
  return (m ? m[1] : s).replace(/&amp;/g, '&');
};

// Turns a YouTube / Google Drive / Vimeo / Figma link (or the whole <iframe> code) into its player URL.
// autoplay = muted, looping playback (YouTube and Vimeo; Drive's player always shows its play button).
export function embedSrc(raw, autoplay = false) {
  const u = srcOf(raw);
  if (!/^https:\/\//i.test(u)) return null;

  const yt = u.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) {
    const p = new URLSearchParams({ rel: '0', playsinline: '1' });
    if (autoplay) {
      p.set('autoplay', '1');
      p.set('mute', '1');
      p.set('loop', '1');
      p.set('playlist', yt[1]);
    }
    return `https://www.youtube-nocookie.com/embed/${yt[1]}?${p}`;
  }

  const drive = u.match(/drive\.google\.com\/(?:file\/d\/|(?:open|uc)\?(?:.*&)?id=)([\w-]{20,})/);
  if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`;

  const vimeo = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}${autoplay ? '?autoplay=1&muted=1&loop=1' : ''}`;

  const figma = u.match(/^https:\/\/(?:www\.|embed\.)?figma\.com\/(design|board|proto|file|slides|deck)\/(.+)$/);
  if (figma) {
    const url = `https://embed.figma.com/${figma[1] === 'file' ? 'design' : figma[1]}/${figma[2]}`;
    return url.includes('embed-host=') ? url : `${url}${url.includes('?') ? '&' : '?'}embed-host=share`;
  }

  return u;
}
