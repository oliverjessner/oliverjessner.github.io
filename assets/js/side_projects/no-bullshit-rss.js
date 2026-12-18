(function () {
    const pageRoot = document.querySelector('.nobullshitrss');

    if (!pageRoot) {
        return;
    }

    const initFeedToggle = () => {
        const screenshot = pageRoot.querySelector('[data-feed-screenshot]');
        const toggleButtons = pageRoot.querySelectorAll('[data-feed-view]');

        if (!screenshot || !toggleButtons.length) {
            return;
        }

        const cards = { src: screenshot.src, srcset: screenshot.srcset, alt: screenshot.alt };
        toggleButtons.forEach((button) => {
            button.addEventListener('click', () => {
                const isCompact = button.dataset.feedView === 'compact';

                toggleButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
                screenshot.src = isCompact ? screenshot.dataset.compactSrc : cards.src;
                screenshot.srcset = isCompact ? screenshot.dataset.compactSrcset : cards.srcset;
                screenshot.alt = isCompact ? screenshot.dataset.compactAlt : cards.alt;
            });
        });
    };

    initFeedToggle();
})();
