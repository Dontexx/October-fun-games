// Гра 9: Weather Helper
function initializeWeather() {
    const gameContent = document.getElementById('game9Content');
    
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
            <button class="level-btn active" onclick="changeWeatherLevel(1)">☀️ Рівень 1 / Level 1</button>
            <button class="level-btn" onclick="changeWeatherLevel(2)">🌧️ Рівень 2 / Level 2</button>
            <button class="level-btn" onclick="changeWeatherLevel(3)">💨 Рівень 3 / Level 3</button>
        </div>
        
        <!-- ПОГОДА ТА ЗАВДАННЯ -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin: 20px 40px; flex-wrap: wrap; background: linear-gradient(135deg, #E3F2FD, #BBDEFB); padding: 20px 30px; border-radius: 20px; box-shadow: 0 8px 16px rgba(0,0,0,0.1);">
            <div style="display: flex; align-items: center; gap: 30px;">
                <div id="weatherIcon" style="font-size: 4rem;">☀️</div>
                <div>
                    <h3 id="weatherTitle" style="font-size: 1.8rem; color: #1976D2; margin-bottom: 5px;">Sunny / Сонячно</h3>
                    <p id="weatherDescription" style="font-size: 1.2rem; color: #555;">+25°C, clear sky</p>
                </div>
            </div>
            <div style="display: flex; gap: 30px;">
                <div style="text-align: center;">
                    <div style="font-size: 1.8rem; color: #4CAF50;">✅</div>
                    <div style="font-size: 1.2rem; font-weight: bold;" id="correctItems">0</div>
                    <div style="font-size: 0.9rem; color: #666;">Correct</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 1.8rem; color: #f44336;">❌</div>
                    <div style="font-size: 1.2rem; font-weight: bold;" id="wrongItems">0</div>
                    <div style="font-size: 0.9rem; color: #666;">Wrong</div>
                </div>
            </div>
        </div>
        
        <!-- ІГРОВЕ ПОЛЕ -->
        <div style="display: flex; gap: 40px; margin: 30px 20px; flex-wrap: wrap; justify-content: center;">
            
            <!-- РЕЧІ -->
            <div style="flex: 1; min-width: 350px; background: #F5F5F5; border-radius: 30px; padding: 25px; box-shadow: 0 10px 20px rgba(0,0,0,0.1);">
                <h3 style="display: flex; align-items: center; gap: 10px; color: #FF9800; font-size: 1.8rem; margin-bottom: 25px;">
                    <span style="font-size: 2rem;">👕</span> 
                    <span>Clothes / Одяг</span>
                </h3>
                <div id="clothesContainer" style="display: flex; flex-wrap: wrap; gap: 20px; justify-content: center; min-height: 300px;">
                    <!-- Одяг буде додано динамічно -->
                </div>
                <p style="color: #666; margin-top: 20px; font-style: italic;">
                    ✨ Drag clothes to the basket / Перетягни одяг у корзину
                </p>
            </div>
            
            <!-- КОРЗИНА -->
            <div style="flex: 1; min-width: 350px; background: linear-gradient(135deg, #FFE0B2, #FFCC80); border-radius: 30px; padding: 25px; box-shadow: 0 10px 20px rgba(0,0,0,0.1);">
                <h3 style="display: flex; align-items: center; gap: 10px; color: #E65100; font-size: 1.8rem; margin-bottom: 25px;">
                    <span style="font-size: 2rem;">🧺</span> 
                    <span>Basket / Корзина</span>
                </h3>
                
                <!-- КОРЗИНА ДЛЯ ОДЯГУ -->
                <div id="basket" style="width: 100%; min-height: 300px; background: rgba(255, 255, 255, 0.7); border: 4px dashed #FF9800; border-radius: 20px; padding: 20px; display: flex; flex-wrap: wrap; gap: 15px; align-content: flex-start; transition: all 0.3s;">
                    <!-- Одяг буде сюди перетягуватись -->
                </div>
                
                <!-- ЛІЧИЛЬНИК РЕЧЕЙ -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px; background: white; padding: 15px; border-radius: 15px;">
                    <span style="font-size: 1.2rem;">📦 Items in basket:</span>
                    <span id="basketCount" style="font-size: 2rem; font-weight: bold; color: #FF9800;">0</span>
                    <span>/ <span id="targetBasketCount">4</span></span>
                </div>
            </div>
        </div>
        
        <!-- ПЕРСОНАЖ -->
        <div style="max-width: 500px; margin: 30px auto; background: #FFF9C4; border-radius: 30px; padding: 20px; box-shadow: 0 10px 20px rgba(0,0,0,0.1);">
            <div style="display: flex; align-items: center; gap: 20px;">
                <div style="font-size: 4rem; background: #FFB74D; width: 100px; height: 100px; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                    🧒
                </div>
                <div>
                    <h3 style="color: #E65100; margin-bottom: 5px;">Ready for walk! / Готовий до прогулянки!</h3>
                    <p id="characterMessage" style="color: #666; font-size: 1.1rem;">Choose clothes for sunny weather</p>
                </div>
            </div>
        </div>
        
        <!-- КНОПКИ КЕРУВАННЯ -->
        <div class="controls" style="margin: 30px; display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
            <button class="action-btn" onclick="checkWeatherBasket()" style="background: #4CAF50; padding: 18px 35px; font-size: 1.3rem;">
                <i class="fas fa-check"></i> ✅ Check / Перевірити
            </button>
            <button class="action-btn" onclick="clearWeatherBasket()" style="background: #FF9800; padding: 18px 35px; font-size: 1.3rem;">
                <i class="fas fa-trash"></i> 🧹 Clear / Очистити
            </button>
            <button class="action-btn" onclick="nextWeatherLevel()" style="background: #2196F3; padding: 18px 35px; font-size: 1.3rem;">
                <i class="fas fa-forward"></i> 🌟 Next / Наступний
            </button>
        </div>
        
        <!-- ІНСТРУКЦІЇ -->
        <div id="instructionBox" style="background: linear-gradient(135deg, #E1F5FE, #B3E5FC); padding: 25px; border-radius: 20px; margin: 20px auto; max-width: 900px; border-left: 15px solid #2196F3;">
            <div style="display: flex; align-items: center; gap: 20px;">
                <span style="font-size: 3rem;">💡</span>
                <div style="flex: 1;">
                    <h3 style="color: #01579B; margin-bottom: 10px; font-size: 1.5rem;">Task / Завдання:</h3>
                    <p id="taskDescription" style="font-size: 1.3rem; margin: 0; font-weight: bold;">Choose 4 items for sunny weather</p>
                    <p id="hintMessage" style="color: #E65100; margin-top: 15px; font-size: 1.2rem; background: rgba(255, 152, 0, 0.1); padding: 10px; border-radius: 10px; display: none;">
                        💡 Hint / Підказка:
                    </p>
                </div>
            </div>
        </div>
        
        <!-- FEEDBACK -->
        <div id="feedback" style="min-height: 80px; margin: 20px auto; font-size: 1.4rem; font-weight: bold; text-align: center; max-width: 900px;"></div>
    `;
    
    setupWeatherGame(1);
}

// Глобальні змінні
let currentWeatherLevel = 1;
let weatherGameActive = true;
let weatherTargetItems = [];
let weatherCurrentCorrect = 0;
let weatherCurrentWrong = 0;
let weatherMaxWrong = 3;

function setupWeatherGame(level) {
    currentWeatherLevel = level;
    document.getElementById('currentLevel').textContent = level;
    document.getElementById('currentLevelEn').textContent = level;
    
    const clothesContainer = document.getElementById('clothesContainer');
    const basket = document.getElementById('basket');
    const weatherIcon = document.getElementById('weatherIcon');
    const weatherTitle = document.getElementById('weatherTitle');
    const weatherDescription = document.getElementById('weatherDescription');
    const taskDescription = document.getElementById('taskDescription');
    const characterMessage = document.getElementById('characterMessage');
    const hintMessage = document.getElementById('hintMessage');
    const feedback = document.getElementById('feedback');
    
    // Очищаємо
    clothesContainer.innerHTML = '';
    basket.innerHTML = '';
    feedback.innerHTML = '';
    hintMessage.style.display = 'none';
    
    // Скидаємо лічильники
    weatherCurrentCorrect = 0;
    weatherCurrentWrong = 0;
    document.getElementById('correctItems').textContent = '0';
    document.getElementById('wrongItems').textContent = '0';
    document.getElementById('basketCount').textContent = '0';
    
    // Скидаємо зірки
    document.querySelectorAll('.star').forEach(star => {
        star.innerHTML = '<i class="far fa-star"></i>';
        star.classList.remove('active');
    });
    
    // КОНФІГУРАЦІЯ РІВНІВ
    const levels = {
        1: {
            weather: 'sunny',
            icon: '☀️',
            title: 'Sunny / Сонячно',
            description: '+25°C, clear sky / ясне небо',
            targetCount: 4,
            correctItems: ['🧢 Cap', '🕶️ Sunglasses', '👕 T-shirt', '🧴 Sunscreen'],
            correctEmoji: ['🧢', '🕶️', '👕', '🧴'],
            wrongItems: ['🧥 Coat', '🌂 Umbrella', '🧤 Gloves', '🧣 Scarf'],
            wrongEmoji: ['🧥', '🌂', '🧤', '🧣'],
            message: 'Choose clothes for sunny weather! / Обери одяг для сонячної погоди!',
            task: 'Choose 4 items for sunny weather',
            taskUk: 'Обери 4 речі для сонячної погоди'
        },
        2: {
            weather: 'rainy',
            icon: '🌧️',
            title: 'Rainy / Дощово',
            description: '+15°C, rain / дощ',
            targetCount: 4,
            correctItems: ['🧥 Raincoat', '🌂 Umbrella', '👢 Boots', '🧦 Socks'],
            correctEmoji: ['🧥', '🌂', '👢', '🧦'],
            wrongItems: ['🧢 Cap', '🕶️ Sunglasses', '👕 T-shirt', '🧴 Sunscreen'],
            wrongEmoji: ['🧢', '🕶️', '👕', '🧴'],
            message: 'Choose clothes for rainy weather! / Обери одяг для дощової погоди!',
            task: 'Choose 4 items for rainy weather',
            taskUk: 'Обери 4 речі для дощової погоди'
        },
        3: {
            weather: 'windy',
            icon: '💨',
            title: 'Windy / Вітряно',
            description: '+10°C, windy / вітряно',
            targetCount: 5,
            correctItems: ['🧥 Jacket', '🧣 Scarf', '🧤 Gloves', '🎩 Hat', '🧦 Socks'],
            correctEmoji: ['🧥', '🧣', '🧤', '🎩', '🧦'],
            wrongItems: ['🕶️ Sunglasses', '👢 Boots', '👕 T-shirt', '🧴 Sunscreen'],
            wrongEmoji: ['🕶️', '👢', '👕', '🧴'],
            message: 'Choose clothes for windy weather! / Обери одяг для вітряної погоди!',
            task: 'Choose 5 items for windy weather',
            taskUk: 'Обери 5 речей для вітряної погоди'
        }
    };
    
    const config = levels[level];
    weatherTargetItems = config.correctItems;
    
    // Оновлюємо відображення погоди
    weatherIcon.textContent = config.icon;
    weatherTitle.textContent = config.title;
    weatherDescription.textContent = config.description;
    characterMessage.textContent = config.message;
    taskDescription.innerHTML = `${config.task} / ${config.taskUk}`;
    document.getElementById('targetBasketCount').textContent = config.targetCount;
    
    // СТВОРЮЄМО ВСІ РЕЧІ
    const allItems = [];
    
    // Додаємо правильні речі
    config.correctItems.forEach((item, index) => {
        allItems.push({
            id: `correct-${Date.now()}-${index}`,
            name: item,
            emoji: config.correctEmoji[index],
            type: 'correct'
        });
    });
    
    // Додаємо неправильні речі
    config.wrongItems.forEach((item, index) => {
        allItems.push({
            id: `wrong-${Date.now()}-${index}`,
            name: item,
            emoji: config.wrongEmoji[index],
            type: 'wrong'
        });
    });
    
    // ПЕРЕМІШУЄМО
    shuffleArray(allItems);
    
    // Створюємо елементи одягу
    allItems.forEach((item, index) => {
        createClothingItem(item, clothesContainer);
    });
    
    // Налаштовуємо корзину для прийому предметів
    setupWeatherBasket(basket);
}

function createClothingItem(item, container) {
    const itemElement = document.createElement('div');
    itemElement.className = 'clothing-item';
    itemElement.id = item.id;
    itemElement.setAttribute('draggable', 'true');
    itemElement.setAttribute('data-name', item.name);
    itemElement.setAttribute('data-emoji', item.emoji);
    itemElement.setAttribute('data-type', item.type);
    itemElement.setAttribute('data-id', item.id);
    
    // ВСІ РАМКИ ОДНАКОВІ - СИНІ!
    itemElement.style.cssText = `
        width: 140px;
        height: 160px;
        background: white;
        border: 4px solid #2196F3;
        border-radius: 20px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;
        cursor: grab;
        transition: all 0.3s;
        box-shadow: 0 6px 0 #1976D2;
        padding: 15px;
        position: relative;
    `;
    
    itemElement.innerHTML = `
        <div style="font-size: 3.5rem; line-height: 1;">${item.emoji}</div>
        <div style="font-size: 1rem; font-weight: bold; color: #2196F3; text-align: center; background: #E3F2FD; padding: 8px 12px; border-radius: 25px; width: 100%;">
            ${item.name}
        </div>
    `;
    
    // ВАЖЛИВО: Правильний dragstart
    itemElement.addEventListener('dragstart', function(e) {
        e.dataTransfer.setData('text/plain', this.id);
        e.dataTransfer.effectAllowed = 'copy';
        this.style.opacity = '0.6';
        this.style.cursor = 'grabbing';
        this.style.transform = 'scale(1.05)';
    });
    
    itemElement.addEventListener('dragend', function(e) {
        this.style.opacity = '1';
        this.style.cursor = 'grab';
        this.style.transform = 'scale(1)';
    });
    
    container.appendChild(itemElement);
}

function setupWeatherBasket(basket) {
    // ВАЖЛИВО: Видаляємо старі обробники і створюємо нові
    const newBasket = basket.cloneNode(false);
    basket.parentNode.replaceChild(newBasket, basket);
    newBasket.id = 'basket';
    
    // Додаємо обробники
    newBasket.addEventListener('dragover', function(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
        this.style.background = 'rgba(33, 150, 243, 0.2)';
        this.style.border = '4px solid #2196F3';
    });
    
    newBasket.addEventListener('dragleave', function(e) {
        this.style.background = 'rgba(255, 255, 255, 0.7)';
        this.style.border = '4px dashed #FF9800';
    });
    
    newBasket.addEventListener('drop', function(e) {
        e.preventDefault();
        this.style.background = 'rgba(255, 255, 255, 0.7)';
        this.style.border = '4px dashed #FF9800';
        
        const itemId = e.dataTransfer.getData('text/plain');
        const originalItem = document.getElementById(itemId);
        
        if (originalItem) {
            // Перевіряємо чи предмет вже в корзині
            const existingInBasket = Array.from(this.children).find(
                child => child.getAttribute('data-id') === itemId
            );
            
            if (existingInBasket) {
                showWeatherFeedback('warning', '⚠️ This item is already in basket! / Ця річ вже в корзині!');
                return;
            }
            
            // Додаємо предмет в корзину
            addItemToBasket(this, originalItem);
        }
    });
}

function addItemToBasket(basket, originalItem) {
    // Отримуємо дані з оригінального предмета
    const itemId = originalItem.id;
    const itemName = originalItem.getAttribute('data-name');
    const itemEmoji = originalItem.getAttribute('data-emoji');
    const itemType = originalItem.getAttribute('data-type');
    
    // Видаляємо оригінальний предмет
    originalItem.remove();
    
    // Створюємо новий предмет в корзині
    const basketItem = document.createElement('div');
    basketItem.className = 'basket-item';
    basketItem.setAttribute('data-id', itemId);
    basketItem.setAttribute('data-name', itemName);
    basketItem.setAttribute('data-emoji', itemEmoji);
    basketItem.setAttribute('data-type', itemType);
    
    // Випадкова позиція - щоб не накладались
    const randomRotation = Math.random() * 6 - 3;
    const randomX = Math.random() * 8 - 4;
    const randomY = Math.random() * 8 - 4;
    
    basketItem.style.cssText = `
        width: 120px;
        height: 140px;
        background: white;
        border: 3px solid #2196F3;
        border-radius: 15px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 10px;
        box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        transform: rotate(${randomRotation}deg) translate(${randomX}px, ${randomY}px);
        transition: all 0.2s;
        position: relative;
        cursor: default;
    `;
    
    basketItem.innerHTML = `
        <div style="font-size: 2.5rem;">${itemEmoji}</div>
        <div style="font-size: 0.9rem; font-weight: bold; color: #2196F3; text-align: center;">
            ${itemName}
        </div>
        <div style="position: absolute; top: -8px; right: -8px; width: 24px; height: 24px; background: #f44336; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 0.9rem; cursor: pointer; box-shadow: 0 2px 4px rgba(0,0,0,0.2);" 
             onclick="removeFromBasket(this, '${itemId}', '${itemName}', '${itemEmoji}', '${itemType}')">
            ✕
        </div>
    `;
    
    basket.appendChild(basketItem);
    
    // Оновлюємо лічильник
    document.getElementById('basketCount').textContent = basket.children.length;
    
    playSound('click');
    showWeatherFeedback('info', `✅ ${itemName} added to basket! / додано в корзину!`);
}

// Функція видалення з корзини - ГЛОБАЛЬНА
window.removeFromBasket = function(element, itemId, itemName, itemEmoji, itemType) {
    const basketItem = element.parentNode;
    const basket = basketItem.parentNode;
    
    // Видаляємо з корзини
    basketItem.remove();
    
    // Створюємо новий предмет в магазині
    const clothesContainer = document.getElementById('clothesContainer');
    
    const newItem = document.createElement('div');
    newItem.className = 'clothing-item';
    newItem.id = itemId;
    newItem.setAttribute('draggable', 'true');
    newItem.setAttribute('data-name', itemName);
    newItem.setAttribute('data-emoji', itemEmoji);
    newItem.setAttribute('data-type', itemType);
    newItem.setAttribute('data-id', itemId);
    
    newItem.style.cssText = `
        width: 140px;
        height: 160px;
        background: white;
        border: 4px solid #2196F3;
        border-radius: 20px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;
        cursor: grab;
        transition: all 0.3s;
        box-shadow: 0 6px 0 #1976D2;
        padding: 15px;
    `;
    
    newItem.innerHTML = `
        <div style="font-size: 3.5rem;">${itemEmoji}</div>
        <div style="font-size: 1rem; font-weight: bold; color: #2196F3; text-align: center; background: #E3F2FD; padding: 8px 12px; border-radius: 25px;">
            ${itemName}
        </div>
    `;
    
    // Додаємо drag функціонал
    newItem.addEventListener('dragstart', function(e) {
        e.dataTransfer.setData('text/plain', this.id);
        e.dataTransfer.effectAllowed = 'copy';
        this.style.opacity = '0.6';
        this.style.cursor = 'grabbing';
        this.style.transform = 'scale(1.05)';
    });
    
    newItem.addEventListener('dragend', function() {
        this.style.opacity = '1';
        this.style.cursor = 'grab';
        this.style.transform = 'scale(1)';
    });
    
    clothesContainer.appendChild(newItem);
    
    // Оновлюємо лічильник
    document.getElementById('basketCount').textContent = basket.children.length;
    
    playSound('click');
    showWeatherFeedback('info', `↩️ ${itemName} returned / повернуто`);
};

function checkWeatherBasket() {
    const basket = document.getElementById('basket');
    const basketItems = basket.children;
    const currentLevel = currentWeatherLevel;
    
    const levels = {
        1: { correct: ['🧢 Cap', '🕶️ Sunglasses', '👕 T-shirt', '🧴 Sunscreen'], target: 4 },
        2: { correct: ['🧥 Raincoat', '🌂 Umbrella', '👢 Boots', '🧦 Socks'], target: 4 },
        3: { correct: ['🧥 Jacket', '🧣 Scarf', '🧤 Gloves', '🎩 Hat', '🧦 Socks'], target: 5 }
    };
    
    const config = levels[currentLevel];
    const itemsInBasket = [];
    let correctCount = 0;
    let wrongCount = 0;
    
    // Збираємо всі речі з корзини
    for (let item of basketItems) {
        const itemName = item.getAttribute('data-name');
        itemsInBasket.push(itemName);
        
        if (config.correct.includes(itemName)) {
            correctCount++;
        } else {
            wrongCount++;
        }
    }
    
    // Оновлюємо лічильники
    weatherCurrentCorrect = correctCount;
    weatherCurrentWrong = wrongCount;
    document.getElementById('correctItems').textContent = correctCount;
    document.getElementById('wrongItems').textContent = wrongCount;
    
    // Перевіряємо результат
    if (correctCount === config.target && wrongCount === 0) {
        // ІДЕАЛЬНО!
        completeWeatherLevel(currentLevel, correctCount, wrongCount);
        
        showWeatherFeedback('success', `
            🎉 PERFECT! / ІДЕАЛЬНО!<br>
            ✅ ${correctCount} correct items | ❌ 0 mistakes
        `);
    } else if (correctCount === config.target && wrongCount > 0) {
        // Є зайві речі
        showWeatherFeedback('warning', `
            ⚠️ Extra items in basket! / Зайві речі в корзині!<br>
            Remove: ${getWrongItemsList(itemsInBasket, config.correct)}
        `);
        playSound('error');
    } else if (correctCount < config.target) {
        // Не вистачає речей
        showWeatherFeedback('error', `
            ❌ Not enough items! / Не вистачає речей!<br>
            Need ${config.target - correctCount} more: ${getMissingItemsList(itemsInBasket, config.correct)}
        `);
        playSound('error');
    }
}

function getWrongItemsList(items, correctItems) {
    const wrong = items.filter(item => !correctItems.includes(item));
    return wrong.map(item => item.split(' ')[1] || item).join(', ');
}

function getMissingItemsList(items, correctItems) {
    const missing = correctItems.filter(item => !items.includes(item));
    return missing.map(item => item.split(' ')[1] || item).join(', ');
}

function completeWeatherLevel(level, correct, wrong) {
    // Оновлюємо зірки
    const stars = document.querySelectorAll('.star');
    let starsEarned = 3;
    
    if (wrong > 1) starsEarned = 1;
    else if (wrong > 0) starsEarned = 2;
    
    stars.forEach((star, index) => {
        if (index < starsEarned) {
            star.innerHTML = '<i class="fas fa-star"></i>';
            star.classList.add('active');
        }
    });
    
    const levelNames = {1: 'first', 2: 'second', 3: 'third'};
    const levelNamesUk = {1: 'перший', 2: 'другий', 3: 'третій'};
    
    showWeatherFeedback('success', `
        LEVEL ${level} COMPLETE! / РІВЕНЬ ${level} ПРОЙДЕНО!<br>
        ✅ ${correct} correct | ❌ ${wrong} mistakes
    `);
    
    playSound('celebration');
    
    if (level === 3) {
        setTimeout(() => {
            if (typeof completeGame === 'function') {
                completeGame(9, starsEarned);
            }
        }, 2000);
    }
}

function clearWeatherBasket() {
    const basket = document.getElementById('basket');
    const clothesContainer = document.getElementById('clothesContainer');
    
    // Збираємо всі предмети з корзини
    const basketItems = Array.from(basket.children);
    
    basketItems.forEach(item => {
        const itemId = item.getAttribute('data-id');
        const itemName = item.getAttribute('data-name');
        const itemEmoji = item.getAttribute('data-emoji');
        const itemType = item.getAttribute('data-type');
        
        // Видаляємо з корзини
        item.remove();
        
        // Створюємо новий предмет в магазині
        const newItem = document.createElement('div');
        newItem.className = 'clothing-item';
        newItem.id = itemId;
        newItem.setAttribute('draggable', 'true');
        newItem.setAttribute('data-name', itemName);
        newItem.setAttribute('data-emoji', itemEmoji);
        newItem.setAttribute('data-type', itemType);
        newItem.setAttribute('data-id', itemId);
        
        newItem.style.cssText = `
            width: 140px;
            height: 160px;
            background: white;
            border: 4px solid #2196F3;
            border-radius: 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 12px;
            cursor: grab;
            transition: all 0.3s;
            box-shadow: 0 6px 0 #1976D2;
            padding: 15px;
        `;
        
        newItem.innerHTML = `
            <div style="font-size: 3.5rem;">${itemEmoji}</div>
            <div style="font-size: 1rem; font-weight: bold; color: #2196F3; text-align: center; background: #E3F2FD; padding: 8px 12px; border-radius: 25px;">
                ${itemName}
            </div>
        `;
        
        // Додаємо drag функціонал
        newItem.addEventListener('dragstart', function(e) {
            e.dataTransfer.setData('text/plain', this.id);
            e.dataTransfer.effectAllowed = 'copy';
            this.style.opacity = '0.6';
            this.style.cursor = 'grabbing';
            this.style.transform = 'scale(1.05)';
        });
        
        newItem.addEventListener('dragend', function() {
            this.style.opacity = '1';
            this.style.cursor = 'grab';
            this.style.transform = 'scale(1)';
        });
        
        clothesContainer.appendChild(newItem);
    });
    
    // Скидаємо лічильники
    document.getElementById('basketCount').textContent = '0';
    document.getElementById('correctItems').textContent = '0';
    document.getElementById('wrongItems').textContent = '0';
    weatherCurrentCorrect = 0;
    weatherCurrentWrong = 0;
    
    // Ховаємо підказки
    document.getElementById('hintMessage').style.display = 'none';
    
    showWeatherFeedback('info', '🧹 Basket cleared! / Корзину очищено!');
    playSound('click');
}

function showWeatherFeedback(type, message) {
    const feedback = document.getElementById('feedback');
    
    const colors = {
        success: '#4CAF50',
        error: '#f44336',
        warning: '#FF9800',
        info: '#2196F3'
    };
    
    feedback.innerHTML = `
        <span style="color: ${colors[type]}; background: ${colors[type]}20; padding: 15px 30px; border-radius: 50px; display: inline-block; border: 3px solid ${colors[type]}; font-size: 1.2rem;">
            ${message}
        </span>
    `;
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function changeWeatherLevel(level) {
    // Оновлюємо активну кнопку
    document.querySelectorAll('.level-selector .level-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.level-selector .level-btn')[level - 1].classList.add('active');
    
    // Завантажуємо новий рівень
    setupWeatherGame(level);
}

function nextWeatherLevel() {
    if (currentWeatherLevel < 3) {
        changeWeatherLevel(currentWeatherLevel + 1);
    } else {
        showWeatherFeedback('success', 'All levels completed! / Всі рівні пройдено!');
    }
}

// Додаємо стилі
const weatherStyle = document.createElement('style');
weatherStyle.textContent = `
    .clothing-item {
        user-select: none;
        -webkit-user-drag: element;
    }
    
    .basket-item {
        transition: all 0.2s;
    }
    
    .basket-item:hover {
        transform: scale(1.05) rotate(var(--rotation)) translate(var(--x), var(--y)) !important;
        box-shadow: 0 8px 16px rgba(0,0,0,0.2);
    }
    
    #basket {
        transition: all 0.3s;
        min-height: 300px;
    }
`;
document.head.appendChild(weatherStyle);