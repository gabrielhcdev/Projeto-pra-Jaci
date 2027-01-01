(() => {
  const audio = document.getElementById('site-music');
  const button = document.getElementById('music-toggle');
  const status = document.getElementById('music-status');
  if (!audio || !button) return;
  const ACTIVE = 'projetoY_music_active_v1';
  const TIME = 'projetoY_music_time_v1';
  let activated = sessionStorage.getItem(ACTIVE) === 'yes';
  const setUI = (playing) => {
    button.textContent = playing ? 'Pausar música ♪' : 'Ativar o clima ♫';
    if (status) status.textContent = playing ? 'A trilha sonora está tocando.' : 'A música está pausada.';
  };
  const restore = () => {
    const saved = Number(sessionStorage.getItem(TIME) || 0);
    if (Number.isFinite(saved) && saved > 0) {
      const seek = () => { try { audio.currentTime = saved; } catch (_) {} };
      if (audio.readyState >= 1) seek(); else audio.addEventListener('loadedmetadata', seek, { once: true });
    }
  };
  restore();
  const start = async () => {
    try {
      await audio.play();
      activated = true;
      sessionStorage.setItem(ACTIVE, 'yes');
      setUI(true);
    } catch (_) {
      activated = true;
      sessionStorage.setItem(ACTIVE, 'yes');
      setUI(false);
      if (status) status.textContent = 'Toque em “Ativar o clima” para iniciar a música.';
    }
  };
  button.addEventListener('click', () => {
    if (audio.paused) start();
    else { audio.pause(); sessionStorage.setItem(TIME, String(audio.currentTime)); setUI(false); }
  });
  audio.addEventListener('timeupdate', () => {
    if (!audio.paused && Number.isFinite(audio.currentTime)) sessionStorage.setItem(TIME, String(audio.currentTime));
  });
  audio.addEventListener('play', () => setUI(true));
  audio.addEventListener('pause', () => setUI(false));
  // On the next page, attempt to resume at the saved position. Some browsers
  // may require one more tap after navigation because autoplay is restricted.
  if (activated) start();
  else setUI(false);
})();
