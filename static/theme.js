(function () {
    const storageKey = 'bridge-connect-theme';
    const body = document.body;
    const header = document.querySelector('header');

    if (!header) {
        return;
    }

    if (localStorage.getItem(storageKey) === 'dark') {
        body.classList.add('dark-mode');
    }

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'theme-toggle';
    toggle.setAttribute('aria-pressed', body.classList.contains('dark-mode'));

    function updateLabel() {
        const isDark = body.classList.contains('dark-mode');
        toggle.textContent = isDark ? 'Modo claro' : 'Modo escuro';
        toggle.setAttribute('aria-label', isDark ? 'Ativar modo claro' : 'Ativar modo escuro');
        toggle.setAttribute('aria-pressed', isDark);
    }

    toggle.addEventListener('click', function () {
        const isDark = body.classList.toggle('dark-mode');
        localStorage.setItem(storageKey, isDark ? 'dark' : 'light');
        updateLabel();
    });

    header.appendChild(toggle);
    updateLabel();
})();
