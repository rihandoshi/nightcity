document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const toggle = document.getElementById('reality-toggle');
    const status = document.getElementById('reveal-status');
    const overlay = document.querySelector('.reality-overlay');

    const setStatus = (message) => {
        if (status) {
            status.textContent = message;
        }
    };

    const applyTruthMode = (fromStorage = false) => {
        if (!body.classList.contains('truth-mode')) {
            body.classList.add('truth-mode');
        }
        if (toggle) {
            toggle.disabled = true;
        }
        if (overlay) {
            overlay.classList.remove('active');
        }
        setStatus('Infrastructure data unlocked.');
        if (!fromStorage) {
            try {
                localStorage.setItem('truthUnlocked', 'true');
            } catch (error) {
                console.warn('Night City storage warning:', error);
            }
        }
        console.info('// tourist filter disabled.');
    };

    const storedTruth = (() => {
        try {
            return localStorage.getItem('truthUnlocked') === 'true';
        } catch (error) {
            return false;
        }
    })();

    if (!toggle) {
        if (storedTruth) {
            console.info('// tourist filter disabled.');
        }
        return;
    }

    if (storedTruth) {
        applyTruthMode(true);
    }

    toggle.addEventListener('click', () => {
        if (body.classList.contains('truth-mode')) {
            return;
        }

        if (overlay) {
            overlay.classList.add('active');
        }

        setStatus('Decrypting…');

        window.setTimeout(() => {
            applyTruthMode();
        }, 1300);
    });
});

