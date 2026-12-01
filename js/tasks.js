const getYouTubeEmbedUrl = (value) => {
  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (!['https:', 'http:'].includes(url.protocol)
    || !['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be', 'www.youtube-nocookie.com'].includes(url.hostname)) {
    return null;
  }

  let videoId = '';
  if (url.hostname.endsWith('youtu.be')) {
    videoId = url.pathname.slice(1).split('/')[0];
  } else if (url.pathname === '/watch') {
    videoId = url.searchParams.get('v') || '';
  } else if (url.pathname.startsWith('/embed/')) {
    videoId = url.pathname.split('/')[2] || '';
  } else if (url.pathname.startsWith('/shorts/')) {
    videoId = url.pathname.split('/')[2] || '';
  }
  return /^[\w-]{11}$/.test(videoId) ? `https://www.youtube-nocookie.com/embed/${videoId}` : null;
};

document.querySelectorAll('[data-youtube-link]').forEach((link) => {
  const videoFrame = link.parentElement.querySelector('[data-youtube-frame]');
  const videoMessage = link.parentElement.querySelector('[data-youtube-message]');
  const embedUrl = getYouTubeEmbedUrl(link.href);

  if (!embedUrl) {
    videoMessage.textContent = 'Ganti tautan placeholder pada atribut href dengan URL video YouTube yang valid.';
    return;
  }

  const iframe = document.createElement('iframe');
  iframe.src = embedUrl;
  iframe.title = 'Video YouTube untuk tugas';
  iframe.loading = 'lazy';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.allowFullscreen = true;
  videoFrame.append(iframe);
  videoMessage.textContent = 'Video siap diputar di halaman ini.';
});
