for (const deck of document.querySelectorAll('[data-tape]')) {
    const stories = [...deck.querySelectorAll('[data-story]')];
    if (stories.length < 2) continue;
    const link = deck.querySelector('.tape-open');
    const lights = deck.querySelectorAll('.tape-progress i');
    const hubs = deck.querySelectorAll('.tape-hub');
    const keys = deck.querySelectorAll('button[data-step]');
    const position = deck.querySelector('[data-position]');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let index = 0;
    let start;

    function wind(step) {
        stories[index].setAttribute('aria-hidden', 'true');
        lights[index].classList.remove('lit');
        index = (index + step + stories.length) % stories.length;
        const story = stories[index];
        story.removeAttribute('aria-hidden');
        position.textContent = String(index + 1).padStart(2, '0');
        lights[index].classList.add('lit');
        link.href = story.dataset.story;
        const title = story.querySelector('.tape-headline').textContent;
        link.setAttribute('aria-label', 'Lesen – ' + title + ' (neuer Tab)');

        if (reduced.matches || !story.animate) return;
        const ease = 'cubic-bezier(.22,.7,.25,1)';
        for (const hub of hubs) {
            hub.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(' + step * 720 + 'deg)' }],
                { duration: 720, easing: ease });
        }
        story.animate([{ transform: 'translateX(' + step * 14 + 'px)', opacity: .35 }, { transform: 'none', opacity: 1 }],
            { duration: 240, easing: ease });
    }

    for (const button of keys) {
        button.disabled = false;
        button.addEventListener('click', () => wind(Number(button.dataset.step)));
    }
    deck.addEventListener('keydown', event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        wind(event.key === 'ArrowRight' ? 1 : -1);
    });
    deck.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0 || event.target.closest('.tape-controls')) return;
        start = { id: event.pointerId, x: event.clientX, y: event.clientY };
        deck.setPointerCapture(event.pointerId);
    });
    deck.addEventListener('pointercancel', () => { start = null; });
    deck.addEventListener('pointerup', event => {
        if (!start || start.id !== event.pointerId) return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        start = null;
        if (Math.abs(dx) >= 38 && Math.abs(dx) > Math.abs(dy) * 1.4) wind(dx < 0 ? 1 : -1);
    });
}
