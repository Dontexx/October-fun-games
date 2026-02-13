// Гра 10: Pumpkin Patch Counter
function initializeCounting() {
    console.log('🚀 Запуск гри Pumpkin Patch Counter');
    
    const gameContent = document.getElementById('game10Content');
    if (!gameContent) {
        console.error('❌ Не знайдено game10Content!');
        return;
    }
    
    gameContent.innerHTML = `
        <div style="text-align: center; padding: 30px;">
            <h2 style="color: #FF5722; font-size: 2.5rem;">🎃 Pumpkin Patch 🎃</h2>
            
            <!-- Рівні -->
            <div style="display: flex; justify-content: center; gap: 20px; margin: 30px;">
                <button onclick="setLevel(1)" style="background: #FF9800; color: white; padding: 15px 30px; border: none; border-radius: 30px; font-size: 1.2rem; cursor: pointer;">Рівень 1</button>
                <button onclick="setLevel(2)" style="background: #FF9800; color: white; padding: 15px 30px; border: none; border-radius: 30px; font-size: 1.2rem; cursor: pointer;">Рівень 2</button>
                <button onclick="setLevel(3)" style="background: #FF9800; color: white; padding: 15px 30px; border: none; border-radius: 30px; font-size: 1.2rem; cursor: pointer;">Рівень 3</button>
            </div>
            
            <!-- Поле з гарбузами -->
            <div id="pumpkinField" style="width: 800px; height: 400px; margin: 20px auto; background: #FFE0B2; border: 5px solid #FF9800; border-radius: 30px; position: relative; overflow: hidden;">
                <div style="position: absolute; bottom: 0; width: 100%; height: 60px; background: #4CAF50;"></div>
                <div id="pumpkinsContainer" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></div>
            </div>
            
            <!-- Кнопки з цифрами -->
            <div style="margin: 30px;">
                <h3 style="color: #FF5722;">Скільки гарбузів?</h3>
                <div id="numberButtons" style="display: flex; gap: 20px; justify-content: center; margin: 20px;"></div>
            </div>
            
            <!-- Результат -->
            <div id="feedback" style="font-size: 1.5rem; margin: 30px; min-height: 60px;"></div>
            
            <!-- Кнопка скидання -->
            <button onclick="resetGame()" style="background: #2196F3; color: white; padding: 15px 40px; border: none; border-radius: 30px; font-size: 1.2rem; cursor: pointer; margin: 20px;">
                🎮 Нова гра
            </button>
        </div>
    `;
    
    // Запускаємо 1 рівень
    window.currentLevel = 1;
    window.maxPumpkins = 5;
    startNewQuestion();
}

function startNewQuestion() {
    console.log('Генеруємо нове питання, рівень:', window.currentLevel);
    
    const container = document.getElementById('pumpkinsContainer');
    const buttonsDiv = document.getElementById('numberButtons');
    
    if (!container || !buttonsDiv) {
        console.error('❌ Не знайдено контейнери!');
        return;
    }
    
    // Очищаємо
    container.innerHTML = '';
    buttonsDiv.innerHTML = '';
    
    // Визначаємо кількість гарбузів
    let min, max, options;
    if (window.currentLevel === 1) {
        min = 1; max = 5; options = 3;
    } else if (window.currentLevel === 2) {
        min = 3; max = 8; options = 4;
    } else {
        min = 5; max = 12; options = 5;
    }
    
    // Правильна відповідь
    const correctAnswer = Math.floor(Math.random() * (max - min + 1)) + min;
    window.correctAnswer = correctAnswer;
    
    console.log('Правильна відповідь:', correctAnswer);
    
    // Створюємо гарбузи
    for (let i = 0; i < correctAnswer; i++) {
        const pumpkin = document.createElement('div');
        pumpkin.innerHTML = '🎃';
        pumpkin.style.cssText = `
            position: absolute;
            left: ${Math.random() * 700 + 50}px;
            top: ${Math.random() * 250 + 30}px;
            font-size: 3.5rem;
            transform: rotate(${Math.random() * 30 - 15}deg);
            cursor: pointer;
            transition: all 0.3s;
        `;
        pumpkin.onclick = function() {
            this.style.transform = 'scale(1.3)';
            setTimeout(() => this.style.transform = 'scale(1)', 300);
        };
        container.appendChild(pumpkin);
    }
    
    // Створюємо варіанти відповідей
    const answers = [correctAnswer];
    while (answers.length < options) {
        const wrong = Math.floor(Math.random() * (max - min + 1)) + min;
        if (!answers.includes(wrong)) answers.push(wrong);
    }
    
    // Перемішуємо
    for (let i = answers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [answers[i], answers[j]] = [answers[j], answers[i]];
    }
    
    // Кнопки
    answers.forEach(num => {
        const btn = document.createElement('button');
        btn.textContent = num;
        btn.style.cssText = `
            width: 80px;
            height: 80px;
            font-size: 2rem;
            background: #FF9800;
            color: white;
            border: none;
            border-radius: 20px;
            cursor: pointer;
            margin: 5px;
            box-shadow: 0 5px 0 #F57C00;
            transition: all 0.1s;
        `;
        btn.onmouseover = () => btn.style.transform = 'translateY(-3px)';
        btn.onmouseout = () => btn.style.transform = 'translateY(0)';
        btn.onclick = () => checkAnswer(parseInt(btn.textContent));
        buttonsDiv.appendChild(btn);
    });
}

function checkAnswer(answer) {
    const feedback = document.getElementById('feedback');
    
    if (answer === window.correctAnswer) {
        feedback.innerHTML = '<span style="color: #4CAF50; font-size: 2rem;">ПРАВИЛЬНО! Молодець!</span>';
        // Анімація гарбузів
        const pumpkins = document.querySelectorAll('#pumpkinsContainer div');
        pumpkins.forEach((p, i) => {
            setTimeout(() => {
                p.style.transform = 'scale(1.5)';
                setTimeout(() => p.style.transform = 'scale(1)', 300);
            }, i * 100);
        });
        // Нове питання
        setTimeout(startNewQuestion, 2000);
    } else {
        feedback.innerHTML = '<span style="color: #f44336; font-size: 2rem;">❌ Спробуй ще раз!</span>';
    }
}

function setLevel(level) {
    window.currentLevel = level;
    if (level === 1) window.maxPumpkins = 5;
    else if (level === 2) window.maxPumpkins = 8;
    else window.maxPumpkins = 12;
    startNewQuestion();
}

function resetGame() {
    startNewQuestion();
    document.getElementById('feedback').innerHTML = '';
}

// Робимо функції глобальними
window.initializeCounting = initializeCounting;
window.setLevel = setLevel;
window.resetGame = resetGame;
window.startNewQuestion = startNewQuestion;
window.checkAnswer = checkAnswer;

console.log('✅ Код гри Pumpkin Patch Counter завантажено!');