// Гра 8: Match the Building 
function initializeMemory() {
    const gameContent = document.getElementById('game8Content');
    
    gameContent.innerHTML += `
        <div class="level-progress">
            <h3>Рівень <span id="currentLevel">1</span> з 3</h3>
            <div class="stars">
                <span class="star"><i class="far fa-star"></i></span>
                <span class="star"><i class="far fa-star"></i></span>
                <span class="star"><i class="far fa-star"></i></span>
            </div>
        </div>
        
        <div class="memory-game" style="text-align: center;">
            <div class="game-info" style="margin: 20px; font-size: 1.5rem;">
                <div>Пари знайдено: <span id="pairsFound">0</span>/<span id="totalPairs">6</span></div>
                <div>Спроби: <span id="attempts">0</span></div>
            </div>
            
            <div class="memory-grid" id="memoryGrid"
                 style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; max-width: 600px; margin: 30px auto;">
                <!-- Картки будуть додані динамічно -->
            </div>
            
            <div class="controls" style="margin: 20px;">
                <button class="action-btn" onclick="startMemoryGame()">
                    <i class="fas fa-redo"></i> Почати заново
                </button>
                <button class="action-btn" onclick="nextLevelMemory()">
                    <i class="fas fa-forward"></i> Наступний рівень
                </button>
            </div>
            
            <div id="feedback" style="min-height: 40px; margin: 20px; font-size: 1.2rem;"></div>
            
            <div class="instructions" style="background: #E3F2FD; padding: 15px; border-radius: 10px; margin: 20px;">
                <p><i class="fas fa-brain"></i> Знайди пари: будівля та предмет, який до неї належить. Наприклад: Лікарня 🏥 - Шприц 💉</p>
            </div>
        </div>
    `;
    
    setupMemoryGame(1);
}

function setupMemoryGame(level) {
    const memoryGrid = document.getElementById('memoryGrid');
    const pairsFoundDisplay = document.getElementById('pairsFound');
    const totalPairsDisplay = document.getElementById('totalPairs');
    const attemptsDisplay = document.getElementById('attempts');
    const feedback = document.getElementById('feedback');
    
    // Очищаємо сітку
    memoryGrid.innerHTML = '';
    
    // Конфігурація рівнів
    const levels = {
        1: {
            pairs: 6,
            columns: 4,
            items: [
                { building: '🏥 Лікарня', item: '💉 Шприц' },
                { building: '🎭 Театр', item: '🎭 Маска' },
                { building: '🏛️ Музей', item: '🖼️ Картина' },
                { building: '🏪 Магазин', item: '🛒 Кошик' },
                { building: '🎬 Кінотеатр', item: '🎫 Квиток' },
                { building: '🏫 Школа', item: '📚 Книга' }
            ]
        },
        2: {
            pairs: 8,
            columns: 4,
            items: [
                { building: '🏥 Лікарня', item: '🩺 Стетоскоп' },
                { building: '🎭 Театр', item: '👑 Корона' },
                { building: '🏛️ Музей', item: '🦴 Кость' },
                { building: '🏪 Магазин', item: '💰 Гроші' },
                { building: '🎬 Кінотеатр', item: '🍿 Попкорн' },
                { building: '🏫 Школа', item: '✏️ Олівець' },
                { building: '🏟️ Стадіон', item: "⚽ М'яч" },
                { building: '🏨 Готель', item: '🔑 Ключ' }
            ]
        },
        3: {
            pairs: 12,
            columns: 6,
            items: [
                { building: '🏥 Лікарня', item: '🩹 Пластир' },
                { building: '🎭 Театр', item: '🎤 Мікрофон' },
                { building: '🏛️ Музей', item: '💎 Кохінур' },
                { building: '🏪 Магазин', item: '🍎 Яблуко' },
                { building: '🎬 Кінотеатр', item: '📽️ Проектор' },
                { building: '🏫 Школа', item: '📝 Зошит' },
                { building: '🏟️ Стадіон', item: '🏆 Кубок' },
                { building: '🏨 Готель', item: '🛏️ Ліжко' },
                { building: '✈️ Аеропорт', item: '🧳 Валіза' },
                { building: '🏦 Банк', item: '💵 Долар' },
                { building: '📚 Бібліотека', item: '🔖 Закладка' },
                { building: '🍽️ Ресторан', item: '🍴 Виделка' }
            ]
        }
    };
    
    const config = levels[level];
    
    // Встановлюємо параметри гри
    totalPairsDisplay.textContent = config.pairs;
    pairsFoundDisplay.textContent = '0';
    attemptsDisplay.textContent = '0';
    
    // Оновлюємо сітку
    memoryGrid.style.gridTemplateColumns = `repeat(${config.columns}, 1fr)`;
    
    // Створюємо пари карток
    let cards = [];
    config.items.forEach((item, index) => {
        // Додаємо дві картки для кожної пари
        cards.push({
            id: index * 2,
            type: 'building',
            content: item.building,
            pairId: index
        });
        cards.push({
            id: index * 2 + 1,
            type: 'item',
            content: item.item,
            pairId: index
        });
    });
    
    // Перемішуємо картки
    cards = shuffleArray(cards);
    
    // Ініціалізуємо стан гри
    let gameState = {
        flippedCards: [],
        matchedPairs: [],
        attempts: 0,
        canFlip: true
    };
    
    // Створюємо картки
    cards.forEach(card => {
        const cardElement = document.createElement('div');
        cardElement.className = 'memory-card';
        cardElement.setAttribute('data-id', card.id);
        cardElement.setAttribute('data-pair-id', card.pairId);
        cardElement.setAttribute('data-type', card.type);
        
        cardElement.style.cssText = `
            aspect-ratio: 3/4;
            perspective: 1000px;
            cursor: pointer;
        `;
        
        cardElement.innerHTML = `
            <div class="card-inner">
                <div class="card-front" style="position: absolute; width: 100%; height: 100%; backface-visibility: hidden; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 2rem; background: linear-gradient(135deg, #FF9800, #FF5722); color: white; transform: rotateY(180deg);">
                    ${card.content}
                </div>
                <div class="card-back" style="position: absolute; width: 100%; height: 100%; backface-visibility: hidden; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 2rem; background: #9C27B0; color: white;">
                    🏛️
                </div>
            </div>
        `;
        
        memoryGrid.appendChild(cardElement);
        
        // Обробник кліку
        cardElement.addEventListener('click', function() {
            if (!gameState.canFlip || this.classList.contains('flipped') || 
                gameState.matchedPairs.includes(parseInt(this.getAttribute('data-pair-id')))) {
                return;
            }
            
            flipCard(this, gameState);
        });
    });
    
    function flipCard(cardElement, state) {
        cardElement.classList.add('flipped');
        state.flippedCards.push(cardElement);
        
        if (typeof playSound === 'function') {
            playSound('click');
        }
        
        if (state.flippedCards.length === 2) {
            state.canFlip = false;
            state.attempts++;
            attemptsDisplay.textContent = state.attempts;
            
            const card1 = state.flippedCards[0];
            const card2 = state.flippedCards[1];
            
            const pairId1 = parseInt(card1.getAttribute('data-pair-id'));
            const pairId2 = parseInt(card2.getAttribute('data-pair-id'));
            
            if (pairId1 === pairId2) {
                // Знайшли пару!
                state.matchedPairs.push(pairId1);
                pairsFoundDisplay.textContent = state.matchedPairs.length;
                
                card1.classList.add('matched');
                card2.classList.add('matched');
                
                feedback.innerHTML = `<span class="success">Знайдено пару! Залишилось ${config.pairs - state.matchedPairs.length}</span>`;
                
                if (typeof playSound === 'function') {
                    playSound('success');
                }
                
                // Перевірка на завершення рівня
                if (state.matchedPairs.length === config.pairs) {
                    levelComplete(level, state.attempts, config.pairs);
                }
                
                resetTurn(state);
            } else {
                // Не пара
                feedback.innerHTML = `<span class="error">Не пара! Спробуй ще!</span>`;
                
                if (typeof playSound === 'function') {
                    playSound('error');
                }
                
                // Перевертаємо назад через 1 секунду
                setTimeout(() => {
                    card1.classList.remove('flipped');
                    card2.classList.remove('flipped');
                    resetTurn(state);
                }, 1000);
            }
        }
    }
    
    function resetTurn(state) {
        state.flippedCards = [];
        state.canFlip = true;
    }
    
    function levelComplete(currentLevel, attempts, totalPairs) {
        feedback.innerHTML = `<span class="success">🎉 Рівень ${currentLevel} пройдено! ${attempts} спроб.</span>`;
        
        // Оновлюємо зірки
        const stars = document.querySelectorAll('.star');
        let starsEarned = 3;
        
        if (attempts > totalPairs * 2) {
            starsEarned = 1;
        } else if (attempts > totalPairs * 1.5) {
            starsEarned = 2;
        }
        
        stars.forEach((star, index) => {
            if (index < starsEarned) {
                star.innerHTML = '<i class="fas fa-star"></i>';
                star.classList.add('active');
            }
        });
        
        if (typeof playSound === 'function') {
            playSound('celebration');
        }
    }
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function startMemoryGame() {
    const currentLevel = parseInt(document.getElementById('currentLevel').textContent);
    setupMemoryGame(currentLevel);
    
    document.getElementById('feedback').innerHTML = '<span>Гра розпочалась! Знайди всі пари!</span>';
}

function nextLevelMemory() {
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
        
        setupMemoryGame(currentLevel);
        
        if (currentLevel === 3) {
            setTimeout(() => {
                if (typeof completeGame === 'function') {
                    completeGame(8, 3);
                }
            }, 3000);
        }
    }
}