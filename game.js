// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDZRLFmZ-QkloWceU-IWlbeOnLAsrWfRGQ",
    authDomain: "virtual-herbal-garden-a536f.firebaseapp.com",
    projectId: "virtual-herbal-garden-a536f",
    storageBucket: "virtual-herbal-garden-a536f.firebasestorage.app",
    messagingSenderId: "1045557056034",
    appId: "1:1045557056034:web:976a84fbbb22e85fc1f6b9"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

let currentUser = null;
let gameState = {
    level: 1,
    chapter: 1,
    xp: 0,
    playerLevel: 1,
    gold: 50,
    gems: 0,
    energy: 100,
    maxEnergy: 100,
    inventory: [],
    unlockedSeeds: ['tulsi', 'mint'],
    skills: {},
    achievements: [],
    quests: [],
    completedLevels: []
};

// 100 Levels Data
const LEVELS = Array.from({length: 100}, (_, i) => ({
    id: i + 1,
    name: `Level ${i + 1}: ${getLevelName(i + 1)}`,
    chapter: Math.floor(i / 10) + 1,
    difficulty: Math.floor(i / 20) + 1,
    objectives: getLevelObjectives(i + 1),
    rewards: {
        gold: 50 + (i * 10),
        xp: 100 + (i * 20),
        gems: Math.floor(i / 5)
    },
    unlocks: getLevelUnlocks(i + 1)
}));

function getLevelName(level) {
    const names = [
        'Forgotten Valley', 'Whispering Woods', 'Crystal Springs', 'Ancient Ruins', 'Mystic Garden',
        'Shadow Grove', 'Sunlit Meadow', 'Moonlight Glade', 'Sacred Temple', 'Dragon Peak',
        'Emerald Forest', 'Golden Plains', 'Frost Gardens', 'Desert Oasis', 'Volcanic Slopes',
        'Ocean Shores', 'Sky Gardens', 'Thunder Valley', 'Spirit Realm', 'Eternal Bloom'
    ];
    return names[(level - 1) % 20] || `Hidden Sanctuary ${level}`;
}

function getLevelObjectives(level) {
    const baseObjectives = [
        { type: 'plant', target: Math.min(level, 20), text: `Plant ${Math.min(level, 20)} seeds` },
        { type: 'harvest', target: Math.min(level, 15), text: `Harvest ${Math.min(level, 15)} plants` },
        { type: 'gold', target: 100 + (level * 50), text: `Earn ${100 + (level * 50)} gold` }
    ];
    
    if (level % 10 === 0) {
        baseObjectives.push({ type: 'boss', text: 'Defeat the Blight Lord' });
    }
    
    return baseObjectives;
}

function getLevelUnlocks(level) {
    const unlocks = [];
    const allSeeds = ['tulsi', 'mint', 'basil', 'lavender', 'rosemary', 'sage', 'thyme', 'oregano', 'chamomile', 'lemongrass'];
    
    if (level % 5 === 0 && level / 5 < allSeeds.length) {
        unlocks.push({ type: 'seed', id: allSeeds[Math.floor(level / 5)] });
    }
    
    if (level % 10 === 0) {
        unlocks.push({ type: 'skill', id: `power_${level / 10}` });
    }
    
    return unlocks;
}

// NPC Dialogs
const NPCS = {
    elder: {
        name: 'Elder Sage',
        portrait: '🧙‍♂️',
        dialogs: {
            welcome: {
                text: "Welcome, young Herbmaster! The garden awaits your touch. But beware, the Shadow Blight grows stronger each day...",
                choices: [
                    { text: "Tell me about the Shadow Blight", next: 'blight_info' },
                    { text: "What should I do first?", next: 'tutorial' },
                    { text: "I'm ready to begin!", action: 'startLevel' }
                ]
            },
            blight_info: {
                text: "The Shadow Blight is an ancient curse that withers all it touches. Only the sacred herbs, grown with care and love, can push it back.",
                choices: [
                    { text: "How do I grow these herbs?", next: 'tutorial' },
                    { text: "I understand. Let's begin!", action: 'startLevel' }
                ]
            },
            tutorial: {
                text: "Plant seeds in fertile soil, water them regularly, and harvest when ready. Each herb has unique properties that help restore the land.",
                choices: [
                    { text: "I'm ready!", action: 'startLevel' }
                ]
            }
        }
    },
    merchant: {
        name: 'Mystical Merchant',
        portrait: '🧝‍♀️',
        dialogs: {
            welcome: {
                text: "Greetings, traveler! I have rare seeds and powerful tools for sale. What interests you?",
                choices: [
                    { text: "Show me your seeds", action: 'openShop', tab: 'seeds' },
                    { text: "What tools do you have?", action: 'openShop', tab: 'tools' },
                    { text: "Maybe later", action: 'closeDialog' }
                ]
            }
        }
    }
};

// Quests System
const QUESTS = [
    { id: 1, title: 'First Steps', description: 'Plant your first seed', reward: { gold: 50, xp: 100 }, condition: { type: 'plant', count: 1 } },
    { id: 2, title: 'Green Thumb', description: 'Harvest 10 plants', reward: { gold: 150, xp: 250 }, condition: { type: 'harvest', count: 10 } },
    { id: 3, title: 'Master Gardener', description: 'Reach level 10', reward: { gold: 500, gems: 5, xp: 1000 }, condition: { type: 'level', count: 10 } },
    { id: 4, title: 'Herb Collector', description: 'Unlock 5 different herbs', reward: { gold: 300, gems: 3 }, condition: { type: 'unlockSeeds', count: 5 } },
    { id: 5, title: 'Wealthy Gardner', description: 'Accumulate 1000 gold', reward: { gems: 10, xp: 500 }, condition: { type: 'gold', count: 1000 } }
];

// Canvas & Rendering
let canvas, ctx;
let gardenPlots = [];
let particles = [];

auth.onAuthStateChanged(user => {
    if (user) {
        currentUser = user.email;
        document.getElementById('userEmail').textContent = user.email;
        loadGameData();
    } else {
        window.location.href = 'index.html';
    }
});

function startGame() {
    document.getElementById('introScreen').style.display = 'none';
    document.getElementById('gameContainer').style.display = 'flex';
    initializeGame();
    showNPCDialog('elder', 'welcome');
}

function initializeGame() {
    canvas = document.getElementById('gardenCanvas');
    ctx = canvas.getContext('2d');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Add canvas click handler for plot selection
    canvas.addEventListener('click', handleCanvasClick);
    
    initializePlots();
    updateHUD();
    loadQuests();
    gameLoop();
}

function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}

function initializePlots() {
    gardenPlots = [];
    const rows = 4;
    const cols = 6;
    const plotSize = 70;
    const spacing = 15;
    
    // Center the grid
    const totalWidth = cols * plotSize + (cols - 1) * spacing;
    const totalHeight = rows * plotSize + (rows - 1) * spacing;
    const startX = (canvas.width - totalWidth) / 2;
    const startY = (canvas.height - totalHeight) / 2;
    
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            gardenPlots.push({
                x: startX + c * (plotSize + spacing),
                y: startY + r * (plotSize + spacing),
                width: plotSize,
                height: plotSize,
                plant: null,
                growth: 0,
                water: 100
            });
        }
    }
}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background elements
    drawSky();
    drawGround();
    
    // Draw plots
    gardenPlots.forEach(plot => drawPlot(plot));
    
    // Draw particles
    particles = particles.filter(p => {
        p.y -= 2;
        p.alpha -= 0.02;
        if (p.alpha > 0) {
            ctx.globalAlpha = p.alpha;
            ctx.font = '24px Arial';
            ctx.fillText(p.icon, p.x, p.y);
            ctx.globalAlpha = 1;
            return true;
        }
        return false;
    });
    
    requestAnimationFrame(gameLoop);
}

function drawSky() {
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height * 0.6);
    gradient.addColorStop(0, '#1a237e');
    gradient.addColorStop(1, '#2e7d32');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height * 0.6);
}

function drawGround() {
    const gradient = ctx.createLinearGradient(0, canvas.height * 0.6, 0, canvas.height);
    gradient.addColorStop(0, '#2e7d32');
    gradient.addColorStop(1, '#1b5e20');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, canvas.height * 0.6, canvas.width, canvas.height * 0.4);
}

function drawPlot(plot) {
    // Draw soil
    ctx.fillStyle = plot.plant ? '#6d4c41' : '#8d6e63';
    ctx.fillRect(plot.x, plot.y, plot.width, plot.height);
    
    // Draw border
    ctx.strokeStyle = '#4e342e';
    ctx.lineWidth = 3;
    ctx.strokeRect(plot.x, plot.y, plot.width, plot.height);
    
    // Draw plant if exists
    if (plot.plant) {
        const centerX = plot.x + plot.width / 2;
        const centerY = plot.y + plot.height / 2;
        
        const scale = plot.growth / 100;
        ctx.font = `${30 + scale * 20}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(plot.plant.icon, centerX, centerY);
        
        // Growth bar
        const barWidth = plot.width - 10;
        const barHeight = 5;
        const barX = plot.x + 5;
        const barY = plot.y + plot.height - 10;
        
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.fillRect(barX, barY, barWidth, barHeight);
        
        ctx.fillStyle = '#4caf50';
        ctx.fillRect(barX, barY, barWidth * (plot.growth / 100), barHeight);
    } else {
        // Draw + icon
        ctx.font = '40px Arial';
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('+', plot.x + plot.width / 2, plot.y + plot.height / 2);
    }
}

// Handle canvas clicks for plot interaction
function handleCanvasClick(event) {
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    // Check which plot was clicked
    for (let i = 0; i < gardenPlots.length; i++) {
        const plot = gardenPlots[i];
        if (x >= plot.x && x <= plot.x + plot.width &&
            y >= plot.y && y <= plot.y + plot.height) {
            handlePlotClick(plot, i);
            break;
        }
    }
}

function handlePlotClick(plot, index) {
    if (!plot.plant) {
        // Empty plot - plant a seed
        if (gameState.energy < 5) {
            showNotification('Not enough energy to plant!', '⚡');
            return;
        }
        
        // Plant first available seed
        if (gameState.unlockedSeeds.length > 0) {
            const seedType = gameState.unlockedSeeds[0];
            plot.plant = {
                type: seedType,
                icon: seedType === 'tulsi' ? '🌿' : seedType === 'mint' ? '🌱' : '🪴'
            };
            plot.growth = 0;
            plot.water = 100;
            gameState.energy -= 5;
            addXP(10);
            updateHUD();
            showNotification(`Planted ${seedType}!`, '🌱');
            createParticle(plot.x + plot.width / 2, plot.y + plot.height / 2, '🌱');
        } else {
            showNotification('No seeds available!', '❌');
        }
    } else if (plot.growth >= 100) {
        // Ready to harvest
        const reward = 20 + Math.floor(gameState.playerLevel * 5);
        const currentGold = Number(gameState.gold) || 0;
        gameState.gold = currentGold + reward;
        addXP(50);
        plot.plant = null;
        plot.growth = 0;
        updateHUD();
        saveGameData();
        showNotification(`Harvested! +${reward} gold`, '🪙');
        createParticle(plot.x + plot.width / 2, plot.y + plot.height / 2, '🪙');
    } else {
        // Growing plant - water it
        if (gameState.energy < 3) {
            showNotification('Not enough energy to water!', '⚡');
            return;
        }
        plot.water = 100;
        gameState.energy -= 3;
        updateHUD();
        showNotification('Plant watered!', '💧');
        createParticle(plot.x + plot.width / 2, plot.y + plot.height / 2, '💧');
    }
}

// Skills & Actions
function useSkill(skillName) {
    if (gameState.energy < 10) {
        showNotification('Not enough energy!', '⚡');
        return;
    }
    
    switch(skillName) {
        case 'plant':
            // Show seed selection
            showNotification('Select a plot to plant!', '🌱');
            break;
        case 'water':
            waterAllPlants();
            break;
        case 'harvest':
            harvestAllReady();
            break;
        case 'fertilize':
            fertilizeAll();
            break;
        case 'ultimate':
            useUltimate();
            break;
    }
}

function waterAllPlants() {
    let watered = 0;
    gardenPlots.forEach(plot => {
        if (plot.plant && plot.water < 100) {
            plot.water = 100;
            watered++;
            createParticle(plot.x + plot.width / 2, plot.y, '💧');
        }
    });
    
    if (watered > 0) {
        gameState.energy -= 10;
        showNotification(`Watered ${watered} plants!`, '💧');
        updateHUD();
    }
}

function harvestAllReady() {
    let harvested = 0;
    let goldEarned = 0;
    
    gardenPlots.forEach(plot => {
        if (plot.plant && plot.growth >= 100) {
            goldEarned += plot.plant.value;
            plot.plant = null;
            plot.growth = 0;
            harvested++;
            createParticle(plot.x + plot.width / 2, plot.y, '✨');
            createParticle(plot.x + plot.width / 2, plot.y, '🪙');
        }
    });
    
    if (harvested > 0) {
        gameState.gold += goldEarned;
        gameState.xp += goldEarned;
        gameState.energy -= 5;
        showNotification(`Harvested ${harvested} plants! +${goldEarned} gold`, '🌟');
        checkLevelUp();
        updateHUD();
        saveGameData();
    }
}

function fertilizeAll() {
    gardenPlots.forEach(plot => {
        if (plot.plant && plot.growth < 100) {
            plot.growth = Math.min(100, plot.growth + 20);
            createParticle(plot.x + plot.width / 2, plot.y, '🍃');
        }
    });
    
    gameState.energy -= 15;
    showNotification('All plants fertilized!', '🍃');
    updateHUD();
}

function useUltimate() {
    if (gameState.energy < 50) {
        showNotification('Not enough energy for ultimate!', '⚡');
        return;
    }
    
    // Nature's Blessing - instant grow all plants
    gardenPlots.forEach(plot => {
        if (plot.plant) {
            plot.growth = 100;
            plot.water = 100;
            createParticle(plot.x + plot.width / 2, plot.y, '☀️');
        }
    });
    
    gameState.energy -= 50;
    showNotification("Nature's Blessing activated!", '☀️');
    updateHUD();
}

// Game progression
function checkLevelUp() {
    const xpNeeded = gameState.playerLevel * 100;
    if (gameState.xp >= xpNeeded) {
        gameState.playerLevel++;
        gameState.xp -= xpNeeded;
        gameState.maxEnergy += 10;
        gameState.energy = gameState.maxEnergy;
        showNotification(`Level Up! Now level ${gameState.playerLevel}`, '⭐');
        updateHUD();
    }
}

// NPC Dialog System
function showNPCDialog(npcId, dialogId) {
    const npc = NPCS[npcId];
    const dialog = npc.dialogs[dialogId];
    const dialogElement = document.getElementById('npcDialog');
    
    document.getElementById('npcPortrait').textContent = npc.portrait;
    document.getElementById('npcName').textContent = npc.name;
    document.getElementById('dialogText').textContent = dialog.text;
    
    const choicesContainer = document.getElementById('dialogChoices');
    choicesContainer.innerHTML = dialog.choices.map(choice => 
        `<div class="dialog-choice" onclick="handleDialogChoice('${npcId}', ${JSON.stringify(choice).replace(/"/g, '&quot;')})">${choice.text}</div>`
    ).join('');
    
    dialogElement.style.display = 'block';
}

function handleDialogChoice(npcId, choice) {
    if (choice.next) {
        showNPCDialog(npcId, choice.next);
    } else if (choice.action) {
        document.getElementById('npcDialog').style.display = 'none';
        handleAction(choice.action, choice.tab);
    }
}

function handleAction(action, param) {
    switch(action) {
        case 'startLevel':
            // Start current level
            break;
        case 'openShop':
            document.getElementById('shopModal').style.display = 'block';
            if (param) showShopTab(param);
            break;
        case 'closeDialog':
            document.getElementById('npcDialog').style.display = 'none';
            break;
    }
}

// Panel Management
function showPanelTab(tabName) {
    document.querySelectorAll('.panel-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    const content = document.getElementById('panelContent');
    
    switch(tabName) {
        case 'quests':
            content.innerHTML = renderQuests();
            break;
        case 'inventory':
            content.innerHTML = renderInventory();
            break;
        case 'skills':
            content.innerHTML = renderSkills();
            break;
        case 'achievements':
            content.innerHTML = renderAchievements();
            break;
    }
}

function renderQuests() {
    return QUESTS.map(quest => `
        <div class="quest-card">
            <div class="quest-title">${quest.title}</div>
            <div class="quest-desc">${quest.description}</div>
            <div class="quest-progress">
                <div class="quest-progress-bar" style="width: 0%"></div>
            </div>
            <div style="margin-top: 10px; color: var(--gold);">
                Reward: ${quest.reward.gold || 0} Gold ${quest.reward.gems ? `+ ${quest.reward.gems} Gems` : ''}
            </div>
        </div>
    `).join('');
}

function renderInventory() {
    return '<div style="color: #ccc;">Your inventory is empty. Complete quests to earn items!</div>';
}

function renderSkills() {
    return '<div style="color: #ccc;">Unlock skills by leveling up!</div>';
}

function renderAchievements() {
    return '<div style="color: #ccc;">Complete challenges to earn achievements!</div>';
}

// HUD Updates
function updateHUD() {
    // Validate and fix NaN values
    if (isNaN(gameState.gold) || gameState.gold === undefined) gameState.gold = 0;
    if (isNaN(gameState.gems) || gameState.gems === undefined) gameState.gems = 0;
    if (isNaN(gameState.energy) || gameState.energy === undefined) gameState.energy = 100;
    if (isNaN(gameState.xp) || gameState.xp === undefined) gameState.xp = 0;
    if (isNaN(gameState.playerLevel) || gameState.playerLevel === undefined) gameState.playerLevel = 1;
    
    document.getElementById('playerLevel').textContent = gameState.playerLevel;
    document.getElementById('gold').textContent = Math.floor(gameState.gold);
    document.getElementById('gems').textContent = Math.floor(gameState.gems);
    document.getElementById('energy').textContent = Math.floor(gameState.energy);
    
    const xpNeeded = gameState.playerLevel * 100;
    const xpPercent = (gameState.xp / xpNeeded) * 100;
    document.getElementById('xpBar').style.width = xpPercent + '%';
    document.getElementById('xpText').textContent = `${Math.floor(gameState.xp)}/${xpNeeded} XP`;
    
    const currentLevel = LEVELS[gameState.level - 1];
    if (currentLevel) {
        document.getElementById('chapterName').textContent = `Chapter ${currentLevel.chapter}: ${getChapterName(currentLevel.chapter)}`;
        document.getElementById('levelName').textContent = currentLevel.name;
    }
}

function getChapterName(chapter) {
    const names = ['The Awakening', 'Shadow\'s Edge', 'Rising Dawn', 'Ancient Secrets', 'Final Bloom'];
    return names[chapter - 1] || `Chapter ${chapter}`;
}

function addXP(amount) {
    gameState.xp += amount;
    checkLevelUp();
    updateHUD();
}

function checkLevelUp() {
    const xpNeeded = gameState.playerLevel * 100;
    while (gameState.xp >= xpNeeded) {
        gameState.xp -= xpNeeded;
        gameState.playerLevel++;
        gameState.maxEnergy += 10;
        gameState.energy = gameState.maxEnergy;
        showNotification(`Level Up! Now level ${gameState.playerLevel}`, '⭐');
        createParticle(window.innerWidth / 2, window.innerHeight / 2, '⭐');
        
        // Check if objectives completed for level advancement
        checkGameLevelComplete();
    }
}

function checkGameLevelComplete() {
    const currentLevel = LEVELS[gameState.level - 1];
    if (!currentLevel) return;
    
    // Simple completion: every 3 player levels = 1 game level
    if (gameState.playerLevel >= gameState.level * 3) {
        gameState.level++;
        gameState.chapter = Math.floor((gameState.level - 1) / 10) + 1;
        gameState.gold += currentLevel.rewards.gold;
        gameState.gems += currentLevel.rewards.gems;
        showNotification(`Level ${gameState.level} Unlocked! ${currentLevel.rewards.gold} Gold + ${currentLevel.rewards.gems} Gems`, '🎉');
        updateHUD();
        saveGameData();
    }
}

// Utilities
function createParticle(x, y, icon) {
    particles.push({ x, y, icon, alpha: 1 });
}

function showNotification(message, icon) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #2e7d32, #66bb6a);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.5);
        z-index: 2000;
        font-weight: 600;
        animation: slideInRight 0.3s ease;
    `;
    notification.innerHTML = `<span style="font-size: 20px; margin-right: 10px;">${icon}</span>${message}`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Save/Load
function saveGameData() {
    if (!currentUser) return;
    db.collection('gameProgress').doc(currentUser).set(gameState)
        .catch(error => console.error('Save error:', error));
}

function loadGameData() {
    if (!currentUser) return;
    db.collection('gameProgress').doc(currentUser).get()
        .then(doc => {
            if (doc.exists) {
                const savedData = doc.data();
                // Merge saved data with defaults to prevent NaN/undefined
                gameState = {
                    level: savedData.level || 1,
                    chapter: savedData.chapter || 1,
                    xp: Number(savedData.xp) || 0,
                    playerLevel: Number(savedData.playerLevel) || 1,
                    gold: (savedData.gold !== undefined && savedData.gold !== null) ? Number(savedData.gold) : 50,
                    gems: Number(savedData.gems) || 0,
                    energy: Number(savedData.energy) || 100,
                    maxEnergy: Number(savedData.maxEnergy) || 100,
                    inventory: savedData.inventory || [],
                    unlockedSeeds: savedData.unlockedSeeds || ['tulsi', 'mint'],
                    skills: savedData.skills || {},
                    achievements: savedData.achievements || [],
                    quests: savedData.quests || [],
                    completedLevels: savedData.completedLevels || []
                };
                updateHUD();
            }
        })
        .catch(error => console.error('Load error:', error));
}

function loadQuests() {
    gameState.quests = QUESTS.slice(0, 5);
    showPanelTab('quests');
}

// Modal Management
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function toggleMenu() {
    // Toggle side panel on mobile
    document.getElementById('sidePanel').classList.toggle('open');
}

function showShopTab(tabName) {
    // Shop tab implementation
}

function nextLevel() {
    gameState.level++;
    closeModal('levelCompleteModal');
    saveGameData();
    updateHUD();
}

// Logout
function logout() {
    saveGameData();
    auth.signOut().then(() => {
        window.location.href = 'index.html';
    });
}

// Energy regeneration
setInterval(() => {
    if (gameState.energy < gameState.maxEnergy) {
        gameState.energy = Math.min(gameState.maxEnergy, gameState.energy + 1);
        updateHUD();
    }
}, 10000); // Regen 1 energy every 10 seconds

// Plant growth
setInterval(() => {
    gardenPlots.forEach(plot => {
        if (plot.plant && plot.growth < 100) {
            plot.growth = Math.min(100, plot.growth + (plot.water > 0 ? 1 : 0.2));
            plot.water = Math.max(0, plot.water - 0.5);
        }
    });
}, 1000);
