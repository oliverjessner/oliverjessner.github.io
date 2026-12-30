(() => {
    const lab = document.querySelector('.side-projects-hub .product-lab__page');
    if (!lab) return;

    const grid = lab.querySelector('.product-lab__grid');
    const cards = [...grid.querySelectorAll('.product-lab__card')];
    const tiles = [...lab.querySelectorAll('.product-lab__tile')];
    const filters = [...lab.querySelectorAll('button[data-category]')];
    const count = lab.querySelector('.product-lab__count');
    const preview = lab.querySelector('#app-preview');
    const github = lab.querySelector('#github-projects');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let selection;
    let current;

    function filter(value) {
        const category = filters.some(button => button.dataset.category === value) ? value : 'all';
        grid.dataset.category = category;
        for (const button of filters) {
            button.setAttribute('aria-pressed', String(button.dataset.category === category));
        }
        let visible = 0;
        for (const card of cards) {
            card.hidden = category !== 'all' && !card.dataset.categories.split(' ').includes(category);
            if (!card.hidden) visible++;
        }
        count.textContent = visible;
    }

    function chooseCategory(category, anchor) {
        const url = new URL(location.href);
        if (category === 'all') url.searchParams.delete('category');
        else url.searchParams.set('category', category);
        if (anchor) url.hash = anchor;
        if (url.href !== location.href) history.pushState(null, '', url);
        filter(category);
    }

    function readCategory() {
        filter(new URL(location.href).searchParams.get('category'));
    }

    const plainClick = event => event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
    lab.querySelector('a[href="#products"]').addEventListener('click', event => {
        if (!plainClick(event)) return;
        event.preventDefault();
        chooseCategory('all', '#products');
        filters[0].focus({ preventScroll: true });
        grid.closest('section').scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth' });
    });
    for (const button of filters) {
        button.addEventListener('click', () => chooseCategory(button.dataset.category));
    }
    lab.querySelector('.product-lab__filter').hidden = false;
    window.addEventListener('popstate', readCategory);
    readCategory();

    // Only the artwork scales, so moving over a neighbour never changes its hit box.
    function magnify(index) {
        tiles.forEach((tile, position) => {
            if (index === position) tile.setAttribute('data-dock', 'active');
            else if (index >= 0 && Math.abs(index - position) === 1) tile.setAttribute('data-dock', 'near');
            else tile.removeAttribute('data-dock');
        });
    }

    tiles.forEach((tile, index) => {
        tile.addEventListener('pointerenter', event => {
            if (event.pointerType !== 'touch') magnify(index);
        });
        tile.addEventListener('focus', () => {
            if (tile.matches(':focus-visible')) magnify(index);
        });
        tile.addEventListener('blur', () => magnify(-1));
    });
    lab.querySelector('.product-lab__dock').addEventListener('pointerleave', () => {
        magnify(tiles.findIndex(tile => tile.matches(':focus-visible')));
    });

    if (typeof preview.showModal !== 'function') return;

    function open(dialog, trigger) {
        // Follow the launch point while keeping both ends reachable in short viewports.
        const position = () => {
            const rect = trigger.getBoundingClientRect();
            const height = dialog.offsetHeight;
            const top = rect.top + rect.height / 2 - Math.min(210, height * 0.52);
            dialog.style.setProperty('--lab-dialog-top', Math.max(16, Math.min(top, innerHeight - height - 16)) + 'px');
        };
        const observer = new ResizeObserver(position);
        dialog.addEventListener('close', () => {
            observer.disconnect();
            window.removeEventListener('resize', position);
            trigger.focus({ preventScroll: true });
        }, { once: true });
        dialog.showModal();
        position();
        observer.observe(dialog);
        window.addEventListener('resize', position);
    }

    for (const dialog of lab.querySelectorAll('dialog')) {
        dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', event => {
            if (event.target !== dialog) return;
            const rect = dialog.getBoundingClientRect();
            if (event.clientX < rect.left || event.clientX > rect.right ||
                event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
        });
    }
    github.hidden = false;
    github.addEventListener('click', () => open(lab.querySelector('#repos'), github));

    function render(index) {
        current = (index + selection.length) % selection.length;
        const card = selection[current];
        const { app, platform, detail, download, repository } = card.dataset;
        const title = preview.querySelector('#preview-title');
        const imageLink = preview.querySelector('.product-lab__full');
        const image = card.querySelector('.product-lab__shot').cloneNode();
        const downloadLink = preview.querySelector('[data-download]');

        preview.dataset.app = app;
        preview.querySelector('.product-lab__logo').replaceChildren(card.querySelector('.product-lab__logo img').cloneNode());
        title.href = imageLink.href = card.getAttribute('href');
        title.querySelector('strong').textContent = card.querySelector('.product-lab__name').textContent;
        preview.querySelector('.product-lab__details small').textContent = platform;
        image.removeAttribute('class');
        image.loading = 'eager';
        imageLink.replaceChildren(image);
        preview.querySelector('#preview-story').textContent = detail;
        preview.querySelector('[data-repository]').href = repository;
        downloadLink.hidden = !download;
        if (download) {
            downloadLink.href = download;
            downloadLink.textContent = download.includes('#install') ? 'Installation' : 'Download';
        } else {
            downloadLink.removeAttribute('href');
        }
        preview.querySelector('.product-lab__links small').textContent = 'App ' + (current + 1) + ' von ' + selection.length;
        preview.querySelector('.product-lab__arrows').hidden = selection.length === 1;
    }

    preview.querySelector('[data-prev]').addEventListener('click', () => render(current - 1));
    preview.querySelector('[data-next]').addEventListener('click', () => render(current + 1));
    preview.addEventListener('keydown', event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        render(current + (event.key === 'ArrowLeft' ? -1 : 1));
    });

    for (const link of [...cards, ...tiles]) {
        link.setAttribute('aria-haspopup', 'dialog');
        link.addEventListener('click', event => {
            if (!plainClick(event)) return;
            event.preventDefault();
            magnify(-1);
            selection = tiles.includes(link) ? cards : cards.filter(card => !card.hidden);
            render(selection.findIndex(card => card.dataset.app === link.dataset.app));
            open(preview, link);
        });
    }
})();
