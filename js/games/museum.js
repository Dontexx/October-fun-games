// Гра 15: Museum of Colors 
function initializeMuseum() {
    const gameContent = document.getElementById('game15Content');
    
    gameContent.innerHTML += `
        <div class="level-progress">
            <h3>Рівень <span id="currentLevel">1</span> з 3</h3>
            <div class="stars">
                <span class="star"><i class="far fa-star"></i></span>
                <span class="star"><i class="far fa-star"></i></span>
                <span class="star"><i class="far fa-star"></i></span>
            </div>
        </div>
        
        <div class="museum-game" style="text-align: center;">
            <div class="game-info" style="margin: 20px; font-size: 1.2rem;">
                <div>Експонатів розміщено: <span id="placedItems">0</span>/<span id="totalItems">6</span></div>
                <div>Правильно: <span id="correctItems">0</span></div>
            </div>
            
            <div class="museum-halls" id="museumHalls"
                 style="display: flex; justify-content: center; gap: 30px; margin: 40px; flex-wrap: wrap;">
                <!-- Зали музею будуть тут -->
            </div>
            
            <div class="exhibits-container" id="exhibitsContainer"
                 style="display: flex; justify-content: center; gap: 20px; margin: 40px; padding: 30px; background: #F5F5F5; border-radius: 20px; flex-wrap: wrap;">
                <!-- Експонати будуть тут -->
            </div>
            
            <div class="instructions" style="margin: 20px; padding: 15px; background: #FFF3E0; border-radius: 10px;">
                <p><i class="fas fa-landmark"></i> Перетягни кожен експонат у зал його кольору. Кожна зал має свій колір!</p>
            </div>
            
            <div class="controls" style="margin: 20px;">
                <button class="action-btn" onclick="resetMuseum()">
                    <i class="fas fa-redo"></i> Почати знову
                </button>
                <button class="action-btn" onclick="nextLevelMuseum()">
                    <i class="fas fa-forward"></i> Наступний рівень
                </button>
            </div>
            
            <div id="feedback" style="min-height: 40px; margin: 20px; font-size: 1.2rem;"></div>
        </div>
    `;
    
    setupMuseumGame(1);
}

function setupMuseumGame(level) {
    const museumHalls = document.getElementById('museumHalls');
    const exhibitsContainer = document.getElementById('exhibitsContainer');
    const placedItemsDisplay = document.getElementById('placedItems');
    const totalItemsDisplay = document.getElementById('totalItems');
    const correctItemsDisplay = document.getElementById('correctItems');
    const feedback = document.getElementById('feedback');
    
    // Очищаємо
    museumHalls.innerHTML = '';
    exhibitsContainer.innerHTML = '';
    
    // Конфігурація рівнів
    const levels = {
        1: {
            colors: ['#FF9800', '#9C27B0'], // оранжевий, фіолетовий
            itemsPerColor: 3,
            exhibits: [
                { name: 'Гарбуз', emoji: '🎃', color: '#FF9800' },
                { name: 'Апельсин', emoji: '🍊', color: '#FF9800' },
                { name: 'Тигр', emoji: '🐯', color: '#FF9800' },
                { name: 'Виноград', emoji: '🍇', color: '#9C27B0' },
                { name: 'Баклажан', emoji: '🍆', color: '#9C27B0' },
                { name: 'Квітка', emoji: '🌸', color: '#9C27B0' }
            ]
        },
        2: {
            colors: ['#FF9800', '#9C27B0', '#FFD700'], // + золотий
            itemsPerColor: 3,
            exhibits: [
                { name: 'Гарбуз', emoji: '🎃', color: '#FF9800' },
                { name: 'Морква', emoji: '🥕', color: '#FF9800' },
                { name: 'Лисиця', emoji: '🦊', color: '#FF9800' },
                { name: 'Виноград', emoji: '🍇', color: '#9C27B0' },
                { name: 'Слива', emoji: '🍑', color: '#9C27B0' },
                { name: 'Квітка', emoji: '💐', color: '#9C27B0' },
                { name: 'Монета', emoji: '🪙', color: '#FFD700' },
                { name: 'Корона', emoji: '👑', color: '#FFD700' },
                { name: 'Зірка', emoji: '⭐', color: '#FFD700' }
            ]
        },
        3: {
            colors: ['#FF9800', '#9C27B0', '#FFD700', '#795548'], // + коричневий
            itemsPerColor: 3,
            exhibits: [
                { name: 'Гарбуз', emoji: '🎃', color: '#FF9800' },
                { name: 'Мандарин', emoji: '🍊', color: '#FF9800' },
                { name: 'Помаранча', emoji: '🟠', color: '#FF9800' },
                { name: 'Виноград', emoji: '🍇', color: '#9C27B0' },
                { name: 'Фіалка', emoji: '🌷', color: '#9C27B0' },
                { name: 'Лаванда', emoji: '🟣', color: '#9C27B0' },
                { name: 'Монета', emoji: '💰', color: '#FFD700' },
                { name: 'Сонце', emoji: '☀️', color: '#FFD700' },
                { name: 'Мед', emoji: '🍯', color: '#FFD700' },
                { name: 'Ведмідь', emoji: '🐻', color: '#795548' },
                { name: 'Шоколад', emoji: '🍫', color: '#795548' },
                { name: 'Дерево', emoji: '🌳', color: '#795548' }
            ]
        }
    };
    
    const config = levels[level];
    
    // Встановлюємо параметри
    totalItemsDisplay.textContent = config.exhibits.length;
    placedItemsDisplay.textContent = '0';
    correctItemsDisplay.textContent = '0';
    
    // Створюємо зали музею
    config.colors.forEach((color, index) => {
        const hall = document.createElement('div');
        hall.className = 'museum-hall';
        hall.setAttribute('data-color', color);
        hall.setAttribute('data-hall-id', index);
        
        hall.style.cssText = `
            width: 180px;
            min-height: 250px;
            background: ${color};
            border-radius: 20px;
            padding: 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            border: 4px solid ${darkenColor(color, 30)};
            position: relative;
        `;
        
        hall.innerHTML = `
            <div style="font-size: 2.5rem; margin-bottom: 10px;">🏛️</div>
            <div style="font-size: 1rem; color: white; font-weight: bold; background: rgba(0,0,0,0.3); padding: 5px 15px; border-radius: 20px; margin-bottom: 20px;">
                ${getColorName(color)} зал
            </div>
            <div class="hall-exhibits" style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; min-height: 150px;">
                <!-- Експонати в залі -->
            </div>
        `;
        
        museumHalls.appendChild(hall);
        
        // Робимо зал зоною drop
        hall.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.transform = 'scale(1.05)';
            this.style.boxShadow = '0 0 25px rgba(255,255,255,0.5)';
        });
        
        hall.addEventListener('dragleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
        
        hall.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
            
            const exhibitId = e.dataTransfer.getData('text/plain');
            const exhibit = document.getElementById(exhibitId);
            const exhibitColor = exhibit.getAttribute('data-color');
            const hallColor = this.getAttribute('data-color');
            
            // Перевіряємо, чи експонат вже розміщений
            if (exhibit.getAttribute('data-placed') === 'true') {
                feedback.innerHTML = `<span class="error">Цей експонат вже розміщений!</span>`;
                return;
            }
            
            // Знаходимо зал експонатів
            const hallExhibits = this.querySelector('.hall-exhibits');
            
            if (exhibitColor === hallColor) {
                // Правильний зал
                exhibit.setAttribute('data-placed', 'true');
                exhibit.style.opacity = '0.8';
                exhibit.style.cursor = 'default';
                exhibit.draggable = false;
                
                hallExhibits.appendChild(exhibit);
                
                // Оновлюємо лічильники
                const placed = parseInt(placedItemsDisplay.textContent) + 1;
                const correct = parseInt(correctItemsDisplay.textContent) + 1;
                placedItemsDisplay.textContent = placed;
                correctItemsDisplay.textContent = correct;
                
                feedback.innerHTML = `<span class="success">${exhibit.getAttribute('data-name')} правильно розміщений у ${getColorName(hallColor)} залі!</span>`;
                
                if (typeof playSound === 'function') {
                    playSound('success');
                }
                
                // Перевіряємо завершення рівня
                if (placed >= config.exhibits.length) {
                    completeMuseumLevel(level, correct, placed);
                }
            } else {
                // Неправильний зал
                feedback.innerHTML = `<span class="error">${exhibit.getAttribute('data-name')} не підходить до ${getColorName(hallColor)} залу!</span>`;
                
                if (typeof playSound === 'function') {
                    playSound('error');
                }
                
                // Анімація повернення
                exhibit.style.transition = 'all 0.5s';
                exhibit.style.transform = 'translate(0, 0)';
                
                setTimeout(() => {
                    exhibit.style.transition = '';
                    exhibitsContainer.appendChild(exhibit);
                }, 500);
                
                // Оновлюємо лічильник розміщених
                const placed = parseInt(placedItemsDisplay.textContent) + 1;
                placedItemsDisplay.textContent = placed;
                
                if (placed >= config.exhibits.length) {
                    completeMuseumLevel(level, correctItemsDisplay.textContent, placed);
                }
            }
        });
    });
    
    // Створюємо експонати
    const shuffledExhibits = shuffleArray([...config.exhibits]);
    
    shuffledExhibits.forEach((exhibit, index) => {
        const exhibitElement = document.createElement('div');
        exhibitElement.id = `exhibit-${index}`;
        exhibitElement.className = 'museum-exhibit';
        exhibitElement.setAttribute('draggable', 'true');
        exhibitElement.setAttribute('data-color', exhibit.color);
        exhibitElement.setAttribute('data-name', exhibit.name);
        exhibitElement.setAttribute('data-placed', 'false');
        
        exhibitElement.style.cssText = `
            width: 100px;
            height: 120px;
            background: white;
            border: 3px solid ${exhibit.color};
            border-radius: 15px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            cursor: move;
            font-size: 2rem;
            transition: all 0.3s;
        `;
        
        exhibitElement.innerHTML = `
            <div>${exhibit.emoji}</div>
            <div style="font-size: 0.8rem; margin-top: 5px; color: #666; text-align: center;">${exhibit.name}</div>
        `;
        
        exhibitsContainer.appendChild(exhibitElement);
        
        // Drag функціонал
        exhibitElement.addEventListener('dragstart', function(e) {
            if (this.getAttribute('data-placed') === 'true') {
                e.preventDefault();
                return;
            }
            e.dataTransfer.setData('text/plain', this.id);
            this.style.opacity = '0.5';
            this.style.transform = 'scale(1.1)';
        });
        
        exhibitElement.addEventListener('dragend', function() {
            this.style.opacity = '1';
            this.style.transform = 'scale(1)';
        });
    });
}

function getColorName(color) {
    const colors = {
        '#FF9800': 'Помаранчевий',
        '#9C27B0': 'Фіолетовий',
        '#FFD700': 'Золотий',
        '#795548': 'Коричневий'
    };
    return colors[color] || 'Кольоровий';
}

function darkenColor(color, percent) {
    const num = parseInt(color.slice(1), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) - amt;
    const G = (num >> 8 & 0x00FF) - amt;
    const B = (num & 0x0000FF) - amt;
    
    return '#' + (
        0x1000000 +
        (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255)
    ).toString(16).slice(1);
}

function completeMuseumLevel(level, correct, total) {
    const feedback = document.getElementById('feedback');
    const percentage = (correct / total) * 100;
    
    feedback.innerHTML = `<span class="success">Рівень ${level} завершено! ${correct} з ${total} експонатів правильно розміщено (${Math.round(percentage)}%)!</span>`;
    
    // Оновлюємо зірки
    const stars = document.querySelectorAll('.star');
    let starsEarned = 0;
    
    if (percentage >= 90) starsEarned = 3;
    else if (percentage >= 70) starsEarned = 2;
    else if (percentage >= 50) starsEarned = 1;
    
    stars.forEach((star, index) => {
        if (index < starsEarned) {
            star.innerHTML = '<i class="fas fa-star"></i>';
            star.classList.add('active');
        }
    });
    
    // Світлове шоу
    if (percentage >= 80) {
        const halls = document.querySelectorAll('.museum-hall');
        halls.forEach((hall, index) => {
            setTimeout(() => {
                hall.style.animation = 'celebrate 1s';
                hall.style.boxShadow = '0 0 30px white';
                
                setTimeout(() => {
                    hall.style.animation = '';
                    hall.style.boxShadow = '';
                }, 1000);
            }, index * 300);
        });
    }
    
    if (typeof playSound === 'function') {
        playSound('celebration');
    }
}

function resetMuseum() {
    const currentLevel = parseInt(document.getElementById('currentLevel').textContent);
    setupMuseumGame(currentLevel);
}

function nextLevelMuseum() {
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
        
        setupMuseumGame(currentLevel);
        
        if (currentLevel === 3) {
            setTimeout(() => {
                if (typeof completeGame === 'function') {
                    completeGame(15, 3);
                }
            }, 3000);
        }
    }
}