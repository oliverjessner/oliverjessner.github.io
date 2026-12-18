(() => {
    document.querySelectorAll('[data-appearance]').forEach((preview) => {
        const slider = preview.querySelector('input[type="range"]');
        const buttons = preview.querySelectorAll('button');

        const update = () => {
            const dark = slider.valueAsNumber;
            preview.style.setProperty('--split', dark + '%');
            slider.setAttribute('aria-valuetext', dark === 100 ? 'Dark Mode' : dark === 0 ? 'Light Mode'
                : `${dark}% Dark Mode, ${100 - dark}% Light Mode`);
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
