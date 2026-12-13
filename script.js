document.querySelectorAll('.package-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
        const category = tab.dataset.packageCategory;

        document.querySelectorAll('.package-tab').forEach(function (item) {
            item.classList.remove('active');
        });
        tab.classList.add('active');

        document.querySelectorAll('.package-card').forEach(function (card) {
            const categories = card.dataset.category.split(' ');
            card.classList.toggle('hidden', category !== 'all' && !categories.includes(category));
        });
    });
});

