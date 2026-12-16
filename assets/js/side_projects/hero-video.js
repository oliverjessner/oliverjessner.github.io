(() => {
    const video = document.querySelector('video[data-hero-video]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!video || reducedMotion.matches || !('IntersectionObserver' in window)) return;

    let visible = false;
    let coverReady = false;
    let timer;

    function stopAutoplay() {
        visible = false;
        clearTimeout(timer);
        observer.disconnect();
        document.removeEventListener('visibilitychange', scheduleAutoplay);
    }

    function scheduleAutoplay() {
        clearTimeout(timer);
        if (!visible || document.hidden || !video.paused || video.played.length) return;

        video.preload = 'auto';
        if (!coverReady) return;

        timer = setTimeout(() => {
            stopAutoplay();
            if (reducedMotion.matches || !video.muted || video.currentTime > 0) return;
            // Native controls stay available if the browser blocks autoplay.
            video.play().catch(() => {});
        }, 1000);
    }

    const observer = new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio >= 0.4;
        scheduleAutoplay();
    }, { threshold: 0.4 });

    observer.observe(video);
    document.addEventListener('visibilitychange', scheduleAutoplay);
    video.addEventListener('play', stopAutoplay, { once: true });

    // Start the one-second preview only once the poster can be displayed.
    const cover = new Image();
    cover.src = video.poster;
    cover.decode().catch(() => {}).then(() => {
        coverReady = true;
        scheduleAutoplay();
    });
})();
