// Глобальні змінні
let soundEnabled = true;
let musicEnabled = true;
let gameProgress = JSON.parse(localStorage.getItem('autumnGamesProgress')) || {
    completedGames: [],
    playTime: 0,
    scores: {},
    achievements: []
};

// DOM елементи
const soundBtn = document.getElementById('soundToggle');
const helpBtn = document.getElementById('helpBtn');
const parentBtn = document.getElementById('parentBtn');
const gameContainer = document.getElementById('gameContainer');
const gamesGrid = document.querySelector('.games-grid');
const navItems = document.querySelectorAll('.nav-item');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');

// Ініціалізація
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    setupEventListeners();
    checkTimeOfDay();
    preloadAssets();
});

// Налаштування слухачів подій
function setupEventListeners() {
    // Кнопка звуку
    soundBtn.addEventListener('click', function() {
        soundEnabled = !soundEnabled;
        this.innerHTML = soundEnabled ? 
            '<i class="fas fa-volume-up"></i>' : 
            '<i class="fas fa-volume-mute"></i>';
        this.style.background = soundEnabled ? '#ff9d00' : '#666';
        
        if (soundEnabled) {
            playSound('click');
        }
    });
    
    // Кнопка допомоги
    helpBtn.addEventListener('click', function() {
        document.getElementById('helpModal').style.display = 'flex';
        playSound('click');
    });
    
    // Кнопка для батьків
    parentBtn.addEventListener('click', function() {
        document.getElementById('parentModal').style.display = 'flex';
        playSound('click');
    });
    
    // Закриття модальних вікон
    document.querySelector('.close-modal').addEventListener('click', function() {
        document.getElementById('parentModal').style.display = 'none';
    });
    
    document.querySelector('.close-help').addEventListener('click', function() {
        document.getElementById('helpModal').style.display = 'none';
    });
    
    // Клік поза модальним вікном
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('parentModal');
        const helpModal = document.getElementById('helpModal');
        
        if (event.target === modal) {
            modal.style.display = 'none';
        }
        if (event.target === helpModal) {
            helpModal.style.display = 'none';
        }
    });
    
    // Навігація по категоріям
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // Видаляємо активний клас у всіх
            navItems.forEach(i => i.classList.remove('active'));
            // Додаємо активний клас поточному
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            filterGames(filter);
            playSound('click');
        });
    });
    
    // Пароль для батьків
    document.getElementById('submitPassword').addEventListener('click', function() {
        const password = document.getElementById('parentPassword').value;
        if (password === 'october2026') {
            showParentDashboard();
        } else {
            alert('Неправильний пароль! Спробуйте ще раз.');
            playSound('error');
        }
    });
}

// Фільтрація ігор за складністю
function filterGames(difficulty) {
    const gameCards = document.querySelectorAll('.game-card');
    
    gameCards.forEach(card => {
        if (difficulty === 'all' || card.getAttribute('data-difficulty') === difficulty) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            }, 100);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.8)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

// Завантаження гри
function loadGame(gameNumber) {
    playSound('game-start');
    
    // Приховуємо головну сітку
    document.querySelector('.container').style.display = 'none';
    
    // Створюємо ігровий інтерфейс
    gameContainer.style.display = 'block';
    gameContainer.innerHTML = createGameTemplate(gameNumber);
    
    // Ініціалізуємо гру
    initializeGame(gameNumber);
}

// Створення шаблону гри
function createGameTemplate(gameNumber) {
    const games = {
        1: {
            title: 'Shape Monsters',
            description: 'Розташуй монстра-фігуру у правильну будівлю'
        },
        2: {
            title: 'Halloween Dress-Up',
            description: 'Одягни персонажа до свята'
        },
        3: {
            title: 'Falling Leaves',
            description: 'Збери опалі листя'
        },
        4: {
            title: 'Match the Shadows',
            description: 'Знайди тіні за співпадінням'
        },
        5: {
            title: 'Kids in Leaf Pile',
            description: 'Збери пазл з дітьми в листі'
        },
        6: {
            title: 'Cute Pumpkin',
            description: 'Розфарбуй милого гарбуза'
        },
        7: {
            title: 'Rake the Leaves!',
            description: 'Збери листя граблями'
        },
        8: {
            title: 'Match the Building',
            description: 'Знайди пари будівля-предмет'
        },
        9: {
            title: 'Weather Helper',
            description: 'Допоможи підготуватися до погоди'
        },
        10: {
            title: 'Pumpkin Patch Counter',
            description: 'Порахуй гарбузи на полі'
        },
        11: {
            title: 'Ghost Color Sort',
            description: 'Відведи привида до будинку його кольору'
        },
        12: {
            title: 'Catch Ghost',
            description: 'Спіймай швидкого привида'
        },
        13: {
            title: 'Leaf Orchestra',
            description: 'Створи музику з листя'
        },
        14: {
            title: 'Pack for Autumn Walk',
            description: 'Збери рюкзак для прогулянки'
        },
        15: {
            title: 'Museum of Colors',
            description: 'Розмісти предмети за кольорами'
        }
    };
    
    const game = games[gameNumber];
    
    return `
        <div class="game-header">
            <div>
                <h2>${game.title}</h2>
                <p>${game.description}</p>
            </div>
            <button class="back-btn" onclick="closeGame()">
                <i class="fas fa-arrow-left"></i> На головну
            </button>
        </div>
        <div class="game-content" id="game${gameNumber}Content">
            <div class="instructions">
                <p><i class="fas fa-lightbulb"></i> ${getGameInstruction(gameNumber)}</p>
            </div>
            <!-- Тут буде завантажена гра -->
        </div>
    `;
}

// Отримання інструкції для гри
function getGameInstruction(gameNumber) {
    const instructions = {
        1: 'Перетягни монстра-фігуру на будівлю з таким самим отвором. Спробуй всі три форми!',
        2: 'Клацай на одяг, щоб одягнути персонажа. Можна комбінувати різні речі!',
        3: 'Слухай пісню і клацай на листочки, коли почуєш слова про них.',
        4: 'Перетягуй очі, носи та роти на гарбуз, щоб створити кумедне обличчя.',
        5: 'Перетягуй шматочки пазлу на їхнє місце. Почни з кутів!',
        6: 'Обирай колір і клацай на ділянки гарбуза, щоб їх зафарбувати.',
        7: 'Рухай мишею, щоб згрібати листя граблями. Збирай якомога більше!',
        8: 'Знайди дві однакові картки. Пам\'ятай, де що лежить!',
        9: 'Обери одяг, який підходить для показаної погоди.',
        10: 'Порахуй гарбузи на полі і натисни на правильну цифру.',
        11: 'Перетягни кожного привида в будинок його кольору.',
        12: 'Клацай на різні місця в будинку, щоб знайти схованого привида.',
        13: 'Клацай на листочки, щоб створити музику. Спробуй кнопку "Вітер"!',
        14: 'Обери речі, які знадобляться для прогулянки за такої погоди.',
        15: 'Сортуй предмети за кольорами. Кожен предмет у свою вітрину.'
    };
    
    return instructions[gameNumber] || 'Грай і навчайся!';
}

// Закриття гри
function closeGame() {
    playSound('click');
    gameContainer.style.display = 'none';
    document.querySelector('.container').style.display = 'block';
    
    // Зберігаємо прогрес
    saveProgress();
}

// Оновлення прогресу
function updateProgress() {
    const completed = gameProgress.completedGames.length;
    const total = 15;
    const percentage = (completed / total) * 100;
    
    progressFill.style.width = `${percentage}%`;
    progressText.textContent = `${completed}/${total} ігор завершено`;
    
    // Оновлюємо відображення завершених ігор
    document.querySelectorAll('.game-card').forEach(card => {
        const gameId = card.getAttribute('data-game');
        if (gameProgress.completedGames.includes(parseInt(gameId))) {
            card.classList.add('completed');
            const btn = card.querySelector('.play-btn');
            btn.innerHTML = '<i class="fas fa-check"></i> Завершено';
            btn.style.background = '#4CAF50';
        }
    });
}

// Збереження прогресу
function saveProgress() {
    localStorage.setItem('autumnGamesProgress', JSON.stringify(gameProgress));
}

// Відтворення звуків
function playSound(soundType) {
    if (!soundEnabled) return;
    
    const sounds = {
        'click': new Audio('assets/sounds/click.mp3'),
        'success': new Audio('assets/sounds/success.mp3'),
        'error': new Audio('assets/sounds/error.mp3'),
        'game-start': new Audio('assets/sounds/game-start.mp3'),
        'celebration': new Audio('assets/sounds/celebration.mp3')
    };
    
    if (sounds[soundType]) {
        sounds[soundType].play().catch(e => console.log('Аудіо не може бути відтворено'));
    }
}

// Перевірка часу доби
function checkTimeOfDay() {
    const hour = new Date().getHours();
    if (hour >= 18 || hour < 6) {
        document.body.classList.add('night-mode');
    }
}

// Попереднє завантаження ресурсів
function preloadAssets() {
    console.log('Завантаження ресурсів...');
    // Тут можна додати прелоадинг картинок
}

// Показ панелі для батьків
function showParentDashboard() {
    document.querySelector('.password-section').style.display = 'none';
    document.getElementById('parentDashboard').style.display = 'block';
    
    // Оновлюємо статистику
    document.getElementById('totalTime').textContent = 
        `${Math.floor(gameProgress.playTime / 60)} хв`;
    document.getElementById('completedGames').textContent = 
        `${gameProgress.completedGames.length}`;
    
    // Знаходимо улюблену гру (за кількістю запусків)
    if (gameProgress.scores && Object.keys(gameProgress.scores).length > 0) {
        const favorite = Object.entries(gameProgress.scores)
            .reduce((a, b) => a[1] > b[1] ? a : b);
        document.getElementById('favoriteGame').textContent = 
            `Гра ${favorite[0]}`;
    }
}

// Ініціалізація конкретної гри
function initializeGame(gameNumber) {
    switch(gameNumber) {
        case 1:
            initializeShapeMonsters();
            break;
        case 2:
            initializeDressUp();
            break;
        case 3:
            initializeFallingLeaves();
            break;
        case 4:
            initializeShadows();
            break;
        case 5:
            initializePuzzle();
            break;
        case 6:
            initializeColoring();
            break;
        case 7:
            initializeRakeLeaves();
            break;
        case 8:
            initializeMemory();
            break;
        case 9:
            initializeWeather();
            break;
        case 10:
            initializeCounting();
            break;
        case 11:
            initializeGhostSort();
            break;
        case 12:
            initializeCatchGhost();
            break;
        case 13:
            initializeOrchestra();
            break;
        case 14:
            initializePacking();
            break;
        case 15:
            initializeMuseum();
            break;
        // Тут будуть ініціалізації для інших ігор
        default:
            console.log(`Гра ${gameNumber} готується...`);
            document.getElementById(`game${gameNumber}Content`).innerHTML += `
                <div style="text-align: center; padding: 50px;">
                    <i class="fas fa-cog fa-spin fa-3x" style="color: #ff9d00;"></i>
                    <h3>Гра готується...</h3>
                    <p>Ця гра скоро буде доступна!</p>
                </div>
            `;
    }
}

// Функція завершення гри
function completeGame(gameNumber, score = 0) {
    if (!gameProgress.completedGames.includes(gameNumber)) {
        gameProgress.completedGames.push(gameNumber);
        gameProgress.scores[gameNumber] = score;
        saveProgress();
        updateProgress();
        
        playSound('celebration');
        
        // Показуємо повідомлення про успіх
        const message = document.createElement('div');
        message.className = 'success-message';
        message.innerHTML = `
            <h3><i class="fas fa-star"></i> Вітаємо!</h3>
            <p>Ви завершили гру! Отримано ${score} зірок.</p>
            <button onclick="this.parentElement.remove()">OK</button>
        `;
        document.getElementById(`game${gameNumber}Content`).appendChild(message);
    }
}