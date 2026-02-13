// Гра 13: Leaf Orchestra
function initializeOrchestra() {
    const gameContent = document.getElementById('game13Content');
    
    gameContent.innerHTML += `
        <div class="level-progress">
            <h3>Рівень <span id="currentLevel">1</span> з 3</h3>
            <div class="stars">
                <span class="star"><i class="far fa-star"></i></span>
                <span class="star"><i class="far fa-star"></i></span>
                <span class="star"><i class="far fa-star"></i></span>
            </div>
        </div>
        
        <div class="orchestra-game" style="text-align: center;">
            <div class="game-info" style="margin: 20px; font-size: 1.2rem;">
                <div>Мелодія: <span id="melodyNumber">1</span>/<span id="totalMelodies">3</span></div>
                <div>Ноти зіграно: <span id="notesPlayed">0</span></div>
            </div>
            
            <div class="tree-container" id="treeContainer"
                 style="width: 800px; height: 500px; margin: 20px auto; position: relative; background: linear-gradient(to bottom, #87CEEB, #E0F7FA); border-radius: 20px; overflow: hidden;">
                <!-- Дерево з листям -->
                <div style="position: absolute; bottom: 0; width: 100%; height: 30%; background: #8D6E63;"></div>
                <div id="treeTrunk" style="position: absolute; bottom: 30%; left: 50%; transform: translateX(-50%); width: 100px; height: 200px; background: #795548; border-radius: 50px 50px 0 0;"></div>
                <div id="leavesContainer" style="position: absolute; top: 50px; left: 50%; transform: translateX(-50%); width: 500px; height: 300px;">
                    <!-- Листя буде додано динамічно -->
                </div>
            </div>
            
            <div class="controls" style="margin: 20px; display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
                <button class="action-btn" id="playWindBtn">
                    <i class="fas fa-wind"></i> Вітер
                </button>
                <button class="action-btn" onclick="recordMelody()">
                    <i class="fas fa-record-vinyl"></i> Записати
                </button>
                <button class="action-btn" onclick="playMelody()">
                    <i class="fas fa-play"></i> Відтворити
                </button>
                <button class="action-btn" onclick="nextLevelOrchestra()">
                    <i class="fas fa-forward"></i> Наступний рівень
                </button>
            </div>
            
            <div class="melody-display" style="margin: 20px; padding: 15px; background: #FFF3E0; border-radius: 10px;">
                <h4>Повтори мелодію:</h4>
                <div id="targetMelody" style="font-size: 2rem; margin: 10px;"></div>
                <div id="userMelody" style="font-size: 2rem; margin: 10px; color: #FF9800;"></div>
            </div>
            
            <div id="feedback" style="min-height: 40px; margin: 20px; font-size: 1.2rem;"></div>
        </div>
    `;
    
    setupOrchestraGame(1);
}

function setupOrchestraGame(level) {
    const leavesContainer = document.getElementById('leavesContainer');
    const melodyNumberDisplay = document.getElementById('melodyNumber');
    const totalMelodiesDisplay = document.getElementById('totalMelodies');
    const notesPlayedDisplay = document.getElementById('notesPlayed');
    const targetMelodyDisplay = document.getElementById('targetMelody');
    const userMelodyDisplay = document.getElementById('userMelody');
    const playWindBtn = document.getElementById('playWindBtn');
    const feedback = document.getElementById('feedback');
    
    // Очищаємо
    leavesContainer.innerHTML = '';
    userMelodyDisplay.textContent = '';
    
    // Конфігурація рівнів
    const levels = {
        1: {
            leaves: 5,
            colors: ['#FF9800', '#8BC34A'],
            melodyLength: 3,
            totalMelodies: 3
        },
        2: {
            leaves: 8,
            colors: ['#FF9800', '#8BC34A', '#2196F3'],
            melodyLength: 4,
            totalMelodies: 4
        },
        3: {
            leaves: 12,
            colors: ['#FF9800', '#8BC34A', '#2196F3', '#9C27B0'],
            melodyLength: 5,
            totalMelodies: 5
        }
    };
    
    const config = levels[level];
    
    // Встановлюємо параметри
    totalMelodiesDisplay.textContent = config.totalMelodies;
    melodyNumberDisplay.textContent = '1';
    notesPlayedDisplay.textContent = '0';
    
    // Створюємо листя
    const leaves = [];
    const notes = ['♪', '♫', '♬', '🎵', '🎶', '🎼'];
    
    for (let i = 0; i < config.leaves; i++) {
        const leaf = document.createElement('div');
        const color = config.colors[Math.floor(Math.random() * config.colors.length)];
        const size = 60 + Math.random() * 40;
        const rotation = Math.random() * 360;
        const note = notes[Math.floor(Math.random() * notes.length)];
        
        leaf.className = 'orchestra-leaf';
        leaf.setAttribute('data-note', note);
        leaf.setAttribute('data-color', color);
        leaf.setAttribute('data-index', i);
        
        leaf.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50% 0 50% 0;
            top: ${Math.random() * 200}px;
            left: ${Math.random() * 450}px;
            transform: rotate(${rotation}deg);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: ${size * 0.4}px;
            cursor: pointer;
            color: white;
            font-weight: bold;
            transition: all 0.3s;
            box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        `;
        
        leaf.textContent = note;
        
        leavesContainer.appendChild(leaf);
        leaves.push(leaf);
        
        // Обробник кліку для листя
        leaf.addEventListener('click', function() {
            playLeafNote(this);
        });
    }
    
    // Стан гри
    let gameState = {
        currentMelody: 1,
        targetMelody: [],
        userMelody: [],
        notesPlayed: 0,
        recording: false,
        recordedMelody: []
    };
    
    // Генеруємо цільову мелодію
    generateTargetMelody();
    
    // Функція відтворення ноти листка
    function playLeafNote(leaf) {
        const note = leaf.getAttribute('data-note');
        const color = leaf.getAttribute('data-color');
        
        // Анімація листка
        leaf.style.transform = 'scale(1.2) rotate(0deg)';
        leaf.style.boxShadow = '0 0 20px ' + color;
        
        // Відтворення звуку (імітація)
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        // Налаштування звуку залежно від кольору
        let frequency = 440; // Ля 4-ї октави
        
        switch(color) {
            case '#FF9800': frequency = 523.25; // До
                break;
            case '#8BC34A': frequency = 587.33; // Ре
                break;
            case '#2196F3': frequency = 659.25; // Мі
                break;
            case '#9C27B0': frequency = 698.46; // Фа
                break;
        }
        
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.5);
        
        // Оновлюємо стан гри
        gameState.notesPlayed++;
        notesPlayedDisplay.textContent = gameState.notesPlayed;
        
        if (gameState.recording) {
            gameState.recordedMelody.push(note);
            userMelodyDisplay.textContent = gameState.recordedMelody.join(' ');
        }
        
        // Додаємо до мелодії користувача
        gameState.userMelody.push(note);
        userMelodyDisplay.textContent = gameState.userMelody.join(' ');
        
        // Перевіряємо відповідність цільовій мелодії
        checkMelodyMatch();
        
        // Повертаємо листок в початковий стан
        setTimeout(() => {
            const rotation = Math.random() * 360;
            leaf.style.transform = `rotate(${rotation}deg) scale(1)`;
            leaf.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
        }, 300);
        
        if (typeof playSound === 'function') {
            playSound('click');
        }
    }
    
    function generateTargetMelody() {
        gameState.targetMelody = [];
        gameState.userMelody = [];
        userMelodyDisplay.textContent = '';
        
        for (let i = 0; i < config.melodyLength; i++) {
            const randomLeaf = leaves[Math.floor(Math.random() * leaves.length)];
            const note = randomLeaf.getAttribute('data-note');
            gameState.targetMelody.push(note);
        }
        
        targetMelodyDisplay.textContent = gameState.targetMelody.join(' ');
        feedback.innerHTML = `<span>Повтори мелодію: ${gameState.targetMelody.join(' ')}</span>`;
    }
    
    function checkMelodyMatch() {
        // Перевіряємо, чи користувач відтворив достатньо нот
        if (gameState.userMelody.length === gameState.targetMelody.length) {
            // Порівнюємо мелодії
            let correct = true;
            for (let i = 0; i < gameState.targetMelody.length; i++) {
                if (gameState.userMelody[i] !== gameState.targetMelody[i]) {
                    correct = false;
                    break;
                }
            }
            
            if (correct) {
                feedback.innerHTML = `<span class="success">Чудово! Ти правильно відтворив мелодію!</span>`;
                
                // Оновлюємо зірки
                const stars = document.querySelectorAll('.star');
                const melodyNumber = parseInt(melodyNumberDisplay.textContent);
                
                stars.forEach((star, index) => {
                    if (index < melodyNumber) {
                        star.innerHTML = '<i class="fas fa-star"></i>';
                        star.classList.add('active');
                    }
                });
                
                if (typeof playSound === 'function') {
                    playSound('success');
                }
                
                // Переходимо до наступної мелодії
                gameState.currentMelody++;
                melodyNumberDisplay.textContent = gameState.currentMelody;
                
                if (gameState.currentMelody <= config.totalMelodies) {
                    setTimeout(() => {
                        generateTargetMelody();
                    }, 1500);
                } else {
                    // Рівень завершено
                    completeOrchestraLevel(level);
                }
            } else {
                feedback.innerHTML = `<span class="error">Не правильно! Спробуй ще раз.</span>`;
                gameState.userMelody = [];
                userMelodyDisplay.textContent = '';
                
                if (typeof playSound === 'function') {
                    playSound('error');
                }
            }
        }
    }
    
    function completeOrchestraLevel(currentLevel) {
        feedback.innerHTML = `<span class="success">Рівень ${currentLevel} пройдено! ${config.totalMelodies} мелодій відтворено правильно!</span>`;
        
        if (typeof playSound === 'function') {
            playSound('celebration');
        }
    }
    
    // Функція вітру
    playWindBtn.onclick = function() {
        feedback.innerHTML = `<span>💨 Вітер грає мелодію...</span>`;
        
        // Відтворюємо цільову мелодію автоматично
        let delay = 0;
        gameState.targetMelody.forEach((note, index) => {
            setTimeout(() => {
                // Знаходимо листок з цією нотою
                const leaf = Array.from(leaves).find(l => 
                    l.getAttribute('data-note') === note
                );
                if (leaf) {
                    playLeafNote(leaf);
                }
            }, delay);
            delay += 500;
        });
    };
}

function recordMelody() {
    const feedback = document.getElementById('feedback');
    feedback.innerHTML = `<span>🎤 Запис почався... Клацай на листочки!</span>`;
    
    // Тут можна додати логіку запису
    if (typeof playSound === 'function') {
        playSound('click');
    }
}

function playMelody() {
    const feedback = document.getElementById('feedback');
    feedback.innerHTML = `<span>▶️ Відтворення записаної мелодії...</span>`;
    
    // Тут можна додати логіку відтворення
    if (typeof playSound === 'function') {
        playSound('click');
    }
}

function nextLevelOrchestra() {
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
        
        setupOrchestraGame(currentLevel);
        
        if (currentLevel === 3) {
            setTimeout(() => {
                if (typeof completeGame === 'function') {
                    completeGame(13, 3);
                }
            }, 3000);
        }
    }
}