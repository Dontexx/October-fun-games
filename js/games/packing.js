// Гра 14: Pack for Autumn Walk 
function initializePacking() {
    const gameContent = document.getElementById('game14Content');
    
    gameContent.innerHTML += `
        <div class="level-progress">
            <h3>Рівень <span id="currentLevel">1</span> з 3</h3>
            <div class="stars">
                <span class="star"><i class="far fa-star"></i></span>
                <span class="star"><i class="far fa-star"></i></span>
                <span class="star"><i class="far fa-star"></i></span>
            </div>
        </div>
        
        <div class="packing-game" style="text-align: center;">
            <div class="weather-info" style="margin: 20px; padding: 20px; background: #E3F2FD; border-radius: 15px;">
                <h3>Погода на прогулянку:</h3>
                <div id="weatherDisplay" style="font-size: 3rem; margin: 10px;"></div>
                <div id="weatherDescription" style="font-size: 1.2rem; color: #1976D2;"></div>
            </div>
            
            <div class="game-area" style="display: flex; gap: 40px; justify-content: center; margin: 30px; flex-wrap: wrap;">
                <div class="items-area" style="flex: 1; min-width: 300px;">
                    <h3>Речі:</h3>
                    <div id="itemsContainer" 
                         style="display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 15px; margin: 20px; padding: 20px; background: #F5F5F5; border-radius: 15px;">
                        <!-- Речі будуть тут -->
                    </div>
                </div>
                
                <div class="backpack-area" style="flex: 1; min-width: 300px;">
                    <h3>Рюкзак:</h3>
                    <div id="backpack" 
                         style="width: 300px; height: 400px; margin: 20px auto; background: #FF9800; border-radius: 20px; padding: 20px; position: relative; border: 4px solid #F57C00;">
                        <div style="position: absolute; top: -30px; left: 50%; transform: translateX(-50%); width: 100px; height: 30px; background: #FF9800; border-radius: 10px 10px 0 0; border: 4px solid #F57C00; border-bottom: none;"></div>
                        <div id="backpackItems" style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; align-items: flex-start; height: 100%; overflow-y: auto;">
                            <!-- Речі в рюкзаку -->
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="instructions" style="margin: 20px;">
                <p id="packingInstruction">Оберіть речі, які знадобляться для прогулянки за такої погоди</p>
            </div>
            
            <div class="controls" style="margin: 20px;">
                <button class="action-btn" onclick="checkBackpack()">
                    <i class="fas fa-check"></i> Перевірити рюкзак
                </button>
                <button class="action-btn" onclick="clearBackpack()">
                    <i class="fas fa-trash"></i> Очистити рюкзак
                </button>
                <button class="action-btn" onclick="nextLevelPacking()">
                    <i class="fas fa-forward"></i> Наступний рівень
                </button>
            </div>
            
            <div id="feedback" style="min-height: 40px; margin: 20px; font-size: 1.2rem;"></div>
        </div>
    `;
    
    setupPackingGame(1);
}

function setupPackingGame(level) {
    const weatherDisplay = document.getElementById('weatherDisplay');
    const weatherDescription = document.getElementById('weatherDescription');
    const itemsContainer = document.getElementById('itemsContainer');
    const backpackItems = document.getElementById('backpackItems');
    const packingInstruction = document.getElementById('packingInstruction');
    const feedback = document.getElementById('feedback');
    
    // Очищаємо
    itemsContainer.innerHTML = '';
    backpackItems.innerHTML = '';
    
    // Конфігурація рівнів
    const levels = {
        1: {
            weather: 'sunny',
            emoji: '☀️',
            description: 'Сонячно та тепло +25°C',
            correctItems: ['🧢', '🕶️', '💧', '🧴'],
            incorrectItems: ['🧥', '🌂', '🧤'],
            instruction: 'Візьми сонцезахисні речі та воду'
        },
        2: {
            weather: 'rainy',
            emoji: '🌧️',
            description: 'Дощ та прохолодно +15°C',
            correctItems: ['🧥', '🌂', '👢', '☔'],
            incorrectItems: ['🧢', '🕶️', '🩴'],
            instruction: 'Візьми дощовик, парасольку та непромокне взуття'
        },
        3: {
            weather: 'windy',
            emoji: '💨',
            description: 'Вітряно та холодно +5°C',
            correctItems: ['🧥', '🧣', '🧤', '🎩', '🧦'],
            incorrectItems: ['🩳', '🕶️', '👡', '💧'],
            instruction: 'Візьми теплий одяг та аксесуари від вітру'
        }
    };
    
    const config = levels[level];
    
    // Встановлюємо погоду
    weatherDisplay.innerHTML = config.emoji;
    weatherDescription.textContent = config.description;
    packingInstruction.textContent = config.instruction;
    
    // Створюємо всі речі
    const allItems = [...config.correctItems, ...config.incorrectItems];
    const shuffledItems = shuffleArray([...allItems]);
    
    const itemNames = {
        '🧢': 'Кепка',
        '🕶️': 'Окуляри',
        '💧': 'Вода',
        '🧴': 'Крем',
        '🧥': 'Плащ',
        '🌂': 'Парасолька',
        '🧤': 'Рукавички',
        '👢': 'Чоботи',
        '☔': 'Дощовик',
        '🎩': 'Капелюх',
        '🧣': 'Шарф',
        '🧦': 'Шкарпетки',
        '🩳': 'Шорти',
        '👡': 'Сандалі',
        '🩴': 'В\'єтнамки'
    };
    
    shuffledItems.forEach(itemEmoji => {
        const itemElement = document.createElement('div');
        itemElement.className = 'packing-item';
        itemElement.setAttribute('draggable', 'true');
        itemElement.setAttribute('data-item', itemEmoji);
        
        itemElement.style.cssText = `
            width: 100px;
            height: 100px;
            background: white;
            border: 3px solid #4CAF50;
            border-radius: 15px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            cursor: move;
            font-size: 2rem;
            transition: all 0.3s;
        `;
        
        itemElement.innerHTML = `
            <div>${itemEmoji}</div>
            <div style="font-size: 0.8rem; margin-top: 5px; color: #666;">${itemNames[itemEmoji] || 'Предмет'}</div>
        `;
        
        itemsContainer.appendChild(itemElement);
        
        // Drag функціонал
        itemElement.addEventListener('dragstart', function(e) {
            e.dataTransfer.setData('text/plain', itemEmoji);
            this.style.opacity = '0.5';
        });
        
        itemElement.addEventListener('dragend', function() {
            this.style.opacity = '1';
        });
    });
    
    // Обробник drop для рюкзака
    const backpack = document.getElementById('backpack');
    backpack.addEventListener('dragover', function(e) {
        e.preventDefault();
        this.style.transform = 'scale(1.02)';
    });
    
    backpack.addEventListener('dragleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    backpack.addEventListener('drop', function(e) {
        e.preventDefault();
        this.style.transform = 'scale(1)';
        
        const itemEmoji = e.dataTransfer.getData('text/plain');
        
        // Перевіряємо, чи такий предмет вже є в рюкзаку
        const existingItem = backpackItems.querySelector(`[data-item="${itemEmoji}"]`);
        if (existingItem) {
            // Якщо є, не додаємо другий раз
            feedback.innerHTML = `<span class="error">Ця річ вже в рюкзаку!</span>`;
            if (typeof playSound === 'function') {
                playSound('error');
            }
            return;
        }
        
        // Додаємо предмет до рюкзака
        const backpackItem = document.createElement('div');
        backpackItem.className = 'backpack-item';
        backpackItem.setAttribute('data-item', itemEmoji);
        
        backpackItem.style.cssText = `
            width: 80px;
            height: 80px;
            background: white;
            border: 2px solid #FF9800;
            border-radius: 10px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            font-size: 1.5rem;
        `;
        
        backpackItem.innerHTML = `
            <div>${itemEmoji}</div>
            <div style="font-size: 0.7rem;">${itemNames[itemEmoji] || ''}</div>
        `;
        
        backpackItems.appendChild(backpackItem);
        
        feedback.innerHTML = `<span class="success">${itemNames[itemEmoji]} додано до рюкзака!</span>`;
        
        if (typeof playSound === 'function') {
            playSound('click');
        }
    });
    
    // Обробник кліку для видалення речей з рюкзака
    backpackItems.addEventListener('click', function(e) {
        if (e.target.closest('.backpack-item')) {
            const item = e.target.closest('.backpack-item');
            const itemName = itemNames[item.getAttribute('data-item')] || 'Предмет';
            item.remove();
            
            feedback.innerHTML = `<span>${itemName} видалено з рюкзака</span>`;
            
            if (typeof playSound === 'function') {
                playSound('click');
            }
        }
    });
}

function checkBackpack() {
    const backpackItems = document.getElementById('backpackItems').children;
    const currentLevel = parseInt(document.getElementById('currentLevel').textContent);
    const feedback = document.getElementById('feedback');
    
    const levels = {
        1: { correct: ['🧢', '🕶️', '💧', '🧴'], required: 3 },
        2: { correct: ['🧥', '🌂', '👢', '☔'], required: 3 },
        3: { correct: ['🧥', '🧣', '🧤', '🎩', '🧦'], required: 4 }
    };
    
    const config = levels[currentLevel];
    
    // Збираємо речі з рюкзака
    const packedItems = [];
    for (let item of backpackItems) {
        packedItems.push(item.getAttribute('data-item'));
    }
    
    // Перевіряємо правильні речі
    let correctCount = 0;
    packedItems.forEach(item => {
        if (config.correct.includes(item)) {
            correctCount++;
        }
    });
    
    // Перевіряємо неправильні речі
    let incorrectCount = 0;
    packedItems.forEach(item => {
        if (!config.correct.includes(item)) {
            incorrectCount++;
        }
    });
    
    if (correctCount >= config.required && incorrectCount === 0) {
        feedback.innerHTML = `<span class="success">Чудово! Ти правильно зібрав рюкзак для прогулянки!</span>`;
        
        // Оновлюємо зірки
        const stars = document.querySelectorAll('.star');
        const starsEarned = Math.min(3, Math.floor(correctCount / config.correct.length * 3));
        
        stars.forEach((star, index) => {
            if (index < starsEarned) {
                star.innerHTML = '<i class="fas fa-star"></i>';
                star.classList.add('active');
            }
        });
        
        if (typeof playSound === 'function') {
            playSound('success');
        }
    } else {
        let message = '';
        if (correctCount < config.required) {
            message += `Потрібно більше правильних речей. `;
        }
        if (incorrectCount > 0) {
            message += `Деякі речі непотрібні. `;
        }
        message += `Правильні речі: ${config.correct.join(' ')}`;
        
        feedback.innerHTML = `<span class="error">${message}</span>`;
        if (typeof playSound === 'function') {
            playSound('error');
        }
    }
}

function clearBackpack() {
    const backpackItems = document.getElementById('backpackItems');
    backpackItems.innerHTML = '';
    
    document.getElementById('feedback').innerHTML = '<span>Рюкзак очищено. Спробуй ще раз!</span>';
    
    if (typeof playSound === 'function') {
        playSound('click');
    }
}

function nextLevelPacking() {
    let currentLevel = parseInt(document.getElementById('currentLevel').textContent);
    
    if (currentLevel < 3) {
        currentLevel++;
        document.getElementById('currentLevel').textContent = currentLevel;
        
        // Скидаємо зірки
        const stars = document.querySelectorAll('.star');
        stars.forEach(star => {
            star.innerHTML = '<i class="far fa-star"></i>';
            star.classList.remove('active');
        });
        
        setupPackingGame(currentLevel);
        
        if (currentLevel === 3) {
            setTimeout(() => {
                if (typeof completeGame === 'function') {
                    completeGame(14, 3);
                }
            }, 3000);
        }
    }
}