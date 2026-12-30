(() => {
    const button = document.querySelector('.side-projects-hub .product-lab__mac');
    if (!button) return;

    const frames = Array.from(button.children);
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const holdTime = () => index === 0 ? 3350 : 1850;
    let index = 0;
    let inView = false;
    let animation;
    let timer;
    let deadline;
    let remaining = holdTime();

    function showFrame(next) {
        // The word stays in the grid to reserve its width and text baseline.
        if (index !== 0) frames[index].hidden = true;
        index = next;
        frames[index].hidden = false;
        button.dataset.frame = frames[index].dataset.model || 'word';
    }

    function clearTimer() {
        clearTimeout(timer);
        timer = undefined;
    }

    function syncPlayback() {
        const paused = !inView || document.hidden || document.querySelector('dialog[open]');
        if (animation) {
            if (paused) animation.pause();
            else if (animation.playState === 'paused') animation.play();
            return;
        }

        if (paused || motion.matches) {
            if (timer !== undefined) {
                remaining = Math.max(0, deadline - performance.now());
                clearTimer();
            }
        } else if (timer === undefined) {
            deadline = performance.now() + remaining;
            timer = setTimeout(advance, remaining);
        }
    }

    async function advance() {
        if (animation) return;
        clearTimer();
        const next = (index + 1) % frames.length;
        if (motion.matches || !button.animate) {
            showFrame(next);
        } else {
            try {
                animation = frames[index].animate([
                    { transform: 'rotateY(0deg)' },
                    { transform: 'rotateY(90deg)' },
                ], { duration: 185, easing: 'ease-in' });
                await animation.finished;

                showFrame(next);
                animation = frames[index].animate([
                    { transform: 'rotateY(-90deg)' },
                    { transform: 'rotateY(6deg)', offset: 0.75 },
                    { transform: 'rotateY(0deg)' },
                ], { duration: 330, easing: 'ease-out' });
                await animation.finished;
            } catch (error) {
                // Changing the motion preference cancels either half of the turn.
                if (error.name === 'AbortError') return;
                throw error;
            }
            animation = undefined;
        }
        remaining = holdTime();
        syncPlayback();
    }

    motion.addEventListener('change', () => {
        clearTimer();
        animation?.cancel();
        animation = undefined;
        if (motion.matches) showFrame(0);
        remaining = holdTime();
        syncPlayback();
    });

    new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        syncPlayback();
    }).observe(button);
    document.addEventListener('visibilitychange', syncPlayback);
    // Both the Product Lab dialogs and the site's search dialog use native open.
    new MutationObserver(syncPlayback).observe(document.body, { subtree: true, attributeFilter: ['open'] });

    button.addEventListener('click', advance);
    button.disabled = false;
})();
