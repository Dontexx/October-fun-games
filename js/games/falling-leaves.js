// Гра 3: Falling Leaves
function initializeFallingLeaves() {
    const gameContent = document.getElementById('game3Content');
    
    gameContent.innerHTML = `
        <div class="level-progress">
            <h3>Рівень <span id="currentLevel">1</span> з 3 / Level <span id="currentLevelEn">1</span> of 3</h3>
            <div class="stars">
                <span class="star"><i class="far fa-star"></i></span>
                <span class="star"><i class="far fa-star"></i></span>
                <span class="star"><i class="far fa-star"></i></span>
            </div>
        </div>
        
        <div class="level-selector" style="display: flex; justify-content: center; gap: 20px; margin: 20px;">
            <button class="level-btn active" onclick="changeLeavesLevel(1)">🍂 Рівень 1 / Level 1</button>
            <button class="level-btn" onclick="changeLeavesLevel(2)">🍁 Рівень 2 / Level 2</button>
            <button class="level-btn" onclick="changeLeavesLevel(3)">🍃 Рівень 3 / Level 3</button>
        </div>
        
        <div style="display: flex; justify-content: space-between; align-items: center; margin: 20px 40px; flex-wrap: wrap;">
            <div style="font-size: 1.3rem; color: #FF5722; display: flex; align-items: center; gap: 10px;">
                <span></span>
                <span id="targetDisplay">Збери: 3 помаранчевих / Collect: 3 orange</span>
            </div>
            <div style="display: flex; gap: 30px;">
                <div style="font-size: 1.3rem; color: #4CAF50;">
                    ✅ Правильно / Correct: <span id="correctCount">0</span>
                </div>
                <div style="font-size: 1.3rem; color: #f44336;">
                    ❌ Помилок / Mistakes: <span id="mistakeCount">0</span>
                </div>
            </div>
        </div>
        
        <div class="song-container" style="text-align: center; max-width: 1000px; margin: 0 auto;">
            <!-- ДЕРЕВО З ЛИСТЯМ -->
            <div id="tree" style="margin: 20px auto; position: relative; width: 600px; height: 500px; background: linear-gradient(to bottom, #87CEEB 0%, #E0F7FA 70%, #8D6E63 100%); border-radius: 20px; overflow: hidden; box-shadow: 0 10px 20px rgba(0,0,0,0.2);">
                
                <!-- Стовбур -->
                <div style="position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 80px; height: 150px; background: #795548; border-radius: 20px 20px 0 0; box-shadow: 0 5px 0 #5D4037;"></div>
                
                <!-- Гілки -->
                <div style="position: absolute; bottom: 120px; left: 45%; width: 30px; height: 100px; background: #795548; transform: rotate(-30deg); border-radius: 10px;"></div>
                <div style="position: absolute; bottom: 120px; right: 45%; width: 30px; height: 100px; background: #795548; transform: rotate(30deg); border-radius: 10px;"></div>
                <div style="position: absolute; bottom: 180px; left: 40%; width: 25px; height: 80px; background: #795548; transform: rotate(-45deg); border-radius: 10px;"></div>
                <div style="position: absolute; bottom: 180px; right: 40%; width: 25px; height: 80px; background: #795548; transform: rotate(45deg); border-radius: 10px;"></div>
                
                <!-- Контейнер для листя -->
                <div id="leavesContainer" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;">
                    <!-- Листя буде додано динамічно -->
                </div>
            </div>
            
            <!-- КНОПКИ КЕРУВАННЯ -->
            <div class="controls" style="margin: 30px; display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
                <button class="action-btn" id="startGameBtn" style="background: #4CAF50; padding: 15px 30px; font-size: 1.2rem;">
                    <i class="fas fa-play"></i> Почати / Start
                </button>
                <button class="action-btn" onclick="resetLeavesGame()" style="background: #FF9800; padding: 15px 30px; font-size: 1.2rem;">
                    <i class="fas fa-redo"></i> Заново / Reset
                </button>
                <button class="action-btn" onclick="nextLeavesLevel()" style="background: #2196F3; padding: 15px 30px; font-size: 1.2rem;">
                    <i class="fas fa-forward"></i> Наступний / Next
                </button>
            </div>
            
            <!-- ІНСТРУКЦІЇ ТА ЗАВДАННЯ -->
            <div id="instructionBox" style="background: #FFF3E0; padding: 20px; border-radius: 15px; margin: 20px auto; max-width: 800px; border-left: 10px solid #FF9800; text-align: left;">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <span style="font-size: 2rem;">🍂</span>
                    <div>
                        <h4 style="color: #FF5722; margin-bottom: 5px;">Завдання / Task:</h4>
                        <p id="taskDescription" style="font-size: 1.2rem; margin: 0;">Збери 3 помаранчевих листочки. / Collect 3 orange leaves.</p>
                        <p id="hintMessage" style="color: #2196F3; margin-top: 10px; font-size: 1.1rem; display: none;">
                            💡 Підказка / Hint:
                        </p>
                    </div>
                </div>
            </div>
            
            <!-- FEEDBACK -->
            <div id="feedback" style="min-height: 80px; margin: 20px; font-size: 1.3rem; font-weight: bold;"></div>
            
            <!-- ПІСНЯ -->
            <div style="background: #E8EAF6; padding: 20px; border-radius: 15px; margin: 20px;">
                <div style="display: flex; align-items: center; justify-content: center; gap: 20px;">
                    <span style="font-size: 2.5rem;"></span>
                    <div style="text-align: left;">
                        <h4 style="color: #3F51B5; margin-bottom: 10px;">"Falling Leaves" / "Падаюче листя"</h4>
                        <p id="songLyrics" style="font-size: 1.1rem; font-style: italic; color: #555;">
                            Orange leaves are falling down,<br>
                            Falling down, falling down,<br>
                            Orange leaves are falling down,<br>
                            On the ground!
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    setupLeavesGame(1);
}

// Глобальні змінні
let currentLeavesLevel = 1;
let gameActive = false;
let targetColor = '';
let targetCount = 0;
let currentCorrect = 0;
let currentMistakes = 0;
let maxMistakes = 3;
let leavesElements = [];

function setupLeavesGame(level) {
    currentLeavesLevel = level;
    document.getElementById('currentLevel').textContent = level;
    document.getElementById('currentLevelEn').textContent = level;
    
    const leavesContainer = document.getElementById('leavesContainer');
    const taskDescription = document.getElementById('taskDescription');
    const songLyrics = document.getElementById('songLyrics');
    const startGameBtn = document.getElementById('startGameBtn');
    const feedback = document.getElementById('feedback');
    const hintMessage = document.getElementById('hintMessage');
    
    // Очищаємо
    leavesContainer.innerHTML = '';
    feedback.innerHTML = '';
    hintMessage.style.display = 'none';
    
    // Скидаємо змінні
    gameActive = false;
    currentCorrect = 0;
    currentMistakes = 0;
    leavesElements = [];
    
    // Оновлюємо лічильники
    document.getElementById('correctCount').textContent = '0';
    document.getElementById('mistakeCount').textContent = '0';
    
    // Скидаємо зірки
    document.querySelectorAll('.star').forEach(star => {
        star.innerHTML = '<i class="far fa-star"></i>';
        star.classList.remove('active');
    });
    
    // КОНФІГУРАЦІЯ РІВНІВ
    const levels = {
        1: {
            targetColor: 'orange',
            targetColorUk: 'помаранчевий',
            targetColorEn: 'orange',
            targetCount: 3,
            totalLeaves: 8,
            colors: ['orange', 'brown', 'gold'],
            song: `Orange leaves are falling down,<br>Falling down, falling down,<br>Orange leaves are falling down,<br>On the ground!`,
            task: 'Збери 3 помаранчеві листочки',
            taskEn: 'Collect 3 orange leaves'
        },
        2: {
            targetColor: 'brown',
            targetColorUk: 'коричневий',
            targetColorEn: 'brown',
            targetCount: 4,
            totalLeaves: 10,
            colors: ['orange', 'brown', 'gold'],
            song: `Brown leaves are falling down,<br>Falling down, falling down,<br>Brown leaves are falling down,<br>All around!`,
            task: 'Збери 4 коричневі листочки',
            taskEn: 'Collect 4 brown leaves'
        },
        3: {
            targetColor: 'gold',
            targetColorUk: 'золотий',
            targetColorEn: 'gold',
            targetCount: 5,
            totalLeaves: 12,
            colors: ['orange', 'brown', 'gold'],
            song: `Golden leaves are falling down,<br>Falling down, falling down,<br>Golden leaves are falling down,<br>On the ground!`,
            task: 'Збери 5 золотих листочків',
            taskEn: 'Collect 5 golden leaves'
        }
    };
    
    const config = levels[level];
    targetColor = config.targetColor;
    targetCount = config.targetCount;
    
    // Оновлюємо текст
    taskDescription.innerHTML = `${config.task} / ${config.taskEn}`;
    songLyrics.innerHTML = config.song;
    document.getElementById('targetDisplay').innerHTML = `${config.task} / ${config.taskEn}`;
    
    // СТВОРЮЄМО ЛИСТЯ З PNG
    const leafColors = [];
    
    // Додаємо потрібну кількість цільових листочків
    for (let i = 0; i < config.targetCount; i++) {
        leafColors.push(config.targetColor);
    }
    
    // Додаємо решту листя інших кольорів
    const otherColors = config.colors.filter(c => c !== config.targetColor);
    for (let i = 0; i < config.totalLeaves - config.targetCount; i++) {
        const randomColor = otherColors[Math.floor(Math.random() * otherColors.length)];
        leafColors.push(randomColor);
    }
    
    // ПЕРЕМІШУЄМО ЛИСТЯ!
    shuffleArray(leafColors);
    
    // Створюємо листя на дереві
    leafColors.forEach((color, index) => {
        createLeafElement(color, index, leavesContainer);
    });
}

function createLeafElement(color, index, container) {
    const leaf = document.createElement('div');
    leaf.className = `leaf leaf-${color}`;
    leaf.setAttribute('data-color', color);
    leaf.setAttribute('data-collected', 'false');
    leaf.setAttribute('data-id', `leaf-${index}`);
    
    // PNG ЗОБРАЖЕННЯ
    const leafImg = document.createElement('img');
    
    switch(color) {
        case 'orange':
            leafImg.src = 'assets/images/leaves/orange-leaf.png';
            leafImg.alt = 'Orange leaf';
            break;
        case 'brown':
            leafImg.src = 'assets/images/leaves/brown-leaf.png';
            leafImg.alt = 'Brown leaf';
            break;
        case 'gold':
            leafImg.src = 'assets/images/leaves/gold-leaf.png';
            leafImg.alt = 'Gold leaf';
            break;
    }
    
    leafImg.style.width = '60px';
    leafImg.style.height = '60px';
    leafImg.style.objectFit = 'contain';
    leafImg.style.display = 'block';
    leafImg.style.pointerEvents = 'none'; // Щоб клік був по контейнеру
    
    // Випадкове положення на дереві
    const top = Math.random() * 250 + 50;
    const left = Math.random() * 500 + 50;
    const rotation = Math.random() * 360;
    
    leaf.style.cssText = `
        position: absolute;
        top: ${top}px;
        left: ${left}px;
        width: 70px;
        height: 70px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transform: rotate(${rotation}deg);
        transition: all 0.3s ease;
        z-index: ${Math.floor(Math.random() * 10) + 1};
    `;
    
    leaf.appendChild(leafImg);
    container.appendChild(leaf);
    leavesElements.push(leaf);
    
    // Клік по листку
    leaf.addEventListener('click', function() {
        if (!gameActive) {
            showFeedback('info', 'Натисни "Почати" щоб грати! / Press "Start" to play!');
            return;
        }
        
        if (this.getAttribute('data-collected') === 'true') {
            showFeedback('warning', 'Цей листочок вже зібрано! / This leaf is already collected!');
            return;
        }
        
        const leafColor = this.getAttribute('data-color');
        
        if (leafColor === targetColor) {
            // ПРАВИЛЬНИЙ ЛИСТОК!
            collectCorrectLeaf(this);
        } else {
            // НЕПРАВИЛЬНИЙ ЛИСТОК!
            collectWrongLeaf(this);
        }
    });
}

function collectCorrectLeaf(leafElement) {
    // Позначаємо як зібраний
    leafElement.setAttribute('data-collected', 'true');
    
    // Анімація - листок падає
    leafElement.style.transition = 'all 0.5s';
    leafElement.style.transform = 'translateY(100px) rotate(360deg)';
    leafElement.style.opacity = '0';
    
    setTimeout(() => {
        leafElement.style.display = 'none';
    }, 500);
    
    // Збільшуємо лічильник
    currentCorrect++;
    document.getElementById('correctCount').textContent = currentCorrect;
    
    // Звук успіху
    playSound('success');
    
    // Показуємо feedback
    const colorName = getColorName(targetColor);
    showFeedback('success', `✅ Чудово! +1 ${colorName.uk} листок! / Great! +1 ${colorName.en} leaf!`);
    
    // Перевіряємо завершення рівня
    if (currentCorrect >= targetCount) {
        completeLeavesLevel(currentLeavesLevel);
    }
}

function collectWrongLeaf(leafElement) {
    currentMistakes++;
    document.getElementById('mistakeCount').textContent = currentMistakes;
    
    // Анімація помилки
    leafElement.style.animation = 'shake 0.5s';
    setTimeout(() => {
        leafElement.style.animation = '';
    }, 500);
    
    // Звук помилки
    playSound('error');
    
    const leafColor = leafElement.getAttribute('data-color');
    const wrongColor = getColorName(leafColor);
    const targetColorName = getColorName(targetColor);
    
    // Показуємо підказку
    const hintMessage = document.getElementById('hintMessage');
    hintMessage.style.display = 'block';
    hintMessage.innerHTML = `Підказка / Hint: Потрібні <span style="color: ${targetColorName.hex}; font-weight: bold;">${targetColorName.uk}</span> листочки! / You need <span style="font-weight: bold;">${targetColorName.en}</span> leaves!`;
    
    // Feedback про помилку
    showFeedback('error', `Ой! Це ${wrongColor.uk} листок, а потрібен ${targetColorName.uk}! / This is a ${wrongColor.en} leaf, you need ${targetColorName.en}!`);
    
    // Перевіряємо чи не забагато помилок
    if (currentMistakes >= maxMistakes) {
        showFeedback('error', `Забагато помилок! Почни рівень заново. / Too many mistakes! Reset the level.`);
        
        // Робимо кнопку "Заново" більш помітною
        const resetBtn = document.querySelector('button[onclick="resetLeavesGame()"]');
        resetBtn.style.animation = 'pulse 1s infinite';
        resetBtn.style.background = '#f44336';
        
        // Зупиняємо гру
        gameActive = false;
        document.getElementById('startGameBtn').innerHTML = '<i class="fas fa-play"></i> Почати / Start';
    }
}

function showFeedback(type, message) {
    const feedback = document.getElementById('feedback');
    
    const colors = {
        success: '#4CAF50',
        error: '#f44336',
        warning: '#FF9800',
        info: '#2196F3'
    };
    
    feedback.innerHTML = `
        <span style="color: ${colors[type]}; background: ${colors[type]}20; padding: 15px 25px; border-radius: 50px; display: inline-block; border: 2px solid ${colors[type]};">
            ${message}
        </span>
    `;
}

function getColorName(color) {
    const colors = {
        'orange': { uk: 'помаранчевий', en: 'orange', hex: '#FF9800' },
        'brown': { uk: 'коричневий', en: 'brown', hex: '#795548' },
        'gold': { uk: 'золотий', en: 'gold', hex: '#FFD700' }
    };
    return colors[color] || { uk: color, en: color, hex: '#999' };
}

function completeLeavesLevel(level) {
    // Зупиняємо гру
    gameActive = false;
    document.getElementById('startGameBtn').innerHTML = '<i class="fas fa-play"></i> Почати / Start';
    
    // Оновлюємо зірки
    const stars = document.querySelectorAll('.star');
    let starsEarned = 3;
    
    if (currentMistakes > 2) starsEarned = 1;
    else if (currentMistakes > 1) starsEarned = 2;
    
    stars.forEach((star, index) => {
        if (index < starsEarned) {
            star.innerHTML = '<i class="fas fa-star"></i>';
            star.classList.add('active');
        }
    });
    
    // Показуємо вітання
    const levelNames = {1: 'перший', 2: 'другий', 3: 'третій'};
    const levelNamesEn = {1: 'first', 2: 'second', 3: 'third'};
    
    showFeedback('success', `
        ВІТАЄМО! Рівень ${level} (${levelNames[level]}) пройдено!<br>
        CONGRATULATIONS! Level ${level} (${levelNamesEn[level]}) complete!<br>
        ✅ Правильно: ${currentCorrect} | ❌ Помилок: ${currentMistakes}
    `);
    
    playSound('celebration');
    
    // Якщо це останній рівень
    if (level === 3) {
        setTimeout(() => {
            if (typeof completeGame === 'function') {
                completeGame(3, starsEarned);
            }
        }, 2000);
    }
}

function startLeavesGame() {
    gameActive = true;
    const startBtn = document.getElementById('startGameBtn');
    startBtn.innerHTML = '<i class="fas fa-pause"></i> Гра йде... / Playing...';
    startBtn.style.background = '#f44336';
    
    // Ховаємо підказку
    document.getElementById('hintMessage').style.display = 'none';
    
    // Скидаємо анімацію кнопки reset
    const resetBtn = document.querySelector('button[onclick="resetLeavesGame()"]');
    resetBtn.style.animation = '';
    resetBtn.style.background = '#FF9800';
    
    showFeedback('info', '🎵 Гра почалась! Збирай потрібні листочки! / Game started! Collect the right leaves!');
}

function resetLeavesGame() {
    // Скидаємо всі змінні
    gameActive = false;
    currentCorrect = 0;
    currentMistakes = 0;
    
    // Оновлюємо лічильники
    document.getElementById('correctCount').textContent = '0';
    document.getElementById('mistakeCount').textContent = '0';
    
    // Ховаємо підказку
    document.getElementById('hintMessage').style.display = 'none';
    
    // Скидаємо кнопки
    const startBtn = document.getElementById('startGameBtn');
    startBtn.innerHTML = '<i class="fas fa-play"></i> Почати / Start';
    startBtn.style.background = '#4CAF50';
    
    const resetBtn = document.querySelector('button[onclick="resetLeavesGame()"]');
    resetBtn.style.animation = '';
    resetBtn.style.background = '#FF9800';
    
    // Перезавантажуємо рівень
    setupLeavesGame(currentLeavesLevel);
    
    showFeedback('info', '🔄 Рівень скинуто! Почни заново. / Level reset! Start again.');
}

function changeLeavesLevel(level) {
    // Оновлюємо активну кнопку
    document.querySelectorAll('.level-selector .level-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.level-selector .level-btn')[level - 1].classList.add('active');
    
    // Скидаємо гру
    gameActive = false;
    currentCorrect = 0;
    currentMistakes = 0;
    
    // Завантажуємо новий рівень
    setupLeavesGame(level);
}

function nextLeavesLevel() {
    if (currentLeavesLevel < 3) {
        changeLeavesLevel(currentLeavesLevel + 1);
    } else {
        showFeedback('success', 'Вітаємо! Ти пройшов усі рівні! / Congratulations! You completed all levels!');
    }
}

// Додаємо анімацію для помилок
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0% { transform: translateX(0) rotate(var(--rotation)); }
        25% { transform: translateX(-10px) rotate(var(--rotation)); }
        50% { transform: translateX(10px) rotate(var(--rotation)); }
        75% { transform: translateX(-5px) rotate(var(--rotation)); }
        100% { transform: translateX(0) rotate(var(--rotation)); }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    
    .leaf {
        --rotation: ${Math.random() * 360}deg;
    }
`;
document.head.appendChild(style);

// Додаємо обробник для кнопки старту
document.addEventListener('click', function(e) {
    if (e.target.id === 'startGameBtn' || e.target.closest('#startGameBtn')) {
        startLeavesGame();
    }
});