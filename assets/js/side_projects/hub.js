(() => {
    const lab = document.querySelector('.side-projects-hub .product-lab__page');
    if (!lab) return;

    const grid = lab.querySelector('.product-lab__grid');
    const cards = [...grid.querySelectorAll('.product-lab__card')];
    const tiles = [...lab.querySelectorAll('.product-lab__tile')];
    const filters = [...lab.querySelectorAll('button[data-category]')];
    const count = lab.querySelector('.product-lab__count');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');

    function filter(value) {
        const category = filters.some(button => button.dataset.category === value) ? value : 'all';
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

    const github = lab.querySelector('#github-projects');
    const repos = lab.querySelector('#repos');
    if (typeof repos.showModal !== 'function') return;

    function positionRepos() {
        const rect = github.getBoundingClientRect();
        const height = repos.offsetHeight;
        const top = rect.top + rect.height / 2 - Math.min(210, height * 0.52);
        repos.style.setProperty('--lab-dialog-top', Math.max(16, Math.min(top, innerHeight - height - 16)) + 'px');
    }

    const observer = new ResizeObserver(positionRepos);
    github.hidden = false;
    github.addEventListener('click', () => {
        repos.showModal();
        positionRepos();
        observer.observe(repos);
        window.addEventListener('resize', positionRepos);
    });
    repos.addEventListener('close', () => {
        observer.disconnect();
        window.removeEventListener('resize', positionRepos);
        github.focus({ preventScroll: true });
    });
    repos.querySelector('[data-close]').addEventListener('click', () => repos.close());
    repos.addEventListener('click', event => {
        if (event.target !== repos) return;
        const rect = repos.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) repos.close();
    });
})();
