(() => {
  'use strict';
  const video = document.getElementById('heatwave');
  const source = video.querySelector('source');
  const lightSrc = source.getAttribute('src');
  const lightPoster = video.getAttribute('poster');
  const button = document.getElementById('hw-theme');
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let restore = null;

  function play() {
    video.play().catch(() => {}); // Native controls are available if autoplay is blocked.
  }

  function pause() {
    if (restore) restore.playing = false;
    video.pause();
  }

  video.addEventListener('loadedmetadata', () => {
    if (!restore || video.currentSrc !== source.src) return;
    const { time, rate, playing } = restore;
    restore = null;
    if (time > 0) video.currentTime = Math.min(time, video.duration);
    video.playbackRate = rate;
    if (playing && !document.hidden) play();
  });

  function applyTheme(initial = false) {
    const dark = root.classList.contains('hw-dark');
    button.textContent = dark ? 'Light mode' : 'Dark mode';
    button.setAttribute('aria-pressed', String(dark));
    const src = dark ? video.dataset.darkSrc : lightSrc;
    if (source.getAttribute('src') === src) return;

    // Keep the original timestamp and intent through quick switches while a file loads.
    if (!initial) {
      restore ??= { time: video.currentTime, rate: video.playbackRate, playing: !video.paused };
    }
    video.poster = dark ? video.dataset.darkPoster : lightPoster;
    source.setAttribute('src', src);
    video.load();
  }

  applyTheme(true);
  video.preload = 'metadata';
  button.hidden = false;
  button.addEventListener('click', () => {
    const dark = root.classList.toggle('hw-dark');
    try { localStorage.setItem('hw-theme', dark ? 'dark' : 'light'); } catch {}
    applyTheme();
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (reducedMotion.matches || !entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      if (restore) restore.playing = true;
      else play();
    }, { threshold: 0.2 });
    observer.observe(video);
  }
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) pause(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
})();
