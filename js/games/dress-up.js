// Гра 2: Halloween Dress-Up
function initializeDressUp() {
    console.log(' Запуск Halloween Dress-Up');
    
    const gameContent = document.getElementById('game2Content');
    if (!gameContent) {
        console.error('❌ game2Content не знайдено!');
        return;
    }
    
    gameContent.innerHTML = `
        <div style="text-align: center; padding: 15px; font-family: Arial, sans-serif;">
            <h2 style="color: #FF5722; font-size: 36px; margin-bottom: 15px;">
                🎭 Halloween Dress-Up
            </h2>
            <p style="font-size: 18px; color: #E65100; margin-bottom: 20px;">
                Create your monster! / Створи свого монстра!
            </p>
            
            <!-- ГОЛОВНИЙ КОНТЕЙНЕР -->
            <div style="display: flex; gap: 20px; margin: 20px 0; flex-wrap: wrap; justify-content: center;">
                
                <!-- ========== МОНСТР ========== -->
                <div style="flex: 1; min-width: 350px; background: linear-gradient(135deg, #2C3E50, #1A1A2E); border-radius: 40px; padding: 25px; box-shadow: 0 15px 0 #0F0F1A; border: 4px solid #9C27B0;">
                    <h3 style="color: white; font-size: 24px; margin-bottom: 15px;">YOUR MONSTER</h3>
                    
                    <!-- МОНСТР -->
                    <div id="monsterArea" style="position: relative; width: 300px; height: 380px; margin: 0 auto; background: #4A4A4A; border-radius: 30px; border: 4px solid #FFD700; overflow: hidden;">
                        
                        <!-- БАЗОВЕ ТІЛО -->
                        <div id="monsterBody" style="position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); width: 150px; height: 190px; background: #6B6B6B; border-radius: 50% 50% 30px 30px; border: 4px solid #4A4A4A; z-index: 5;"></div>
                        
                        <!-- ШТАНИ -->
                        <div id="legsSlot" style="position: absolute; bottom: 5px; left: 50%; transform: translateX(-50%); width: 150px; height: 110px; z-index: 8; pointer-events: none;"></div>
                        
                        <!-- ТІЛО -->
                        <div id="bodySlot" style="position: absolute; top: 140px; left: 50%; transform: translateX(-50%); width: 170px; height: 160px; z-index: 10; pointer-events: none;"></div>
                        
                        <!-- ГОЛОВА -->
                        <div id="monsterHead" style="position: absolute; top: 40px; left: 50%; transform: translateX(-50%); width: 110px; height: 110px; background: #6B6B6B; border-radius: 50%; border: 4px solid #4A4A4A; z-index: 15;"></div>
                        
                        <!-- ОБЛИЧЧЯ -->
                        <div id="faceSlot" style="position: absolute; top: 40px; left: 50%; transform: translateX(-50%); width: 120px; height: 120px; z-index: 20; pointer-events: none;"></div>
                        
                        <!-- ШЛЯПА - ЗМІЩЕНА ВИЩЕ -->
                        <div id="hatSlot" style="position: absolute; top: -15px; left: 50%; transform: translateX(-50%); width: 140px; height: 110px; z-index: 30; pointer-events: none; background: transparent;"></div>
                        
                        <!-- ОЧІ ГОЛОВИ -->
                        <div style="position: absolute; top: 75px; left: 115px; width: 18px; height: 22px; background: white; border-radius: 50%; border: 3px solid #1A1A1A; z-index: 16;"></div>
                        <div style="position: absolute; top: 75px; left: 165px; width: 18px; height: 22px; background: white; border-radius: 50%; border: 3px solid #1A1A1A; z-index: 16;"></div>
                        <div style="position: absolute; top: 85px; left: 120px; width: 6px; height: 6px; background: black; border-radius: 50%; z-index: 17;"></div>
                        <div style="position: absolute; top: 85px; left: 170px; width: 6px; height: 6px; background: black; border-radius: 50%; z-index: 17;"></div>
                    </div>
                    
                    <!-- КНОПКИ ЗНЯТТЯ -->
                    <div style="margin-top: 20px; display: flex; justify-content: center; gap: 8px; flex-wrap: wrap;">
                        <button onclick="clearMonsterSlot('hat')" style="background: #FF9800; color: white; padding: 6px 12px; border: none; border-radius: 20px; font-size: 13px; cursor: pointer;">🧹 Шляпа</button>
                        <button onclick="clearMonsterSlot('face')" style="background: #FF9800; color: white; padding: 6px 12px; border: none; border-radius: 20px; font-size: 13px; cursor: pointer;">🧹 Маска</button>
                        <button onclick="clearMonsterSlot('body')" style="background: #FF9800; color: white; padding: 6px 12px; border: none; border-radius: 20px; font-size: 13px; cursor: pointer;">🧹 Одяг</button>
                        <button onclick="clearMonsterSlot('legs')" style="background: #FF9800; color: white; padding: 6px 12px; border: none; border-radius: 20px; font-size: 13px; cursor: pointer;">🧹 Штани</button>
                    </div>
                </div>
                
                <!-- ========== ГАРДЕРОБ ========== -->
                <div style="flex: 1; min-width: 450px; background: linear-gradient(135deg, #FFCC80, #FFB74D); border-radius: 40px; padding: 25px; box-shadow: 0 15px 0 #E65100; border: 4px solid #FF9800;">
                    <h3 style="color: #4A148C; font-size: 28px; margin-bottom: 20px;">WARDROBE</h3>
                    
                    <!-- ШЛЯПИ -->
                    <div style="background: rgba(255,255,255,0.7); border-radius: 30px; padding: 15px; margin-bottom: 15px;">
    <h4 style="color: #6A1B9A; font-size: 20px; margin-bottom: 10px;">🎩 HATS / ШЛЯПИ</h4>
    <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
        <!-- ЧАРІВНА ШЛЯПА -->
        <div class="cloth-item" onclick="wearHat('assets/images/hats/magic-hat.png', 'Magic Hat', 'Чарівна шляпа')">
            <img src="assets/images/hats/magic-hat.png" alt="Magic Hat" style="width: 70px; height: 70px; object-fit: contain; display: block;">
            <div style="font-size: 13px; font-weight: bold;">Magic Hat</div>
            <div style="font-size: 11px;">Чарівна</div>
        </div>
        
        <!-- Кепка -->
        <div class="cloth-item" onclick="wearHat('assets/images/hats/cap.png', 'Cap', 'Кепка')">
            <img src="assets/images/hats/cap.png" alt="Cap" style="width: 70px; height: 70px; object-fit: contain; display: block;">
            <div style="font-size: 13px; font-weight: bold;">Cap</div>
            <div style="font-size: 11px;">Кепка</div>
        </div>
        
        <!-- Відьмин капелюх -->
        <div class="cloth-item" onclick="wearHat('assets/images/hats/witch-hat.png', 'Witch Hat', 'Відьмин капелюх')">
            <img src="assets/images/hats/witch-hat.png" alt="Witch Hat" style="width: 70px; height: 70px; object-fit: contain; display: block;">
            <div style="font-size: 13px; font-weight: bold;">Witch Hat</div>
            <div style="font-size: 11px;">Відьмин</div>
        </div>
    </div>
</div>
                    
                    <!-- ОБЛИЧЧЯ -->
                    <div style="background: rgba(255,255,255,0.7); border-radius: 30px; padding: 15px; margin-bottom: 15px;">
                        <h4 style="color: #6A1B9A; font-size: 20px; margin-bottom: 10px;">🎭 FACES / ОБЛИЧЧЯ</h4>
                        <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                            <div class="cloth-item" onclick="wearFace('assets/images/faces/wolf.png', 'Wolf', 'Вовк')">
                                <img src="assets/images/faces/wolf.png" alt="Wolf" style="width: 70px; height: 70px; object-fit: contain; display: block;">
                                <div style="font-size: 13px; font-weight: bold;">Wolf</div>
                                <div style="font-size: 11px;">Вовк</div>
                            </div>
                            <div class="cloth-item" onclick="wearFace('assets/images/faces/ghost.png', 'Ghost', 'Привид')">
                                <img src="assets/images/faces/ghost.png" alt="Ghost" style="width: 70px; height: 70px; object-fit: contain; display: block;">
                                <div style="font-size: 13px; font-weight: bold;">Ghost</div>
                                <div style="font-size: 11px;">Привид</div>
                            </div>
                            <div class="cloth-item" onclick="wearFace('assets/images/faces/pumpkin.png', 'Pumpkin', 'Гарбуз')">
                                <img src="assets/images/faces/pumpkin.png" alt="Pumpkin" style="width: 70px; height: 70px; object-fit: contain; display: block;">
                                <div style="font-size: 13px; font-weight: bold;">Pumpkin</div>
                                <div style="font-size: 11px;">Гарбуз</div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- ТІЛО -->
                    <div style="background: rgba(255,255,255,0.7); border-radius: 30px; padding: 15px; margin-bottom: 15px;">
                        <h4 style="color: #6A1B9A; font-size: 20px; margin-bottom: 10px;">👕 BODY / ТІЛО</h4>
                        <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                            <div class="cloth-item" onclick="wearBody('assets/images/bodies/cloak.png', 'Cloak', 'Плащ')">
                                <img src="assets/images/bodies/cloak.png" alt="Cloak" style="width: 70px; height: 70px; object-fit: contain; display: block;">
                                <div style="font-size: 13px; font-weight: bold;">Cloak</div>
                                <div style="font-size: 11px;">Плащ</div>
                            </div>
                            <div class="cloth-item" onclick="wearBody('assets/images/bodies/tshirt.png', 'T-Shirt', 'Футболка')">
                                <img src="assets/images/bodies/tshirt.png" alt="T-Shirt" style="width: 70px; height: 70px; object-fit: contain; display: block;">
                                <div style="font-size: 13px; font-weight: bold;">T-Shirt</div>
                                <div style="font-size: 11px;">Футболка</div>
                            </div>
                            <div class="cloth-item" onclick="wearBody('assets/images/bodies/sweater.png', 'Sweater', 'Светр')">
                                <img src="assets/images/bodies/sweater.png" alt="Sweater" style="width: 70px; height: 70px; object-fit: contain; display: block;">
                                <div style="font-size: 13px; font-weight: bold;">Sweater</div>
                                <div style="font-size: 11px;">Светр</div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- НОГИ -->
                    <div style="background: rgba(255,255,255,0.7); border-radius: 30px; padding: 15px; margin-bottom: 15px;">
                        <h4 style="color: #6A1B9A; font-size: 20px; margin-bottom: 10px;">👖 LEGS / НОГИ</h4>
                        <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                            <div class="cloth-item" onclick="wearLegs('assets/images/legs/jeans.png', 'Jeans', 'Джинси')">
                                <img src="assets/images/legs/jeans.png" alt="Jeans" style="width: 70px; height: 70px; object-fit: contain; display: block;">
                                <div style="font-size: 13px; font-weight: bold;">Jeans</div>
                                <div style="font-size: 11px;">Джинси</div>
                            </div>
                            <div class="cloth-item" onclick="wearLegs('assets/images/legs/shorts.png', 'Shorts', 'Шорти')">
                                <img src="assets/images/legs/shorts.png" alt="Shorts" style="width: 70px; height: 70px; object-fit: contain; display: block; margin: 5px;">
                                <div style="font-size: 13px; font-weight: bold;">Shorts</div>
                                <div style="font-size: 11px;">Шорти</div>
                            </div>
                            <div class="cloth-item" onclick="wearLegs('assets/images/legs/sweatpants.png', 'Sweatpants', 'Спортивні')">
                                <img src="assets/images/legs/sweatpants.png" alt="Sweatpants" style="width: 70px; height: 70px; object-fit: contain; display: block;">
                                <div style="font-size: 13px; font-weight: bold;">Sweatpants</div>
                                <div style="font-size: 11px;">Спортивні</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- КНОПКИ -->
            <div style="margin: 30px 0; display: flex; justify-content: center; gap: 20px;">
                <button onclick="saveMonster()" style="background: #4CAF50; color: white; padding: 10px 30px; border: none; border-radius: 40px; font-size: 18px; font-weight: bold; cursor: pointer; box-shadow: 0 8px 0 #1B5E20;">📸 SAVE</button>
                <button onclick="resetMonster()" style="background: #f44336; color: white; padding: 10px 30px; border: none; border-radius: 40px; font-size: 18px; font-weight: bold; cursor: pointer; box-shadow: 0 8px 0 #B71C1C;">🔄 RESET</button>
            </div>
            
            <div id="dressUpMessage" style="font-size: 16px; margin: 15px 0; min-height: 30px; font-weight: bold; color: #4CAF50;"></div>
        </div>
    `;
    
    addDressUpStyles();
}

// ============================================
// СПЕЦІАЛІЗОВАНІ ФУНКЦІЇ ДЛЯ КОЖНОЇ КАТЕГОРІЇ
// ============================================

// ШЛЯПИ
window.wearHat = function(imagePath, nameEn, nameUk) {
    console.log(' ОДЯГАЄМО ШЛЯПУ:', imagePath);
    const slot = document.getElementById('hatSlot');
    if (!slot) return;
    
    slot.innerHTML = '';
    const img = document.createElement('img');
    img.src = imagePath;
    img.alt = nameEn;
    img.style.cssText = `
        width: 130%;
        height: 130%;
        object-fit: contain;
        position: absolute;
        top: -30px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 35;
    `;
    slot.appendChild(img);
    
    document.getElementById('dressUpMessage').innerHTML = `✅ ${nameUk} одягнено!`;
}

// ОБЛИЧЧЯ
window.wearFace = function(imagePath, nameEn, nameUk) {
    console.log('🎭 ОДЯГАЄМО МАСКУ:', imagePath);
    const slot = document.getElementById('faceSlot');
    if (!slot) return;
    
    slot.innerHTML = '';
    const img = document.createElement('img');
    img.src = imagePath;
    img.alt = nameEn;
    img.style.cssText = `
        width: 100%;
        height: 100%;
        object-fit: contain;
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        z-index: 25;
    `;
    slot.appendChild(img);
    
    document.getElementById('dressUpMessage').innerHTML = `✅ ${nameUk} одягнено!`;
}

// ТІЛО
window.wearBody = function(imagePath, nameEn, nameUk) {
    console.log('👕 ОДЯГАЄМО ТІЛО:', imagePath);
    const slot = document.getElementById('bodySlot');
    if (!slot) return;
    
    slot.innerHTML = '';
    const img = document.createElement('img');
    img.src = imagePath;
    img.alt = nameEn;
    img.style.cssText = `
        width: 100%;
        height: 100%;
        object-fit: contain;
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        z-index: 12;
    `;
    slot.appendChild(img);
    
    document.getElementById('dressUpMessage').innerHTML = `✅ ${nameUk} одягнено!`;
}

// НОГИ
window.wearLegs = function(imagePath, nameEn, nameUk) {
    console.log('👖 ОДЯГАЄМО ШТАНИ:', imagePath);
    const slot = document.getElementById('legsSlot');
    if (!slot) return;
    
    slot.innerHTML = '';
    const img = document.createElement('img');
    img.src = imagePath;
    img.alt = nameEn;
    
    // СПЕЦІАЛЬНІ РОЗМІРИ ДЛЯ РІЗНИХ ШТАНІВ
    if (nameEn === 'Shorts') {
        img.style.cssText = `
            width: 100%;
            height: 100%;
            object-fit: contain;
            position: absolute;
            bottom: -15px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 9;
        `;
    } else {
        img.style.cssText = `
            width: 110%;
            height: 110%;
            object-fit: cover;
            position: absolute;
            bottom: -10px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 9;
        `;
    }
    
    slot.appendChild(img);
    document.getElementById('dressUpMessage').innerHTML = `✅ ${nameUk} одягнено!`;
}

// ============================================
// ОЧИСТИТИ СЛОТ
// ============================================
window.clearMonsterSlot = function(category) {
    const slot = document.getElementById(`${category}Slot`);
    if (slot) {
        slot.innerHTML = '';
        document.getElementById('dressUpMessage').innerHTML = `🧹 ${getCategoryName(category)} знято!`;
    }
};

// ============================================
// СКИНУТИ ВСЬОГО МОНСТРА
// ============================================
window.resetMonster = function() {
    const categories = ['hat', 'face', 'body', 'legs'];
    categories.forEach(cat => {
        const slot = document.getElementById(`${cat}Slot`);
        if (slot) slot.innerHTML = '';
    });
    document.getElementById('dressUpMessage').innerHTML = ' Монстра скинуто!';
};

// ============================================
// ЗБЕРЕГТИ МОНСТРА
// ============================================
window.saveMonster = function() {
    alert(' Монстра збережено!');
    document.getElementById('dressUpMessage').innerHTML = ' Монстра збережено!';
};

// ============================================
// ДОПОМІЖНІ ФУНКЦІЇ
// ============================================
function getCategoryName(category) {
    const names = {
        'hat': 'Шляпу',
        'face': 'Маску',
        'body': 'Одяг',
        'legs': 'Штани'
    };
    return names[category] || category;
}

function addDressUpStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .cloth-item {
            width: 100px;
            padding: 12px;
            background: white;
            border: 4px solid #FF9800;
            border-radius: 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            cursor: pointer;
            transition: all 0.2s;
            box-shadow: 0 6px 0 #B26A00;
        }
        
        .cloth-item:hover {
            transform: translateY(-5px);
            box-shadow: 0 11px 0 #B26A00;
            border-color: #FFD700;
        }
        
        #hatSlot { z-index: 30; }
        #faceSlot { z-index: 20; }
        #bodySlot { z-index: 10; }
        #legsSlot { z-index: 8; }
        #monsterHead { z-index: 15; }
        #monsterBody { z-index: 5; }
    `;
    document.head.appendChild(style);
}

window.initializeDressUp = initializeDressUp;
console.log('✅ Halloween Dress-Up завантажено!');