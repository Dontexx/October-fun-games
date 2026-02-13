// Гра 4: Match the Shadows
function initializeShadows() {
    console.log('🎮 Запуск Match the Shadows');
    
    const gameContent = document.getElementById('game4Content');
    if (!gameContent) {
        console.error('❌ game4Content не знайдено!');
        return;
    }
    
    gameContent.innerHTML = `
        <div style="text-align: center; padding: 15px; font-family: Arial, sans-serif;">
            <h2 style="color: #5E35B1; font-size: 32px; margin-bottom: 5px; text-shadow: 2px 2px 0 #D1C4E9;">
                🌓 Match the Shadows
            </h2>
            <p style="font-size: 16px; color: #4527A0; margin-bottom: 15px; font-weight: bold;">
                Знайди тінь! / Find the shadow!
            </p>
            
            <!-- ІНФОРМАЦІЙНА ПАНЕЛЬ -->
            <div style="display: flex; justify-content: center; gap: 20px; margin: 15px 0; flex-wrap: wrap;">
                <div style="background: linear-gradient(135deg, #7E57C2, #5E35B1); padding: 8px 20px; border-radius: 40px; box-shadow: 0 5px 0 #4527A0;">
                    <span style="font-size: 18px; font-weight: bold; color: white;">⭐ <span id="shadowScore">0</span>/<span id="shadowTotal">6</span></span>
                </div>
            </div>
            
            <!-- КОНТЕЙНЕР З ГРОЮ -->
            <div style="display: flex; gap: 20px; margin: 20px 0; flex-wrap: wrap; justify-content: center;">
                
                <!-- ========== ПРЕДМЕТИ (ЗЛІВА) ========== -->
                <div style="flex: 1; min-width: 320px; background: linear-gradient(135deg, #FFB74D, #FF9800); border-radius: 30px; padding: 20px; box-shadow: 0 10px 0 #B26A00; border: 4px solid #FFE0B2;">
                    <h3 style="color: #4A148C; font-size: 20px; margin-bottom: 15px; text-shadow: 1px 1px 0 white;">
                        🎁 OBJECTS / ПРЕДМЕТИ
                    </h3>
                    
                    <div id="objectsContainer" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; padding: 10px; background: rgba(255,255,255,0.5); border-radius: 20px;">
                        <!-- ПРЕДМЕТИ БУДУТЬ ДОДАНІ ДИНАМІЧНО -->
                    </div>
                </div>
                
                <!-- ========== ТІНІ (СПРАВА) ========== -->
                <div style="flex: 1; min-width: 320px; background: linear-gradient(135deg, #546E7A, #37474F); border-radius: 30px; padding: 20px; box-shadow: 0 10px 0 #263238; border: 4px solid #78909C;">
                    <h3 style="color: white; font-size: 20px; margin-bottom: 15px; text-shadow: 1px 1px 0 #263238;">
                        🌑 SHADOWS / ТІНІ
                    </h3>
                    
                    <div id="shadowsContainer" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 20px;">
                        <!-- ТІНІ БУДУТЬ ДОДАНІ ДИНАМІЧНО -->
                    </div>
                </div>
            </div>
            
            <!-- ПОВІДОМЛЕННЯ -->
            <div id="shadowMessage" style="font-size: 18px; margin: 20px 0; min-height: 40px; font-weight: bold; color: #4CAF50; background: #F3E5F5; padding: 10px 25px; border-radius: 40px; display: inline-block;">
                Натисни на предмет! / Click on an object!
            </div>
            
            <!-- КНОПКА СКИДАННЯ -->
            <div style="margin-top: 10px;">
                <button onclick="resetShadowGame()" style="background: #FF9800; color: white; padding: 8px 30px; border: none; border-radius: 40px; font-size: 18px; font-weight: bold; cursor: pointer; box-shadow: 0 5px 0 #B26A00; transition: all 0.2s;">
                    🔄 НОВА ГРА
                </button>
            </div>
            
            <!-- ІНСТРУКЦІЯ -->
            <div style="background: linear-gradient(135deg, #D1C4E9, #B39DDB); padding: 15px; border-radius: 30px; margin: 20px auto; max-width: 700px; border-left: 8px solid #4527A0; box-shadow: 0 6px 0 #311B92;">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <span style="font-size: 40px;">🌓</span>
                    <div style="text-align: left;">
                        <h3 style="color: white; font-size: 18px; margin-bottom: 3px; text-shadow: 1px 1px 0 #311B92;">Як грати?</h3>
                        <p style="font-size: 14px; color: white; margin: 0; text-shadow: 1px 1px 0 #311B92;">
                            1. Натисни на предмет (зліва)<br>
                            2. Потім натисни на тінь (справа)<br>
                            3. Якщо правильно - пара зникне
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Ініціалізуємо гру
    initShadowGame();
}

// ============================================
// ГЛОБАЛЬНІ ЗМІННІ
// ============================================
let shadowItems = [];
let selectedObject = null;
let matchedPairs = 0;
let totalPairs = 6;

// ============================================
// ІНІЦІАЛІЗАЦІЯ ГРИ
// ============================================
function initShadowGame() {
    console.log('🎮 Ініціалізація гри...');
    
    const shadowsContainer = document.getElementById('shadowsContainer');
    const objectsContainer = document.getElementById('objectsContainer');
    
    shadowsContainer.innerHTML = '';
    objectsContainer.innerHTML = '';
    
    selectedObject = null;
    matchedPairs = 0;
    
    document.getElementById('shadowScore').textContent = '0';
    document.getElementById('shadowTotal').textContent = totalPairs;
    document.getElementById('shadowMessage').innerHTML = 'Натисни на предмет! / Click on an object!';
    
    // ============================================
    // ШЛЯХИ ДО ЗОБРАЖЕНЬ
    // ============================================
    const items = [
        { id: 1, name: 'Pumpkin', nameUk: 'Гарбуз', objectImg: 'assets/images/pumpkin.png', shadowImg: 'assets/images/shadow-pumpkin.png' },
        { id: 2, name: 'Ghost', nameUk: 'Привид', objectImg: 'assets/images/ghost.png', shadowImg: 'assets/images/shadow-ghost.png' },
        { id: 3, name: 'Bat', nameUk: 'Кажан', objectImg: 'assets/images/bat.png', shadowImg: 'assets/images/shadow-bat.png' },
        { id: 4, name: 'Spider', nameUk: 'Павук', objectImg: 'assets/images/spider.png', shadowImg: 'assets/images/shadow-spider.png' },
        { id: 5, name: 'Witch Hat', nameUk: 'Капелюх', objectImg: 'assets/images/witch-hat.png', shadowImg: 'assets/images/shadow-hat.png' },
        { id: 6, name: 'Candy', nameUk: 'Цукерка', objectImg: 'assets/images/candy.png', shadowImg: 'assets/images/shadow-candy.png' }
    ];
    
    shadowItems = [...items];
    
    // ========== СТВОРЮЄМО ПРЕДМЕТИ ==========
    shadowItems.forEach(item => {
        const objectCard = document.createElement('div');
        objectCard.className = 'object-card';
        objectCard.setAttribute('data-item-id', item.id);
        objectCard.setAttribute('data-matched', 'false');
        
        objectCard.style.cssText = `
            width: 90px;
            height: 90px;
            background: white;
            border-radius: 15px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto;
            cursor: pointer;
            transition: all 0.2s;
            box-shadow: 0 5px 0 #B26A00;
            border: 3px solid #FF9800;
            padding: 8px;
        `;
        
        const img = document.createElement('img');
        img.src = item.objectImg;
        img.alt = item.name;
        img.style.cssText = `
            width: 70px;
            height: 70px;
            object-fit: contain;
            display: block;
        `;
        
        img.onerror = function() {
            console.log(`Зображення ${item.name} не знайдено, використовуємо емоджі`);
            this.style.display = 'none';
            objectCard.innerHTML = `<span style="font-size: 40px;">${getObjectEmoji(item.id)}</span>`;
        };
        
        objectCard.appendChild(img);
        
        // ========== КЛІК НА ПРЕДМЕТ ==========
        objectCard.addEventListener('click', () => {
            if (objectCard.getAttribute('data-matched') === 'true') {
                document.getElementById('shadowMessage').innerHTML = '⏳ Цей предмет вже знайдено!';
                return;
            }
            
            // Знімаємо виділення з попереднього
            if (selectedObject) {
                selectedObject.style.border = '3px solid #FF9800';
                selectedObject.style.boxShadow = '0 5px 0 #B26A00';
            }
            
            // Виділяємо поточний
            selectedObject = objectCard;
            selectedObject.style.border = '3px solid #2196F3';
            selectedObject.style.boxShadow = '0 5px 0 #0D47A1';
            
            document.getElementById('shadowMessage').innerHTML = '👆 Тепер обери тінь (справа)!';
        });
        
        objectsContainer.appendChild(objectCard);
    });
    
    // ========== СТВОРЮЄМО ТІНІ ==========
    shadowItems.forEach(item => {
        const shadowCard = document.createElement('div');
        shadowCard.className = 'shadow-card';
        shadowCard.setAttribute('data-item-id', item.id);
        shadowCard.setAttribute('data-matched', 'false');
        
        shadowCard.style.cssText = `
            width: 90px;
            height: 90px;
            background: #263238;
            border-radius: 15px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto;
            cursor: pointer;
            transition: all 0.2s;
            box-shadow: 0 5px 0 #1A1E24;
            border: 3px solid #546E7A;
            padding: 8px;
        `;
        
        const img = document.createElement('img');
        img.src = item.shadowImg;
        img.alt = item.name;
        img.style.cssText = `
            width: 70px;
            height: 70px;
            object-fit: contain;
            filter: brightness(0.7) contrast(1.2);
            opacity: 0.9;
            display: block;
        `;
        
        img.onerror = function() {
            console.log(`⚠️ Тінь для ${item.name} не знайдено, використовуємо емоджі`);
            this.style.display = 'none';
            shadowCard.style.background = '#1E1E1E';
            shadowCard.innerHTML = `<span style="font-size: 40px; color: #555;">${getShadowEmoji(item.id)}</span>`;
        };
        
        shadowCard.appendChild(img);
        
        // ========== КЛІК НА ТІНЬ ==========
        shadowCard.addEventListener('click', () => {
            if (shadowCard.getAttribute('data-matched') === 'true') {
                document.getElementById('shadowMessage').innerHTML = '⏳ Ця тінь вже знайдена!';
                return;
            }
            
            if (!selectedObject) {
                document.getElementById('shadowMessage').innerHTML = '⚠️ Спочатку обери предмет (зліва)!';
                return;
            }
            
            const objectId = parseInt(selectedObject.getAttribute('data-item-id'));
            const shadowId = parseInt(shadowCard.getAttribute('data-item-id'));
            
            if (objectId === shadowId) {
                // ПРАВИЛЬНО!
                shadowCard.setAttribute('data-matched', 'true');
                shadowCard.style.opacity = '0.5';
                shadowCard.style.cursor = 'default';
                shadowCard.style.border = '3px solid #4CAF50';
                shadowCard.style.boxShadow = '0 5px 0 #2E7D32';
                
                selectedObject.setAttribute('data-matched', 'true');
                selectedObject.style.opacity = '0.5';
                selectedObject.style.cursor = 'default';
                selectedObject.style.border = '3px solid #4CAF50';
                selectedObject.style.boxShadow = '0 5px 0 #2E7D32';
                selectedObject.style.pointerEvents = 'none';
                
                matchedPairs++;
                document.getElementById('shadowScore').textContent = matchedPairs;
                document.getElementById('shadowMessage').innerHTML = '✅ Правильно! Молодець!';
                
                selectedObject = null;
                
                // ПЕРЕВІРКА ПЕРЕМОГИ
                if (matchedPairs === totalPairs) {
                    completeShadowGame();
                }
            } else {
                // НЕПРАВИЛЬНО!
                document.getElementById('shadowMessage').innerHTML = '❌ Це не та тінь! Спробуй ще!';
                
                shadowCard.style.animation = 'shake 0.3s';
                setTimeout(() => { shadowCard.style.animation = ''; }, 300);
                
                if (selectedObject) {
                    selectedObject.style.animation = 'shake 0.3s';
                    setTimeout(() => { selectedObject.style.animation = ''; }, 300);
                }
            }
        });
        
        shadowsContainer.appendChild(shadowCard);
    });
    
    // ПЕРЕМІШУЄМО ТІНІ
    shuffleShadows();
}

// ============================================
// ПЕРЕМІШУВАННЯ ТІНЕЙ
// ============================================
function shuffleShadows() {
    const container = document.getElementById('shadowsContainer');
    const shadows = Array.from(container.children);
    
    for (let i = shadows.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        container.appendChild(shadows[j]);
    }
    
    console.log('🔄 Тіні перемішано!');
}

// ============================================
// ЕМОДЖІ ДЛЯ ЗАПАСНОГО ВАРІАНТУ
// ============================================
function getObjectEmoji(id) {
    const emojis = {
        1: '🎃',
        2: '👻',
        3: '🦇',
        4: '🕷️',
        5: '🧙',
        6: '🍬'
    };
    return emojis[id] || '❓';
}

function getShadowEmoji(id) {
    const emojis = {
        1: '⚫🎃',
        2: '⚫👻',
        3: '⚫🦇',
        4: '⚫🕷️',
        5: '⚫🧙',
        6: '⚫🍬'
    };
    return emojis[id] || '⚫❓';
}

// ============================================
// ПЕРЕМОГА!
// ============================================
function completeShadowGame() {
    console.log('🎉 ГРА ЗАВЕРШЕНА!');
    
    document.getElementById('shadowMessage').innerHTML = '🎉🎉🎇 ВІТАЄМО! ТИ ЗНАЙШОВ ВСІ ТІНІ! 🎇🎉🎉';
    document.getElementById('shadowMessage').style.color = '#FFD700';
    document.getElementById('shadowMessage').style.background = '#FFF9C4';
    document.getElementById('shadowMessage').style.border = '3px solid #FFD700';
    
    // Звук перемоги
    if (typeof window.playSound === 'function') window.playSound('celebration');
    
    // Завершуємо гру
    setTimeout(() => {
        if (typeof window.completeGame === 'function') {
            window.completeGame(4, 3);
        }
    }, 2000);
}

// ============================================
// СКИНУТИ ГРУ
// ============================================
function resetShadowGame() {
    console.log('🔄 Скидання гри...');
    initShadowGame();
}

// ============================================
// ДОДАЄМО СТИЛІ
// ============================================
const shadowStyle = document.createElement('style');
shadowStyle.textContent = `
    @keyframes shake {
        0% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        50% { transform: translateX(5px); }
        75% { transform: translateX(-3px); }
        100% { transform: translateX(0); }
    }
    
    .shadow-card, .object-card {
        transition: all 0.2s;
    }
    
    .shadow-card:hover:not([data-matched="true"]) {
        transform: scale(1.05);
        box-shadow: 0 7px 0 #1A1E24;
    }
    
    .object-card:hover:not([data-matched="true"]) {
        transform: scale(1.05);
        box-shadow: 0 7px 0 #B26A00;
    }
`;
document.head.appendChild(shadowStyle);

// ============================================
// РОБИМО ФУНКЦІЇ ГЛОБАЛЬНИМИ
// ============================================
window.initializeShadows = initializeShadows;
window.resetShadowGame = resetShadowGame;

console.log('✅ Match the Shadows завантажено!');