// Game State
const gameState = {
    weed: 0,
    money: 0,
    clickPower: 1,
    weedPerSecond: 0,
    generators: [],
    upgrades: []
};

// Generator Definitions (Crime-themed)
const generatorTypes = [
    {
        id: 'dealer',
        name: '💊 Street Dealer',
        description: 'Sells weed on street corners',
        baseCost: 15,
        baseProduction: 0.1,
        emoji: '💊'
    },
    {
        id: 'growhouse',
        name: '🏠 Grow House',
        description: 'Small basement operation',
        baseCost: 100,
        baseProduction: 1,
        emoji: '🏠'
    },
    {
        id: 'dispensary',
        name: '🏪 Dispensary',
        description: 'Legal front for operations',
        baseCost: 1100,
        baseProduction: 8,
        emoji: '🏪'
    },
    {
        id: 'cartel',
        name: '🚚 Distribution Network',
        description: 'Multi-state smuggling operation',
        baseCost: 12000,
        baseProduction: 47,
        emoji: '🚚'
    },
    {
        id: 'farm',
        name: '🌾 Plantation',
        description: 'Industrial scale farming',
        baseCost: 130000,
        baseProduction: 260,
        emoji: '🌾'
    },
    {
        id: 'lab',
        name: '🧪 Processing Lab',
        description: 'High-grade extraction facility',
        baseCost: 1400000,
        baseProduction: 1400,
        emoji: '🧪'
    },
    {
        id: 'empire',
        name: '👑 Crime Empire',
        description: 'International syndicate',
        baseCost: 20000000,
        baseProduction: 7800,
        emoji: '👑'
    },
    {
        id: 'government',
        name: '🏛️ Corrupt Government',
        description: 'Control the entire system',
        baseCost: 330000000,
        baseProduction: 44000,
        emoji: '🏛️'
    }
];

// Upgrade Definitions
const upgradeTypes = [
    {
        id: 'click1',
        name: '✋ Better Harvesting',
        description: 'Doubles click power',
        cost: 100,
        multiplier: 2,
        type: 'click'
    },
    {
        id: 'click2',
        name: '🔪 Trimming Scissors',
        description: 'Triples click power',
        cost: 500,
        multiplier: 3,
        type: 'click'
    },
    {
        id: 'click3',
        name: '⚡ Speed Harvester',
        description: '5x click power',
        cost: 2500,
        multiplier: 5,
        type: 'click'
    },
    {
        id: 'click4',
        name: '🤖 Auto-Trimmer',
        description: '10x click power',
        cost: 25000,
        multiplier: 10,
        type: 'click'
    },
    {
        id: 'dealer1',
        name: '📱 Burner Phones',
        description: 'Dealers are 2x more efficient',
        cost: 1000,
        multiplier: 2,
        type: 'generator',
        target: 'dealer'
    },
    {
        id: 'growhouse1',
        name: '💡 Grow Lights',
        description: 'Grow Houses are 2x more efficient',
        cost: 5000,
        multiplier: 2,
        type: 'generator',
        target: 'growhouse'
    },
    {
        id: 'dispensary1',
        name: '📋 Legal Paperwork',
        description: 'Dispensaries are 2x more efficient',
        cost: 50000,
        multiplier: 2,
        type: 'generator',
        target: 'dispensary'
    },
    {
        id: 'all1',
        name: '💰 Money Laundering',
        description: 'All production +50%',
        cost: 100000,
        multiplier: 1.5,
        type: 'all'
    },
    {
        id: 'all2',
        name: '🔫 Intimidation',
        description: 'All production doubled',
        cost: 500000,
        multiplier: 2,
        type: 'all'
    },
    {
        id: 'all3',
        name: '🌐 Global Network',
        description: 'All production tripled',
        cost: 5000000,
        multiplier: 3,
        type: 'all'
    }
];

// Initialize generators
generatorTypes.forEach(gen => {
    gameState.generators.push({
        ...gen,
        count: 0,
        cost: gen.baseCost
    });
});

// DOM Elements
const weedCountEl = document.getElementById('weed-count');
const moneyCountEl = document.getElementById('money-count');
const perSecondEl = document.getElementById('per-second');
const clickPowerEl = document.getElementById('click-power');
const weedButton = document.getElementById('weed-button');
const clickEffectEl = document.getElementById('click-effect');
const generatorListEl = document.getElementById('generator-list');
const upgradeListEl = document.getElementById('upgrade-list');
const saveBtnEl = document.getElementById('save-btn');
const resetBtnEl = document.getElementById('reset-btn');

// Tab switching
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;

        // Update buttons
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(tabName).classList.add('active');
    });
});

// Click Handler
weedButton.addEventListener('click', (e) => {
    gameState.weed += gameState.clickPower;

    // Visual feedback
    weedButton.classList.add('pulse');
    setTimeout(() => weedButton.classList.remove('pulse'), 300);

    // Floating number effect
    createFloatingNumber(e.clientX, e.clientY, `+${formatNumber(gameState.clickPower)}`);

    updateDisplay();
});

// Touch support for mobile
weedButton.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    gameState.weed += gameState.clickPower;

    weedButton.classList.add('pulse');
    setTimeout(() => weedButton.classList.remove('pulse'), 300);

    createFloatingNumber(touch.clientX, touch.clientY, `+${formatNumber(gameState.clickPower)}`);

    updateDisplay();
});

// Floating number animation
function createFloatingNumber(x, y, text) {
    const floater = document.createElement('div');
    floater.className = 'float-number';
    floater.textContent = text;
    floater.style.left = x + 'px';
    floater.style.top = y + 'px';
    clickEffectEl.appendChild(floater);

    setTimeout(() => floater.remove(), 1000);
}

// Buy Generator
function buyGenerator(generatorId) {
    const generator = gameState.generators.find(g => g.id === generatorId);

    if (gameState.weed >= generator.cost) {
        gameState.weed -= generator.cost;
        generator.count++;
        generator.cost = Math.floor(generator.baseCost * Math.pow(1.15, generator.count));

        calculateWeedPerSecond();
        updateDisplay();
        renderGenerators();
    }
}

// Buy Upgrade
function buyUpgrade(upgradeId) {
    const upgrade = upgradeTypes.find(u => u.id === upgradeId);

    if (gameState.upgrades.includes(upgradeId)) return;

    if (gameState.weed >= upgrade.cost) {
        gameState.weed -= upgrade.cost;
        gameState.upgrades.push(upgradeId);

        applyUpgrade(upgrade);
        calculateWeedPerSecond();
        updateDisplay();
        renderUpgrades();
    }
}

// Apply upgrade effects
function applyUpgrade(upgrade) {
    if (upgrade.type === 'click') {
        gameState.clickPower *= upgrade.multiplier;
    } else if (upgrade.type === 'all') {
        // Recalculate all production
        calculateWeedPerSecond();
    }
}

// Calculate weed per second
function calculateWeedPerSecond() {
    let total = 0;

    gameState.generators.forEach(gen => {
        if (gen.count > 0) {
            let production = gen.baseProduction * gen.count;

            // Apply specific generator upgrades
            gameState.upgrades.forEach(upId => {
                const upgrade = upgradeTypes.find(u => u.id === upId);
                if (upgrade.type === 'generator' && upgrade.target === gen.id) {
                    production *= upgrade.multiplier;
                }
            });

            total += production;
        }
    });

    // Apply global multipliers
    gameState.upgrades.forEach(upId => {
        const upgrade = upgradeTypes.find(u => u.id === upId);
        if (upgrade.type === 'all') {
            total *= upgrade.multiplier;
        }
    });

    gameState.weedPerSecond = total;
}

// Auto-generate weed
function autoGenerate() {
    if (gameState.weedPerSecond > 0) {
        gameState.weed += gameState.weedPerSecond / 10; // Called every 100ms
        updateDisplay();
    }
}

// Update display
function updateDisplay() {
    weedCountEl.textContent = formatNumber(Math.floor(gameState.weed));
    moneyCountEl.textContent = '$' + formatNumber(Math.floor(gameState.money));
    perSecondEl.textContent = formatNumber(gameState.weedPerSecond.toFixed(1)) + '/s';
    clickPowerEl.textContent = formatNumber(gameState.clickPower);
}

// Format large numbers
function formatNumber(num) {
    if (num < 1000) return Math.floor(num).toString();
    if (num < 1000000) return (num / 1000).toFixed(1) + 'K';
    if (num < 1000000000) return (num / 1000000).toFixed(1) + 'M';
    if (num < 1000000000000) return (num / 1000000000).toFixed(1) + 'B';
    return (num / 1000000000000).toFixed(1) + 'T';
}

// Render generators
function renderGenerators() {
    generatorListEl.innerHTML = '';

    gameState.generators.forEach(gen => {
        const canAfford = gameState.weed >= gen.cost;

        const div = document.createElement('div');
        div.className = `upgrade-item ${canAfford ? '' : 'disabled'}`;
        div.onclick = () => canAfford && buyGenerator(gen.id);

        const production = getGeneratorProduction(gen);

        div.innerHTML = `
            <div class="upgrade-header">
                <span class="upgrade-name">${gen.name}</span>
                <span class="upgrade-count">${gen.count}</span>
            </div>
            <div class="upgrade-description">${gen.description}</div>
            <div class="upgrade-stats">
                <span class="upgrade-cost">💰 ${formatNumber(gen.cost)}</span>
                <span class="upgrade-production">🌿 ${formatNumber(production.toFixed(1))}/s</span>
            </div>
        `;

        generatorListEl.appendChild(div);
    });
}

// Get generator production with upgrades
function getGeneratorProduction(gen) {
    let production = gen.baseProduction;

    // Apply specific upgrades
    gameState.upgrades.forEach(upId => {
        const upgrade = upgradeTypes.find(u => u.id === upId);
        if (upgrade.type === 'generator' && upgrade.target === gen.id) {
            production *= upgrade.multiplier;
        }
    });

    // Apply global upgrades
    gameState.upgrades.forEach(upId => {
        const upgrade = upgradeTypes.find(u => u.id === upId);
        if (upgrade.type === 'all') {
            production *= upgrade.multiplier;
        }
    });

    return production;
}

// Render upgrades
function renderUpgrades() {
    upgradeListEl.innerHTML = '';

    upgradeTypes.forEach(upgrade => {
        const isPurchased = gameState.upgrades.includes(upgrade.id);
        const canAfford = gameState.weed >= upgrade.cost && !isPurchased;

        const div = document.createElement('div');
        div.className = `upgrade-item ${isPurchased ? 'disabled' : canAfford ? '' : 'disabled'}`;
        div.onclick = () => !isPurchased && canAfford && buyUpgrade(upgrade.id);

        let effectText = '';
        if (upgrade.type === 'click') {
            effectText = `${upgrade.multiplier}x click power`;
        } else if (upgrade.type === 'generator') {
            const genName = generatorTypes.find(g => g.id === upgrade.target).name;
            effectText = `${upgrade.multiplier}x ${genName}`;
        } else if (upgrade.type === 'all') {
            effectText = `${upgrade.multiplier}x all production`;
        }

        div.innerHTML = `
            <div class="upgrade-header">
                <span class="upgrade-name">${upgrade.name} ${isPurchased ? '✓' : ''}</span>
            </div>
            <div class="upgrade-description">${upgrade.description}</div>
            <div class="upgrade-stats">
                <span class="upgrade-cost">💰 ${formatNumber(upgrade.cost)}</span>
                <span class="upgrade-production">${effectText}</span>
            </div>
        `;

        upgradeListEl.appendChild(div);
    });
}

// Save game
function saveGame() {
    localStorage.setItem('weedClickerSave', JSON.stringify(gameState));

    // Visual feedback
    saveBtnEl.textContent = '✅ Saved!';
    setTimeout(() => {
        saveBtnEl.textContent = '💾 Save Game';
    }, 1500);
}

// Load game
function loadGame() {
    const saved = localStorage.getItem('weedClickerSave');
    if (saved) {
        const loadedState = JSON.parse(saved);
        Object.assign(gameState, loadedState);
        calculateWeedPerSecond();
    }
}

// Reset game
function resetGame() {
    if (confirm('Are you sure you want to reset your game? This cannot be undone!')) {
        localStorage.removeItem('weedClickerSave');
        location.reload();
    }
}

// Auto-save every 30 seconds
setInterval(saveGame, 30000);

// Event listeners
saveBtnEl.addEventListener('click', saveGame);
resetBtnEl.addEventListener('click', resetGame);

// Game loop
setInterval(autoGenerate, 100); // 10 times per second for smooth generation
setInterval(() => {
    renderGenerators();
    renderUpgrades();
}, 1000); // Update UI every second

// Initialize
loadGame();
updateDisplay();
renderGenerators();
renderUpgrades();

// Save before leaving
window.addEventListener('beforeunload', saveGame);
