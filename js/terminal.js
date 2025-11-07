const form = document.getElementById('terminal-form');
const input = document.getElementById('terminal-command');
const output = document.getElementById('terminal-output');

let truthRevealed = false;
let resistanceUnlocked = false;
const storageKey = 'resistanceJoined';

const appendLine = (text, type = 'system') => {
    if (!output) return;
    const line = document.createElement('span');
    line.textContent = text;
    if (type !== 'system') {
        line.classList.add(type);
    } else {
        line.classList.add('system');
    }
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
};

const scheduleRedirect = (url, delay = 1200) => {
    setTimeout(() => {
        window.location.href = url;
    }, delay);
};

const triggerAlarm = () => {
    document.body.classList.add('alert');
    setTimeout(() => document.body.classList.remove('alert'), 1200);
};

const requireResistance = (label, action) => {
    if (!resistanceUnlocked) {
        appendLine(`${label} requires resistance clearance. Run "truth protocol" to proceed.`, 'error');
        return;
    }
    action();
};

const updateHelp = () => {
    appendLine('Available commands:');
    appendLine('  • help');
    appendLine('  • truth protocol');
    if (!resistanceUnlocked) {
        appendLine('  • pill cyan (after truth protocol)');
        appendLine('  • pill amber');
    }
    appendLine('  • clear');
    if (resistanceUnlocked) {
        appendLine('  • access root');
        appendLine('  • trace grid');
        appendLine('  • connect ghost');
        appendLine('  • map reveal');
        appendLine('  • decrypt log17');
    }
};

const commands = {
    help: () => {
        updateHelp();
    },
    'truth protocol': () => {
        if (resistanceUnlocked) {
            appendLine('Truth already assimilated. Resistance channel remains open.', 'system');
            return;
        }
        truthRevealed = true;
        appendLine('Security membranes lowering…', 'system');
        appendLine('The Grid is not a guide — it is a neural harvest engine fed by every tourist.', 'system');
        appendLine('Megacorps rent your dreams. The Ghost Circuit reroutes them.', 'system');
        appendLine('Choose your directive: type "pill cyan" to join or "pill amber" to forget.', 'system');
    },
    'pill cyan': () => {
        if (resistanceUnlocked) {
            appendLine('You already walk with the Ghost Circuit. Proceed with operations.', 'system');
            return;
        }
        if (!truthRevealed) {
            appendLine('Decision requires full disclosure. Execute "truth protocol" first.', 'error');
            return;
        }
        resistanceUnlocked = true;
        try {
            localStorage.setItem(storageKey, 'true');
        } catch (error) {
            console.warn('Night City storage warning:', error);
        }
        appendLine('You ingest the cyan vector. Resistance pathways unlocked.', 'system');
        appendLine('Run "help" for operative commands.', 'system');
    },
    'pill amber': () => {
        if (resistanceUnlocked) {
            appendLine('Too late to turn back. The resistance already echoes in you.', 'system');
            return;
        }
        if (!truthRevealed) {
            appendLine('Tourist sedation maintained. Nothing changes.', 'system');
            return;
        }
        appendLine('You swallow compliance. Terminal access remains limited.', 'system');
        appendLine('The Ghost Circuit waits if you change your vector.', 'system');
    },
    'access root': () => requireResistance('Root access', () => {
        appendLine('Authorizing root credentials…', 'system');
        appendLine('ACCESS GRANTED. Redirecting…', 'system');
        scheduleRedirect('ghost/index.html');
    }),
    'trace grid': () => requireResistance('Trace grid', () => {
        appendLine('Initiating trace on Grid firewall…', 'system');
        triggerAlarm();
        appendLine('FIREWALL ALERT: TOURIST CREDENTIALS FLAGGED.', 'error');
    }),
    'connect ghost': () => requireResistance('Connect ghost', () => {
        appendLine('Syncing with resistance spectrum…', 'system');
        appendLine('Connection established. Redirecting…', 'system');
        scheduleRedirect('ghost/map.html');
    }),
    'map reveal': () => requireResistance('Map reveal', () => {
        appendLine('Compiling full topology…', 'system');
        appendLine('Distortion filters removed. Redirecting to resistance map.', 'system');
        scheduleRedirect('ghost/map.html#full-spectrum');
    }),
    'decrypt log17': () => requireResistance('Decrypt log17', () => {
        appendLine('Decrypting log17…', 'system');
        appendLine('"The Grid dreams in static."', 'system');
    }),
    clear: () => {
        output.innerHTML = '';
        appendLine('Console cleared. Monitoring continues.');
    }
};

try {
    if (localStorage.getItem(storageKey) === 'true') {
        resistanceUnlocked = true;
        truthRevealed = true;
        appendLine('Welcome back, operative. Resistance link confirmed.', 'system');
    }
} catch (error) {
    console.warn('Night City storage warning:', error);
}

if (form && input && output) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const value = input.value.trim();
        if (!value) return;

        appendLine(`guest@nightcity:~$ ${value}`, 'user');

        const normalized = value.toLowerCase();
        const command = commands[normalized];

        if (command) {
            command();
        } else {
            appendLine('Command not recognized. Type help for options.', 'error');
        }

        input.value = '';
    });
}

