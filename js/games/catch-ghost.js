// Гра 12: Catch the Ghost
function initializeCatchGhost() {
    console.log('👻 Запуск Catch the Ghost');
    
    const gameContent = document.getElementById('game12Content');
    if (!gameContent) {
        console.error('❌ game12Content не знайдено!');
        return;
    }
    
    gameContent.innerHTML = `
        <div style="text-align: center; padding: 20px; font-family: Arial, sans-serif;">
            <h2 style="color: #6A1B9A; font-size: 48px; margin-bottom: 20px; text-shadow: 3px 3px 0 #E1BEE7;">
                👻 Catch the Ghost
            </h2>
            <p style="font-size: 24px; color: #4A148C; margin-bottom: 30px; font-weight: bold;">
                Лови привида! Він швидко тікає!
            </p>
            
            <!-- ІНФОРМАЦІЙНА ПАНЕЛЬ -->
            <div style="display: flex; justify-content: center; gap: 50px; margin: 30px 0; flex-wrap: wrap;">
                <div style="background: linear-gradient(135deg, #FFD700, #FFA500); padding: 20px 40px; border-radius: 60px; box-shadow: 0 10px 0 #B26A00; display: flex; align-items: center; gap: 15px;">
                    <span style="font-size: 40px;">🎯</span>
                    <div>
                        <div style="font-size: 20px; color: #4A148C;">РАХУНОК</div>
                        <div id="catchScore" style="font-size: 48px; font-weight: bold; color: #4A148C;">0</div>
                    </div>
                </div>
                
                <div style="background: linear-gradient(135deg, #9C27B0, #6A1B9A); padding: 20px 40px; border-radius: 60px; box-shadow: 0 10px 0 #4A0072; display: flex; align-items: center; gap: 15px;">
                    <span style="font-size: 40px;">🎯</span>
                    <div>
                        <div style="font-size: 20px; color: white;">ЦІЛЬ</div>
                        <div style="font-size: 48px; font-weight: bold; color: white;">10</div>
                    </div>
                </div>
            </div>
            
            <!-- ІГРОВЕ ПОЛЕ -->
            <div id="gameBox" style="position: relative; width: 800px; height: 500px; margin: 30px auto; background: linear-gradient(135deg, #1A1A2E, #16213E); border-radius: 40px; border: 8px solid #9C27B0; box-shadow: 0 20px 0 #4A0072, inset 0 0 50px rgba(0,0,0,0.5); overflow: hidden; cursor: pointer;">
                
                <!-- ЗІРКИ (ДЕКОР) -->
                <div style="position: absolute; top: 50px; left: 100px; font-size: 30px; color: white; opacity: 0.5;">⭐</div>
                <div style="position: absolute; top: 150px; right: 100px; font-size: 25px; color: white; opacity: 0.5;">⭐</div>
                <div style="position: absolute; bottom: 100px; left: 200px; font-size: 35px; color: white; opacity: 0.5;">⭐</div>
                
                <!-- ПРИВИД -->
                <div id="targetGhost" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 100px; cursor: pointer; transition: all 0.15s; filter: drop-shadow(0 10px 0 rgba(0,0,0,0.3)); text-shadow: 0 0 20px #FFD700;">
                    👻
                </div>
                
                <!-- ПОВІДОМЛЕННЯ НА ПОЛІ -->
                <div id="gameMessageOverlay" style="position: absolute; top: 20px; left: 0; width: 100%; text-align: center; font-size: 32px; font-weight: bold; color: white; text-shadow: 2px 2px 0 #000; pointer-events: none;">
                    👻 ЛОВИ!
                </div>
            </div>
            
            <!-- КНОПКИ КЕРУВАННЯ -->
            <div style="margin: 40px 0; display: flex; justify-content: center; gap: 30px;">
                <button id="startCatchBtn" onclick="window.startCatchGame()" style="background: linear-gradient(135deg, #4CAF50, #388E3C); color: white; padding: 18px 50px; border: none; border-radius: 60px; font-size: 28px; font-weight: bold; cursor: pointer; box-shadow: 0 12px 0 #1B5E20; transition: all 0.2s; display: flex; align-items: center; gap: 15px;">
                    ▶️ ПОЧАТИ
                </button>
                <button onclick="window.resetCatchGame()" style="background: linear-gradient(135deg, #FF9800, #F57C00); color: white; padding: 18px 50px; border: none; border-radius: 60px; font-size: 28px; font-weight: bold; cursor: pointer; box-shadow: 0 12px 0 #B26A00; transition: all 0.2s; display: flex; align-items: center; gap: 15px;">
                    🔄 ЗАНОВО
                </button>
            </div>
            
            <!-- ПОВІДОМЛЕННЯ -->
            <div id="catchMessage" style="font-size: 32px; margin: 30px 0; min-height: 80px; font-weight: bold; padding: 20px; border-radius: 50px; background: #F3E5F5; display: inline-block; padding: 20px 50px;">
                👻 Натисни ПОЧАТИ!
            </div>
            
            <!-- ІНСТРУКЦІЯ -->
            <div style="background: linear-gradient(135deg, #E1BEE7, #CE93D8); padding: 25px; border-radius: 50px; margin: 40px auto; max-width: 800px; border-left: 15px solid #6A1B9A; box-shadow: 0 10px 0 #4A0072;">
                <div style="display: flex; align-items: center; gap: 25px;">
                    <span style="font-size: 60px;">🎮</span>
                    <div style="text-align: left;">
                        <h3 style="color: white; font-size: 28px; margin-bottom: 10px; text-shadow: 2px 2px 0 #4A0072;">Як грати?</h3>
                        <p style="font-size: 20px; color: white; margin: 5px 0; text-shadow: 1px 1px 0 #4A0072;">
                            1. Натисни "ПОЧАТИ"<br>
                            2. Клацай на привида швидше!<br>
                            3. Привид стрибає по екрану<br>
                            4. Збери 10 привидів - ПЕРЕМОГА!
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Ініціалізація змінних
    window.catchScore = 0;
    window.catchGameActive = false;
    window.catchTimer = null;
    window.ghostSpeed = 600; // мілісекунди
    window.targetScore = 10;
    
    // Ховаємо повідомлення про перемогу
    document.getElementById('catchMessage').innerHTML = '👻 Натисни ПОЧАТИ!';
}

window.startCatchGame = function() {
    console.log('▶️ Гра почалась!');
    
    window.catchGameActive = true;
    window.catchScore = 0;
    window.ghostSpeed = 600;
    
    // Оновлюємо відображення
    document.getElementById('catchScore').textContent = '0';
    document.getElementById('catchMessage').innerHTML = '🎮 ГРА ЙДЕ! ЛОВИ ПРИВИДА!';
    document.getElementById('catchMessage').style.color = '#2196F3';
    document.getElementById('gameMessageOverlay').innerHTML = '👻 ЛОВИ ШВИДШЕ!';
    
    // Змінюємо кнопку старту
    const startBtn = document.getElementById('startCatchBtn');
    startBtn.innerHTML = '⏸️ ГРА ЙДЕ...';
    startBtn.style.background = 'linear-gradient(135deg, #f44336, #D32F2F)';
    startBtn.style.boxShadow = '0 12px 0 #B71C1C';
    
    // Ховаємо привида на 1 секунду, потім показуємо
    const ghost = document.getElementById('targetGhost');
    ghost.style.opacity = '1';
    
    // Запускаємо рух привида
    moveGhost();
    
    // Привид тікає кожні 0.6 секунди
    if (window.catchTimer) clearInterval(window.catchTimer);
    window.catchTimer = setInterval(() => {
        if (window.catchGameActive) {
            moveGhost();
            
            // Збільшуємо швидкість кожні 3 привиди
            if (window.catchScore >= 5) {
                window.ghostSpeed = 450;
            }
            if (window.catchScore >= 8) {
                window.ghostSpeed = 350;
            }
        }
    }, window.ghostSpeed);
};

function moveGhost() {
    if (!window.catchGameActive) return;
    
    const ghost = document.getElementById('targetGhost');
    const box = document.getElementById('gameBox');
    
    // Отримуємо розміри
    const boxWidth = box.clientWidth;
    const boxHeight = box.clientHeight;
    const ghostSize = parseInt(ghost.style.fontSize) || 100;
    
    // Випадкова позиція (не ближче 50px до краю)
    const randomX = Math.max(50, Math.min(boxWidth - ghostSize - 50, Math.random() * (boxWidth - ghostSize - 100) + 50));
    const randomY = Math.max(50, Math.min(boxHeight - ghostSize - 50, Math.random() * (boxHeight - ghostSize - 100) + 50));
    
    // Плавний рух
    ghost.style.transition = 'all 0.15s';
    ghost.style.left = randomX + 'px';
    ghost.style.top = randomY + 'px';
    
    // Випадковий розмір
    const size = 70 + Math.floor(Math.random() * 60);
    ghost.style.fontSize = size + 'px';
    
    // Випадковий поворот
    const rotation = Math.random() * 20 - 10;
    ghost.style.transform = `rotate(${rotation}deg)`;
}

// ЛОВИМО КЛІК НА ПРИВИДА
document.addEventListener('click', function(e) {
    if (e.target.id === 'targetGhost' && window.catchGameActive) {
        // Збільшуємо рахунок
        window.catchScore++;
        document.getElementById('catchScore').textContent = window.catchScore;
        
        // Візуальний ефект
        const ghost = document.getElementById('targetGhost');
        ghost.style.transform = 'scale(1.3)';
        setTimeout(() => {
            ghost.style.transform = 'scale(1)';
        }, 150);
        
        // Повідомлення
        document.getElementById('catchMessage').innerHTML = '🎉 +1 ПРИВИД!';
        document.getElementById('catchMessage').style.color = '#4CAF50';
        
        // Привид тікає
        moveGhost();
        
        // ПЕРЕМОГА!
        if (window.catchScore >= 10) {
            window.catchGameActive = false;
            clearInterval(window.catchTimer);
            
            document.getElementById('catchMessage').innerHTML = '🏆🏆🏆 ТИ ПЕРЕМІГ! 10 ПРИВИДІВ! 🏆🏆🏆';
            document.getElementById('catchMessage').style.color = '#FFD700';
            document.getElementById('gameMessageOverlay').innerHTML = '🏆 ПЕРЕМОГА! 🏆';
            
            const startBtn = document.getElementById('startCatchBtn');
            startBtn.innerHTML = '▶️ ЩЕ РАЗ?';
            startBtn.style.background = 'linear-gradient(135deg, #4CAF50, #388E3C)';
            startBtn.style.boxShadow = '0 12px 0 #1B5E20';
            
            // Анімація привида
            const ghost = document.getElementById('targetGhost');
            ghost.style.fontSize = '120px';
            ghost.style.left = '50%';
            ghost.style.top = '50%';
            ghost.style.transform = 'translate(-50%, -50%) scale(1.2)';
            
            // Завершуємо гру
            setTimeout(() => {
                if (typeof window.completeGame === 'function') {
                    window.completeGame(12, 3);
                }
            }, 2000);
        }
    }
});

window.resetCatchGame = function() {
    console.log('🔄 Скидання гри');
    
    // Зупиняємо гру
    window.catchGameActive = false;
    clearInterval(window.catchTimer);
    
    // Скидаємо рахунок
    window.catchScore = 0;
    window.ghostSpeed = 600;
    document.getElementById('catchScore').textContent = '0';
    
    // Оновлюємо кнопку
    const startBtn = document.getElementById('startCatchBtn');
    startBtn.innerHTML = '▶️ ПОЧАТИ';
    startBtn.style.background = 'linear-gradient(135deg, #4CAF50, #388E3C)';
    startBtn.style.boxShadow = '0 12px 0 #1B5E20';
    
    // Центруємо привида
    const ghost = document.getElementById('targetGhost');
    ghost.style.transition = 'all 0.3s';
    ghost.style.left = '50%';
    ghost.style.top = '50%';
    ghost.style.fontSize = '100px';
    ghost.style.transform = 'translate(-50%, -50%) rotate(0deg)';
    ghost.style.opacity = '1';
    
    // Повідомлення
    document.getElementById('catchMessage').innerHTML = '👻 Гра скинута! Натисни ПОЧАТИ!';
    document.getElementById('catchMessage').style.color = '#6A1B9A';
    document.getElementById('gameMessageOverlay').innerHTML = '👻 ЛОВИ!';
};

// Робимо функції глобальними
window.initializeCatchGhost = initializeCatchGhost;
window.startCatchGame = startCatchGame;
window.resetCatchGame = resetCatchGame;
window.moveGhost = moveGhost;

console.log('✅ Catch the Ghost завантажено!');