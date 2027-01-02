(() => {
    document.querySelectorAll('[data-image-slider]').forEach((preview) => {
        const slider = preview.querySelector('input[type="range"]');
        const buttons = preview.querySelectorAll('button');
        const { left, right } = preview.dataset;

        const update = () => {
            const split = slider.valueAsNumber;
            preview.style.setProperty('--split', split + '%');
            slider.setAttribute('aria-valuetext', split === 100 ? left : split === 0 ? right
                : `${split}% ${left}, ${100 - split}% ${right}`);
            buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.value === slider.value)));
        };

        slider.addEventListener('input', update);
        buttons.forEach((button) => button.addEventListener('click', () => {
            slider.value = button.value;
            update();
        }));

        // A fully clipped, lazy-loaded screenshot may not load until the divider moves.
        update();
        slider.hidden = false;
        preview.setAttribute('data-ready', '');
    });

    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    }, { rootMargin: '0px 0px -5% 0px' });

    document.querySelectorAll('.app-landing [data-reveal]').forEach((item) => observer.observe(item));
})();
