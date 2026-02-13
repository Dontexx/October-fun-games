// Гра 7: Rake the Leaves!
function initializeRakeLeaves() {
    const gameContent = document.getElementById('game7Content');
    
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
            <button class="level-btn active" onclick="changeRakeLevel(1)">Рівень 1 / Level 1</button>
            <button class="level-btn" onclick="changeRakeLevel(2)">Рівень 2 / Level 2</button>
            <button class="level-btn" onclick="changeRakeLevel(3)">Рівень 3 / Level 3</button>
        </div>
        
        <div style="display: flex; justify-content: space-between; align-items: center; margin: 20px 40px; flex-wrap: wrap; background: #FFF3E0; padding: 15px 25px; border-radius: 50px;">
            <div style="display: flex; align-items: center; gap: 20px; flex-wrap: wrap;">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 1.8rem;"></span>
                    <span id="targetDisplay" style="font-size: 1.3rem; font-weight: bold; color: #FF5722;">Збери: 5 помаранчевих</span>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 1.8rem;">⏱️</span>
                    <span id="timerDisplay" style="font-size: 1.3rem; font-weight: bold; color: #2196F3;">60с</span>
                </div>
            </div>
            <div style="display: flex; gap: 30px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-size: 1.5rem;">✅</span>
                    <span style="font-size: 1.3rem; color: #4CAF50;">
                        <span id="correctCount">0</span>/<span id="targetCount">5</span>
                    </span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-size: 1.5rem;">❌</span>
                    <span style="font-size: 1.3rem; color: #f44336;">
                        <span id="mistakeCount">0</span>/<span id="maxMistakes">5</span>
                    </span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-size: 1.5rem;">🍂</span>
                    <span style="font-size: 1.3rem; color: #795548;">
                        <span id="leavesOnGround">0</span> на землі
                    </span>
                </div>
            </div>
        </div>
        
        <!-- ІГРОВЕ ПОЛЕ -->
        <div id="gameArea" style="position: relative; width: 900px; height: 500px; margin: 30px auto; background: linear-gradient(to bottom, #87CEEB 0%, #E0F7FA 30%, #8BC34A 100%); border-radius: 30px; overflow: hidden; box-shadow: 0 15px 30px rgba(0,0,0,0.2); border: 5px solid #FF9800; user-select: none; -webkit-user-select: none;">
            
            <!-- Небо - хмарки -->
            <div style="position: absolute; top: 20px; left: 50px; width: 80px; height: 40px; background: white; border-radius: 50px; opacity: 0.8; pointer-events: none;"></div>
            <div style="position: absolute; top: 50px; left: 200px; width: 120px; height: 50px; background: white; border-radius: 50px; opacity: 0.7; pointer-events: none;"></div>
            <div style="position: absolute; top: 30px; left: 400px; width: 100px; height: 45px; background: white; border-radius: 50px; opacity: 0.6; pointer-events: none;"></div>
            
            <!-- Трава -->
            <div style="position: absolute; bottom: 0; width: 100%; height: 150px; background: linear-gradient(to bottom, #8BC34A, #4CAF50); pointer-events: none;"></div>
            
            <!-- КОНТЕЙНЕР ДЛЯ ЛИСТЯ ЩО ПАДАЄ -->
            <div id="fallingLeavesContainer" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none;">
                <!-- Листя буде падати тут -->
            </div>
            
            <!-- КОНТЕЙНЕР ДЛЯ ЛИСТЯ НА ЗЕМЛІ -->
            <div id="groundLeavesContainer" style="position: absolute; bottom: 0; left: 0; width: 100%; height: 150px; pointer-events: none;">
                <!-- Листя на землі -->
            </div>
            
            <!-- ГРАБЛІ -->
            <div id="rake" style="position: absolute; bottom: 100px; left: 50%; transform: translateX(-50%); width: 100px; height: 80px; z-index: 1000; pointer-events: auto; cursor: none; transition: left 0.03s linear, top 0.03s linear; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; outline: none;">
                <img id="rakeImage" src="assets/images/rake.png" alt="rake" draggable="false" style="width: 100%; height: 100%; object-fit: contain; pointer-events: none; user-select: none; -webkit-user-drag: none; outline: none; border: none;">
            </div>
            
            <!-- КУРСОР-ПРИЦІЛ -->
            <div id="customCursor" style="position: absolute; width: 100px; height: 80px; pointer-events: none; z-index: 1001; display: none; opacity: 0.5;">
                <img src="assets/images/rake.png" draggable="false" style="width: 100%; height: 100%; object-fit: contain; pointer-events: none; opacity: 0.5;">
            </div>
            
            <!-- КОШИК ДЛЯ ЛИСТЯ -->
            <div style="position: absolute; bottom: 20px; right: 20px; width: 100px; height: 80px; z-index: 50; display: flex; flex-direction: column; align-items: center; pointer-events: none;">
                <div style="font-size: 2.5rem;">🧺</div>
                <div style="background: #8D6E63; width: 80px; height: 40px; border-radius: 0 0 20px 20px; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">
                    <span id="basketCount">0</span>
                </div>
            </div>
            
            <!-- ВІТЕР (КНОПКА ДЛЯ ОЧИЩЕННЯ) -->
            <div id="windButton" style="position: absolute; top: 20px; right: 20px; width: 60px; height: 60px; background: rgba(33, 150, 243, 0.8); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; cursor: pointer; z-index: 2000; box-shadow: 0 4px 8px rgba(0,0,0,0.2); border: 3px solid white; pointer-events: auto; transition: all 0.2s;">
                💨
            </div>
        </div>
        
        <!-- КНОПКИ КЕРУВАННЯ -->
        <div class="controls" style="margin: 30px; display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
            <button class="action-btn" id="startRakeBtn" style="background: #4CAF50; padding: 18px 35px; font-size: 1.3rem;">
                <i class="fas fa-play"></i> Почати гру / Start Game
            </button>
            <button class="action-btn" onclick="resetRakeGame()" style="background: #FF9800; padding: 18px 35px; font-size: 1.3rem;">
                <i class="fas fa-redo"></i> Заново / Reset
            </button>
            <button class="action-btn" onclick="nextRakeLevel()" style="background: #2196F3; padding: 18px 35px; font-size: 1.3rem;">
                <i class="fas fa-forward"></i> Наступний / Next
            </button>
        </div>
        
        <!-- ІНСТРУКЦІЇ ТА ЗАВДАННЯ -->
        <div id="instructionBox" style="background: linear-gradient(135deg, #FFF9C4, #FFE082); padding: 25px; border-radius: 20px; margin: 20px auto; max-width: 900px; border-left: 15px solid #FF9800; box-shadow: 0 8px 16px rgba(0,0,0,0.1);">
            <div style="display: flex; align-items: center; gap: 20px;">
                <span style="font-size: 3rem;">🍂</span>
                <div style="flex: 1;">
                    <h3 style="color: #FF5722; margin-bottom: 10px; font-size: 1.8rem;">🍁 Завдання / Task:</h3>
                    <p id="taskDescription" style="font-size: 1.4rem; margin: 0; font-weight: bold;">Збери 5 помаранчевих листочків граблями!</p>
                    <p id="hintMessage" style="color: #2196F3; margin-top: 15px; font-size: 1.2rem; background: rgba(33, 150, 243, 0.1); padding: 10px; border-radius: 10px; display: none;">
                        💡 Підказка / Hint:
                    </p>
                    <p style="color: #795548; margin-top: 10px; font-size: 1.1rem;">
                        💨 Натисни на хмарку щоб викликати вітер і прибрати зайве листя!
                    </p>
                </div>
            </div>
        </div>
        
        <!-- FEEDBACK -->
        <div id="feedback" style="min-height: 80px; margin: 20px auto; font-size: 1.4rem; font-weight: bold; text-align: center; max-width: 900px;"></div>
    `;
    
    setupRakeGame(1);
}

// Глобальні змінні
let currentRakeLevel = 1;
let rakeGameActive = false;
let rakeTargetColor = '';
let rakeTargetCount = 0;
let rakeCurrentCorrect = 0;
let rakeCurrentMistakes = 0;
let rakeMaxMistakes = 5;
let rakeTimer = null;
let rakeTimeLeft = 0;
let rakeAnimationFrame = null;
let rakeLeaves = [];
let groundLeaves = [];
let isRakeDragging = false;
let collisionCooldown = false;
let lastCollisionTime = 0;
let groundLeafLimit = 15; // Максимум листя на землі

function setupRakeGame(level) {
    currentRakeLevel = level;
    document.getElementById('currentLevel').textContent = level;
    document.getElementById('currentLevelEn').textContent = level;
    
    const fallingContainer = document.getElementById('fallingLeavesContainer');
    const groundContainer = document.getElementById('groundLeavesContainer');
    const taskDescription = document.getElementById('taskDescription');
    const targetDisplay = document.getElementById('targetDisplay');
    const startBtn = document.getElementById('startRakeBtn');
    const feedback = document.getElementById('feedback');
    const hintMessage = document.getElementById('hintMessage');
    const windButton = document.getElementById('windButton');
    
    // Очищаємо
    fallingContainer.innerHTML = '';
    groundContainer.innerHTML = '';
    feedback.innerHTML = '';
    hintMessage.style.display = 'none';
    
    // Скидаємо змінні
    rakeGameActive = false;
    rakeCurrentCorrect = 0;
    rakeCurrentMistakes = 0;
    rakeLeaves = [];
    groundLeaves = [];
    isRakeDragging = false;
    collisionCooldown = false;
    
    // Зупиняємо таймер та анімацію
    if (rakeTimer) clearInterval(rakeTimer);
    if (rakeAnimationFrame) cancelAnimationFrame(rakeAnimationFrame);
    
    // Скидаємо лічильники
    document.getElementById('correctCount').textContent = '0';
    document.getElementById('mistakeCount').textContent = '0';
    document.getElementById('basketCount').textContent = '0';
    document.getElementById('leavesOnGround').textContent = '0';
    document.getElementById('maxMistakes').textContent = rakeMaxMistakes;
    
    // Скидаємо зірки
    document.querySelectorAll('.star').forEach(star => {
        star.innerHTML = '<i class="far fa-star"></i>';
        star.classList.remove('active');
    });
    
    // Скидаємо кнопки
    startBtn.innerHTML = '<i class="fas fa-play"></i>Почати гру / Start Game';
    startBtn.style.background = '#4CAF50';
    startBtn.disabled = false;
    
    // КОНФІГУРАЦІЯ РІВНІВ
    const levels = {
        1: {
            targetColor: 'orange',
            targetColorUk: 'помаранчевий',
            targetColorEn: 'orange',
            targetCount: 5,
            timeLimit: 60,
            leafSpeed: 1.2,
            leafFrequency: 1200,
            maxGroundLeaves: 12,
            colors: ['orange', 'brown', 'gold'],
            task: 'Збери 5 помаранчевих листочків граблями!',
            taskEn: 'Collect 5 orange leaves with the rake!'
        },
        2: {
            targetColor: 'brown',
            targetColorUk: 'коричневий',
            targetColorEn: 'brown',
            targetCount: 8,
            timeLimit: 60,
            leafSpeed: 1.5,
            leafFrequency: 1000,
            maxGroundLeaves: 15,
            colors: ['orange', 'brown', 'gold'],
            task: 'Збери 8 коричневих листочків граблями!',
            taskEn: 'Collect 8 brown leaves with the rake!'
        },
        3: {
            targetColor: 'gold',
            targetColorUk: 'золотий',
            targetColorEn: 'gold',
            targetCount: 12,
            timeLimit: 60,
            leafSpeed: 1.8,
            leafFrequency: 800,
            maxGroundLeaves: 18,
            colors: ['orange', 'brown', 'gold'],
            task: 'Збери 12 золотих листочків граблями!',
            taskEn: 'Collect 12 golden leaves with the rake!'
        }
    };
    
    const config = levels[level];
    rakeTargetColor = config.targetColor;
    rakeTargetCount = config.targetCount;
    rakeTimeLeft = config.timeLimit;
    groundLeafLimit = config.maxGroundLeaves;
    
    // Оновлюємо текст
    document.getElementById('targetCount').textContent = rakeTargetCount;
    document.getElementById('timerDisplay').textContent = `${rakeTimeLeft}с`;
    taskDescription.innerHTML = `${config.task}<br><span style="font-size: 1rem; color: #666;">${config.taskEn}</span>`;
    targetDisplay.innerHTML = `${config.targetCount} ${config.targetColorUk} / ${config.targetCount} ${config.targetColorEn}`;
    
    // Встановлюємо PNG граблів
    const rakeImage = document.getElementById('rakeImage');
    rakeImage.src = 'assets/images/rake.png';
    
    // Позиціонуємо граблі по центру
    const rake = document.getElementById('rake');
    const gameArea = document.getElementById('gameArea');
    rake.style.left = `${gameArea.offsetWidth / 2 - 50}px`;
    rake.style.top = `${gameArea.offsetHeight - 150}px`;
    
    // Вимкнути виділення
    disableSelection(document.getElementById('gameArea'));
    
    // Додаємо обробники подій
    setupRakeControls();
    
    // Додаємо обробник для кнопки вітру
    windButton.onclick = function() {
        if (rakeGameActive) {
            clearGroundLeaves();
            showRakeFeedback('info', '💨 Вітер прибрав зайве листя! / Wind cleared excess leaves!');
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
            playSound('click');
        } else {
            showRakeFeedback('warning', '⚠️ Спочатку почни гру! / Start the game first!');
        }
    };
}

function disableSelection(element) {
    element.style.userSelect = 'none';
    element.style.webkitUserSelect = 'none';
    element.style.msUserSelect = 'none';
    element.style.mozUserSelect = 'none';
}

function setupRakeControls() {
    const gameArea = document.getElementById('gameArea');
    const rake = document.getElementById('rake');
    const customCursor = document.getElementById('customCursor');
    
    gameArea.addEventListener('mouseenter', function() {
        if (rakeGameActive) {
            this.style.cursor = 'none';
            customCursor.style.display = 'block';
        }
    });
    
    gameArea.addEventListener('mouseleave', function() {
        this.style.cursor = 'default';
        customCursor.style.display = 'none';
        isRakeDragging = false;
    });
    
    // ПЛАВНИЙ РУХ МИШІ
    gameArea.addEventListener('mousemove', function(e) {
        if (!rakeGameActive) return;
        
        const rect = this.getBoundingClientRect();
        let x = e.clientX - rect.left - rake.offsetWidth / 2;
        let y = e.clientY - rect.top - rake.offsetHeight / 2;
        
        // Обмеження руху
        x = Math.max(20, Math.min(x, rect.width - rake.offsetWidth - 20));
        y = Math.max(rect.height - 200, Math.min(y, rect.height - rake.offsetHeight - 20));
        
        // Дуже плавний рух
        rake.style.left = `${x}px`;
        rake.style.top = `${y}px`;
        
        customCursor.style.left = `${x}px`;
        customCursor.style.top = `${y}px`;
        customCursor.style.display = 'block';
        
        // Перевірка зіткнень
        if (rakeGameActive) {
            checkRakeCollisions();
        }
    });
    
    // Забороняємо перетягування
    rake.ondragstart = function() { return false; };
    rake.ondrag = function() { return false; };
    rake.ondragend = function() { return false; };
}

function startRakeGame() {
    if (rakeGameActive) return;
    
    rakeGameActive = true;
    const startBtn = document.getElementById('startRakeBtn');
    startBtn.innerHTML = '<i class="fas fa-pause"></i> 🍃 Гра йде... / Playing...';
    startBtn.style.background = '#f44336';
    
    // Скидаємо лічильники
    rakeCurrentCorrect = 0;
    rakeCurrentMistakes = 0;
    document.getElementById('correctCount').textContent = '0';
    document.getElementById('mistakeCount').textContent = '0';
    document.getElementById('basketCount').textContent = '0';
    document.getElementById('leavesOnGround').textContent = '0';
    
    // Очищаємо листя
    document.getElementById('fallingLeavesContainer').innerHTML = '';
    document.getElementById('groundLeavesContainer').innerHTML = '';
    rakeLeaves = [];
    groundLeaves = [];
    
    // Ховаємо підказку
    document.getElementById('hintMessage').style.display = 'none';
    
    // Запускаємо таймер
    startRakeTimer();
    
    // Запускаємо генерацію листя
    startLeafGeneration();
    
    // Показуємо кастомний курсор
    document.getElementById('customCursor').style.display = 'block';
    document.getElementById('gameArea').style.cursor = 'none';
    
    showRakeFeedback('success', '🍂 Гра почалась! Збирай ТІЛЬКИ потрібні листочки! / Collect ONLY the right leaves!');
}

function startRakeTimer() {
    const timerDisplay = document.getElementById('timerDisplay');
    let timeLeft = rakeTimeLeft;
    
    rakeTimer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = `${timeLeft}с`;
        
        if (timeLeft <= 10) {
            timerDisplay.style.color = '#f44336';
            timerDisplay.style.fontWeight = 'bold';
        }
        
        if (timeLeft <= 0) {
            endRakeGame('timeout');
        }
    }, 1000);
}

function startLeafGeneration() {
    const levels = {
        1: { frequency: 1200, speed: 1.2 },
        2: { frequency: 1000, speed: 1.5 },
        3: { frequency: 800, speed: 1.8 }
    };
    
    const config = levels[currentRakeLevel];
    
    function generateLeaf() {
        if (!rakeGameActive) return;
        
        const fallingContainer = document.getElementById('fallingLeavesContainer');
        
        // Вибір кольору листка
        const colors = ['orange', 'brown', 'gold'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Створюємо листок
        const leaf = document.createElement('div');
        leaf.className = `falling-leaf leaf-${randomColor}`;
        leaf.setAttribute('data-color', randomColor);
        leaf.setAttribute('data-collected', 'false');
        
        // PNG зображення листка
        const leafImg = document.createElement('img');
        
        switch(randomColor) {
            case 'orange':
                leafImg.src = 'assets/images/leaves/orange-leaf.png';
                break;
            case 'brown':
                leafImg.src = 'assets/images/leaves/brown-leaf.png';
                break;
            case 'gold':
                leafImg.src = 'assets/images/leaves/gold-leaf.png';
                break;
        }
        
        leafImg.style.width = '40px';
        leafImg.style.height = '40px';
        leafImg.style.objectFit = 'contain';
        leafImg.style.pointerEvents = 'none';
        leafImg.draggable = false;
        
        // Випадкова початкова позиція
        const startX = Math.random() * (fallingContainer.offsetWidth - 60);
        const rotation = Math.random() * 360;
        
        leaf.style.cssText = `
            position: absolute;
            top: -50px;
            left: ${startX}px;
            width: 45px;
            height: 45px;
            display: flex;
            align-items: center;
            justify-content: center;
            transform: rotate(${rotation}deg);
            transition: top 0.05s linear;
            pointer-events: none;
            z-index: ${Math.floor(Math.random() * 20) + 10};
        `;
        
        leaf.appendChild(leafImg);
        fallingContainer.appendChild(leaf);
        
        // Додаємо до масиву листя
        const leafData = {
            element: leaf,
            y: -50,
            speed: config.speed + Math.random() * 0.8,
            x: startX,
            color: randomColor
        };
        
        rakeLeaves.push(leafData);
        
        // Рекурсивна генерація
        setTimeout(generateLeaf, config.frequency + Math.random() * 400);
    }
    
    generateLeaf();
    
    // Запускаємо анімацію падіння
    function animateLeaves() {
        if (!rakeGameActive) {
            rakeAnimationFrame = requestAnimationFrame(animateLeaves);
            return;
        }
        
        const fallingContainer = document.getElementById('fallingLeavesContainer');
        const gameArea = document.getElementById('gameArea');
        
        for (let i = rakeLeaves.length - 1; i >= 0; i--) {
            const leaf = rakeLeaves[i];
            leaf.y += leaf.speed;
            
            // Перевіряємо чи листок впав на землю
            if (leaf.y >= gameArea.offsetHeight - 170) {
                const leafElement = leaf.element;
                if (leafElement.parentNode) {
                    fallingContainer.removeChild(leafElement);
                }
                rakeLeaves.splice(i, 1);
                
                // Додаємо на землю ТІЛЬКИ якщо не перевищено ліміт
                if (groundLeaves.length < groundLeafLimit) {
                    addLeafToGround(leafElement, leaf.color, leaf.x);
                }
            } else {
                leaf.element.style.top = `${leaf.y}px`;
            }
        }
        
        rakeAnimationFrame = requestAnimationFrame(animateLeaves);
    }
    
    animateLeaves();
}

function addLeafToGround(leafElement, color, x) {
    const groundContainer = document.getElementById('groundLeavesContainer');
    
    // Якщо вже є максимум листя на землі - не додаємо нове
    if (groundLeaves.length >= groundLeafLimit) {
        return;
    }
    
    leafElement.style.top = `${Math.random() * 100 + 20}px`;
    leafElement.style.left = `${Math.max(20, Math.min(x, groundContainer.offsetWidth - 60))}px`;
    leafElement.style.transform = `rotate(${Math.random() * 360}deg)`;
    leafElement.setAttribute('data-on-ground', 'true');
    leafElement.style.pointerEvents = 'none';
    
    groundContainer.appendChild(leafElement);
    
    groundLeaves.push({
        element: leafElement,
        x: parseFloat(leafElement.style.left),
        y: parseFloat(leafElement.style.top),
        color: color,
        collected: false,
        age: 0
    });
    
    document.getElementById('leavesOnGround').textContent = groundLeaves.length;
}

function clearGroundLeaves() {
    const groundContainer = document.getElementById('groundLeavesContainer');
    const leavesToRemove = [];
    
    // Видаляємо всі НЕПОТРІБНІ листочки (не цільового кольору)
    for (let i = groundLeaves.length - 1; i >= 0; i--) {
        const leaf = groundLeaves[i];
        if (leaf.color !== rakeTargetColor && !leaf.collected) {
            leavesToRemove.push(leaf);
            groundLeaves.splice(i, 1);
        }
    }
    
    // Видаляємо з DOM
    leavesToRemove.forEach(leaf => {
        if (leaf.element.parentNode) {
            leaf.element.parentNode.removeChild(leaf.element);
        }
    });
    
    // Якщо все ще забагато листя - видаляємо найстаріше
    while (groundLeaves.length > groundLeafLimit - 3) {
        const oldestLeaf = groundLeaves[0];
        if (oldestLeaf && !oldestLeaf.collected) {
            if (oldestLeaf.element.parentNode) {
                oldestLeaf.element.parentNode.removeChild(oldestLeaf.element);
            }
            groundLeaves.shift();
        } else {
            break;
        }
    }
    
    document.getElementById('leavesOnGround').textContent = groundLeaves.length;
    showRakeFeedback('info', `💨 Вітер прибрав ${leavesToRemove.length} листочків! / Wind cleared ${leavesToRemove.length} leaves!`);
}

function checkRakeCollisions() {
    if (!rakeGameActive) return;
    
    const now = Date.now();
    if (now - lastCollisionTime < 250) return;
    lastCollisionTime = now;
    
    const rake = document.getElementById('rake');
    const rakeRect = rake.getBoundingClientRect();
    
    // Розширена зона для збирання
    const expandedRakeRect = {
        left: rakeRect.left - 20,
        right: rakeRect.right + 20,
        top: rakeRect.top - 20,
        bottom: rakeRect.bottom + 20
    };
    
    // Шукаємо найближчий листок
    let closestLeaf = null;
    let closestDistance = Infinity;
    
    for (let i = 0; i < groundLeaves.length; i++) {
        const leaf = groundLeaves[i];
        if (leaf.collected) continue;
        
        const leafRect = leaf.element.getBoundingClientRect();
        const leafCenterX = (leafRect.left + leafRect.right) / 2;
        const leafCenterY = (leafRect.top + leafRect.bottom) / 2;
        const rakeCenterX = (rakeRect.left + rakeRect.right) / 2;
        const rakeCenterY = (rakeRect.top + rakeRect.bottom) / 2;
        
        const distance = Math.sqrt(
            Math.pow(leafCenterX - rakeCenterX, 2) + 
            Math.pow(leafCenterY - rakeCenterY, 2)
        );
        
        if (distance < 70 && distance < closestDistance) {
            closestDistance = distance;
            closestLeaf = { leaf, index: i };
        }
    }
    
    if (closestLeaf) {
        collectLeaf(closestLeaf.leaf, closestLeaf.index);
    }
}

function collectLeaf(leaf, index) {
    const leafColor = leaf.color;
    
    if (leaf.collected) return;
    leaf.collected = true;
    
    if (leafColor === rakeTargetColor) {
        // ПРАВИЛЬНИЙ ЛИСТОК!
        rakeCurrentCorrect++;
        document.getElementById('correctCount').textContent = rakeCurrentCorrect;
        document.getElementById('basketCount').textContent = rakeCurrentCorrect;
        
        // Анімація зникнення
        leaf.element.style.transition = 'all 0.2s';
        leaf.element.style.transform = 'scale(0) rotate(720deg)';
        leaf.element.style.opacity = '0';
        
        setTimeout(() => {
            if (leaf.element.parentNode) {
                leaf.element.parentNode.removeChild(leaf.element);
            }
        }, 200);
        
        groundLeaves.splice(index, 1);
        document.getElementById('leavesOnGround').textContent = groundLeaves.length;
        
        playSound('success');
        showRakeFeedback('success', `✅ +1 ${getColorName(rakeTargetColor).uk}! (${rakeCurrentCorrect}/${rakeTargetCount})`);
        
        if (rakeCurrentCorrect >= rakeTargetCount) {
            completeRakeLevel(currentRakeLevel);
        }
    } else {
        // НЕПРАВИЛЬНИЙ ЛИСТОК
        rakeCurrentMistakes++;
        document.getElementById('mistakeCount').textContent = rakeCurrentMistakes;
        
        // Анімація трясіння
        leaf.element.style.animation = 'shakeGround 0.3s';
        setTimeout(() => {
            leaf.element.style.animation = '';
        }, 300);
        
        playSound('error');
        
        const wrongColor = getColorName(leafColor);
        const targetColorName = getColorName(rakeTargetColor);
        
        const hintMessage = document.getElementById('hintMessage');
        hintMessage.style.display = 'block';
        hintMessage.innerHTML = `💡 Підказка / Hint: Збирай ТІЛЬКИ <span style="color: ${targetColorName.hex}; font-weight: bold;">${targetColorName.uk}</span> листочки! / Collect ONLY <span style="font-weight: bold;">${targetColorName.en}</span> leaves!`;
        
        showRakeFeedback('error', `❌ ${wrongColor.uk}! (${rakeCurrentMistakes}/${rakeMaxMistakes})`);
        
        if (rakeCurrentMistakes >= rakeMaxMistakes) {
            endRakeGame('mistakes');
        }
    }
}

function endRakeGame(reason) {
    rakeGameActive = false;
    isRakeDragging = false;
    
    if (rakeTimer) clearInterval(rakeTimer);
    if (rakeAnimationFrame) cancelAnimationFrame(rakeAnimationFrame);
    
    const startBtn = document.getElementById('startRakeBtn');
    startBtn.innerHTML = '<i class="fas fa-play"></i> 🍂 Почати гру / Start Game';
    startBtn.style.background = '#4CAF50';
    
    const gameArea = document.getElementById('gameArea');
    gameArea.style.cursor = 'default';
    document.getElementById('customCursor').style.display = 'none';
    
    if (reason === 'timeout') {
        showRakeFeedback('error', '⏰ Час вийшов! Натисни "Заново". / Time\'s up! Press "Reset".');
    } else if (reason === 'mistakes') {
        showRakeFeedback('error', `⚠️ ${rakeMaxMistakes} помилок! Натисни "Заново". / ${rakeMaxMistakes} mistakes! Press "Reset".`);
        
        const resetBtn = document.querySelector('button[onclick="resetRakeGame()"]');
        resetBtn.style.animation = 'pulse 1s infinite';
        resetBtn.style.background = '#f44336';
    }
}

function completeRakeLevel(level) {
    rakeGameActive = false;
    isRakeDragging = false;
    
    if (rakeTimer) clearInterval(rakeTimer);
    if (rakeAnimationFrame) cancelAnimationFrame(rakeAnimationFrame);
    
    const startBtn = document.getElementById('startRakeBtn');
    startBtn.innerHTML = '<i class="fas fa-play"></i> 🍂 Почати гру / Start Game';
    startBtn.style.background = '#4CAF50';
    
    const gameArea = document.getElementById('gameArea');
    gameArea.style.cursor = 'default';
    document.getElementById('customCursor').style.display = 'none';
    
    // Оновлюємо зірки
    const stars = document.querySelectorAll('.star');
    let starsEarned = 3;
    
    if (rakeCurrentMistakes > 3) starsEarned = 1;
    else if (rakeCurrentMistakes > 1) starsEarned = 2;
    
    stars.forEach((star, index) => {
        if (index < starsEarned) {
            star.innerHTML = '<i class="fas fa-star"></i>';
            star.classList.add('active');
        }
    });
    
    const levelNames = {1: 'перший', 2: 'другий', 3: 'третій'};
    const levelNamesEn = {1: 'first', 2: 'second', 3: 'third'};
    
    showRakeFeedback('success', `
        Рівень ${level} (${levelNames[level]}) пройдено!<br>
        ✅ ${rakeCurrentCorrect} листочків | ❌ ${rakeCurrentMistakes} помилок
    `);
    
    playSound('celebration');
    
    const resetBtn = document.querySelector('button[onclick="resetRakeGame()"]');
    resetBtn.style.animation = '';
    resetBtn.style.background = '#FF9800';
    
    if (level === 3) {
        setTimeout(() => {
            if (typeof completeGame === 'function') {
                completeGame(7, starsEarned);
            }
        }, 2000);
    }
}

function clearOldLeaves() {
    const now = Date.now();
    const maxAge = 10000; // 10 секунд
    
    for (let i = groundLeaves.length - 1; i >= 0; i--) {
        const leaf = groundLeaves[i];
        if (!leaf.collected) {
            leaf.age = leaf.age || 0;
            leaf.age += 1000;
            
            if (leaf.age > maxAge) {
                if (leaf.element.parentNode) {
                    leaf.element.parentNode.removeChild(leaf.element);
                }
                groundLeaves.splice(i, 1);
            }
        }
    }
    
    document.getElementById('leavesOnGround').textContent = groundLeaves.length;
}

function showRakeFeedback(type, message) {
    const feedback = document.getElementById('feedback');
    
    const colors = {
        success: '#4CAF50',
        error: '#f44336',
        warning: '#FF9800',
        info: '#2196F3'
    };
    
    feedback.innerHTML = `
        <span style="color: ${colors[type]}; background: ${colors[type]}20; padding: 12px 25px; border-radius: 50px; display: inline-block; border: 3px solid ${colors[type]};">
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

function resetRakeGame() {
    rakeGameActive = false;
    isRakeDragging = false;
    
    if (rakeTimer) clearInterval(rakeTimer);
    if (rakeAnimationFrame) cancelAnimationFrame(rakeAnimationFrame);
    
    const resetBtn = document.querySelector('button[onclick="resetRakeGame()"]');
    resetBtn.style.animation = '';
    resetBtn.style.background = '#FF9800';
    
    const gameArea = document.getElementById('gameArea');
    gameArea.style.cursor = 'default';
    document.getElementById('customCursor').style.display = 'none';
    
    setupRakeGame(currentRakeLevel);
    
    showRakeFeedback('info', '🔄 Рівень скинуто! Натисни "Почати гру". / Level reset! Press "Start Game".');
}

function changeRakeLevel(level) {
    document.querySelectorAll('.level-selector .level-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.level-selector .level-btn')[level - 1].classList.add('active');
    
    rakeGameActive = false;
    isRakeDragging = false;
    
    if (rakeTimer) clearInterval(rakeTimer);
    if (rakeAnimationFrame) cancelAnimationFrame(rakeAnimationFrame);
    
    const gameArea = document.getElementById('gameArea');
    gameArea.style.cursor = 'default';
    document.getElementById('customCursor').style.display = 'none';
    
    setupRakeGame(level);
}

function nextRakeLevel() {
    if (currentRakeLevel < 3) {
        changeRakeLevel(currentRakeLevel + 1);
    } else {
        showRakeFeedback('success', 'Вітаємо! Ти пройшов усі рівні! / Congratulations! You completed all levels!');
    }
}

document.addEventListener('click', function(e) {
    if (e.target.id === 'startRakeBtn' || e.target.closest('#startRakeBtn')) {
        startRakeGame();
    }
});

const rakeStyle = document.createElement('style');
rakeStyle.textContent = `
    @keyframes shakeGround {
        0% { transform: translateX(0) rotate(var(--rotation)); }
        25% { transform: translateX(-5px) rotate(var(--rotation)); }
        50% { transform: translateX(5px) rotate(var(--rotation)); }
        75% { transform: translateX(-3px) rotate(var(--rotation)); }
        100% { transform: translateX(0) rotate(var(--rotation)); }
    }
    
    .falling-leaf {
        --rotation: ${Math.random() * 360}deg;
        transition: top 0.05s linear;
        pointer-events: none;
        user-select: none;
        -webkit-user-drag: none;
    }
    
    #rake {
        transition: left 0.03s linear, top 0.03s linear;
        filter: drop-shadow(0 5px 8px rgba(0,0,0,0.3));
        pointer-events: auto;
        user-select: none;
        -webkit-user-drag: none;
        -webkit-tap-highlight-color: transparent;
        outline: none;
    }
    
    #windButton {
        transition: all 0.2s;
    }
    
    #windButton:hover {
        transform: scale(1.1);
        background: #42A5F5;
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(rakeStyle);