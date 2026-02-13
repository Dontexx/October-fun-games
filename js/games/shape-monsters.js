// Гра 1: Shape Monsters
function initializeShapeMonsters() {
    const gameContent = document.getElementById('game1Content');
    const currentLevel = 1;
    
    gameContent.innerHTML = `
        <div class="level-progress">
            <h3>Рівень <span id="currentLevel">1</span> з 2</h3>
            <div class="stars">
                <span class="star"><i class="far fa-star"></i></span>
                <span class="star"><i class="far fa-star"></i></span>
                <span class="star"><i class="far fa-star"></i></span>
            </div>
        </div>
        
        <div class="level-selector" style="display: flex; justify-content: center; gap: 20px; margin: 20px;">
            <button class="level-btn active" onclick="changeShapeLevel(1)"> Рівень 1 / Level 1</button>
            <button class="level-btn" onclick="changeShapeLevel(2)"> Рівень 2 / Level 2</button>
        </div>
        
        <div style="display: flex; justify-content: space-between; align-items: center; margin: 20px 40px;">
            <div style="font-size: 1.3rem; color: #FF5722;">
                <span id="monstersRemaining">3</span> монстри залишилось
            </div>
            <div style="font-size: 1.3rem; color: #4CAF50;">
                <span id="monstersPlaced">0</span> / 3 розміщено
            </div>
        </div>
        
        <div style="display: flex; justify-content: center; gap: 60px; margin: 20px 0; flex-wrap: wrap;">
            <!-- МОНСТРИ -->
            <div style="flex: 1; min-width: 300px; max-width: 500px; text-align: center;">
                <h3 style="color: #FF5722; margin-bottom: 30px; font-size: 1.8rem;">
                    <span style="font-size: 2rem;">👻</span> МОНСТРИ / MONSTERS
                </h3>
                <div id="monstersArea" style="display: flex; flex-direction: row; flex-wrap: wrap; gap: 25px; justify-content: center; align-items: center;">
                    <!-- Монстри будуть тут -->
                </div>
            </div>
            
            <!-- БУДІВЛІ -->
            <div style="flex: 1; min-width: 300px; max-width: 500px; text-align: center;">
                <h3 style="color: #2196F3; margin-bottom: 30px; font-size: 1.8rem;">
                    <span style="font-size: 2rem;">🏛️</span> БУДІВЛІ / BUILDINGS
                </h3>
                <div id="buildingsArea" style="display: flex; flex-direction: row; flex-wrap: wrap; gap: 25px; justify-content: center; align-items: center;">
                    <!-- Будівлі будуть тут -->
                </div>
            </div>
        </div>
        
        <div class="feedback" id="feedback" style="min-height: 80px; margin: 30px auto; text-align: center; font-size: 1.5rem; font-weight: bold; max-width: 800px;"></div>
        
        <div class="action-buttons" style="display: flex; justify-content: center; gap: 20px; margin: 30px 0; flex-wrap: wrap;">
            <button class="action-btn" onclick="resetShapeGame()" style="background: #FF9800; padding: 15px 30px; font-size: 1.2rem;">
                <i class="fas fa-redo"></i> Спочатку / Reset
            </button>
            <button class="action-btn" onclick="nextShapeLevel()" style="background: #4CAF50; padding: 15px 30px; font-size: 1.2rem;">
                <i class="fas fa-forward"></i> Наступний рівень / Next Level
            </button>
        </div>
    `;
    
    setupShapeLevel(1);
}

// Глобальна змінна для поточного рівня
let currentShapeLevel = 1;

function setupShapeLevel(level) {
    currentShapeLevel = level;
    document.getElementById('currentLevel').textContent = level;
    
    const monstersArea = document.getElementById('monstersArea');
    const buildingsArea = document.getElementById('buildingsArea');
    const feedback = document.getElementById('feedback');
    
    // Очищаємо
    monstersArea.innerHTML = '';
    buildingsArea.innerHTML = '';
    feedback.innerHTML = '';
    
    // Скидаємо зірки
    document.querySelectorAll('.star').forEach(star => {
        star.innerHTML = '<i class="far fa-star"></i>';
        star.classList.remove('active');
    });
    
    // КОНФІГУРАЦІЯ РІВНІВ!
    const levels = {
        1: {
            monsters: [
                { 
                    id: 1,
                    color: 'purple', 
                    colorName: 'Фіолетовий', 
                    colorNameEn: 'Purple',
                    colorHex: '#9C27B0',
                    borderColor: '#9C27B0',
                    png: 'assets/images/shapes/monsters/Ghost.png'
                },
                { 
                    id: 2,
                    color: 'blue', 
                    colorName: 'Синій', 
                    colorNameEn: 'Blue',
                    colorHex: '#2196F3',
                    borderColor: '#2196F3',
                    png: 'assets/images/shapes/monsters/Wolf.png'
                },
                { 
                    id: 3,
                    color: 'orange', 
                    colorName: 'Помаранчевий', 
                    colorNameEn: 'Orange',
                    colorHex: '#FF9800',
                    borderColor: '#FF9800',
                    png: 'assets/images/shapes/monsters/Bat.png'
                }
            ],
            buildings: [
                { 
                    id: 1,
                    color: 'purple', 
                    colorName: 'Фіолетовий', 
                    colorNameEn: 'Purple',
                    colorHex: '#9C27B0',
                    borderColor: '#9C27B0',
                    name: 'Магазин', 
                    nameEn: 'Shop',
                    png: 'assets/images/shapes/buildings/shop.png'
                },
                { 
                    id: 2,
                    color: 'blue', 
                    colorName: 'Синій', 
                    colorNameEn: 'Blue',
                    colorHex: '#2196F3',
                    borderColor: '#2196F3',
                    name: 'Лікарня', 
                    nameEn: 'Hospital',
                    png: 'assets/images/shapes/buildings/hospital.png'
                },
                { 
                    id: 3,
                    color: 'orange', 
                    colorName: 'Помаранчевий', 
                    colorNameEn: 'Orange',
                    colorHex: '#FF9800',
                    borderColor: '#FF9800',
                    name: 'Театр', 
                    nameEn: 'Theater',
                    png: 'assets/images/shapes/buildings/theater.png'
                }
            ]
        },
        2: {
            monsters: [
                { 
                    id: 1,
                    color: 'purple', 
                    colorName: 'Фіолетовий', 
                    colorNameEn: 'Purple',
                    colorHex: '#9C27B0',
                    borderColor: '#9C27B0',
                    png: 'assets/images/shapes/monsters/Ghost.png'
                },
                { 
                    id: 2,
                    color: 'blue', 
                    colorName: 'Синій', 
                    colorNameEn: 'Blue',
                    colorHex: '#2196F3',
                    borderColor: '#2196F3',
                    png: 'assets/images/shapes/monsters/Wolf.png'
                },
                { 
                    id: 3,
                    color: 'orange', 
                    colorName: 'Помаранчевий', 
                    colorNameEn: 'Orange',
                    colorHex: '#FF9800',
                    borderColor: '#FF9800',
                    png: 'assets/images/shapes/monsters/Bat.png'
                },
                { 
                    id: 4,
                    color: 'gold', 
                    colorName: 'Золотий', 
                    colorNameEn: 'Gold',
                    colorHex: '#FFD700',
                    borderColor: '#FFD700',
                    png: 'assets/images/shapes/monsters/Pumpkin.png'
                }
            ],
            buildings: [
                { 
                    id: 1,
                    color: 'purple', 
                    colorName: 'Фіолетовий', 
                    colorNameEn: 'Purple',
                    colorHex: '#9C27B0',
                    borderColor: '#9C27B0',
                    name: 'Музей', 
                    nameEn: 'Museum',
                    png: 'assets/images/shapes/buildings/museum.png'
                },
                { 
                    id: 2,
                    color: 'blue', 
                    colorName: 'Синій', 
                    colorNameEn: 'Blue',
                    colorHex: '#2196F3',
                    borderColor: '#2196F3',
                    name: 'Кінотеатр', 
                    nameEn: 'Cinema',
                    png: 'assets/images/shapes/buildings/cinema.png'
                },
                { 
                    id: 3,
                    color: 'orange', 
                    colorName: 'Помаранчевий', 
                    colorNameEn: 'Orange',
                    colorHex: '#FF9800',
                    borderColor: '#FF9800',
                    name: 'Кафе', 
                    nameEn: 'Cafe',
                    png: 'assets/images/shapes/buildings/cafe.png'
                },
                { 
                    id: 4,
                    color: 'gold', 
                    colorName: 'Золотий', 
                    colorNameEn: 'Gold',
                    colorHex: '#FFD700',
                    borderColor: '#FFD700',
                    name: 'Школа', 
                    nameEn: 'School',
                    png: 'assets/images/shapes/buildings/school.png'
                }
            ]
        }
    };
    
    const config = levels[level];
    
    // ПЕРЕМІШУЄМО МОНСТРІВ!
    const shuffledMonsters = shuffleArray([...config.monsters]);
    
    // ПЕРЕМІШУЄМО БУДІВЛІ!
    const shuffledBuildings = shuffleArray([...config.buildings]);
    
    // Оновлюємо лічильники
    document.getElementById('monstersRemaining').textContent = shuffledMonsters.length;
    document.getElementById('monstersPlaced').textContent = '0';
    
    // Створюємо монстрів з PNG
    shuffledMonsters.forEach((monster) => {
        const monsterElement = createMonsterElementWithPNG(monster);
        monstersArea.appendChild(monsterElement);
    });
    
    // Створюємо будівлі з PNG
    shuffledBuildings.forEach((building) => {
        const buildingElement = createBuildingElementWithPNG(building);
        buildingsArea.appendChild(buildingElement);
    });
}

// ФУНКЦІЯ ДЛЯ ПЕРЕМІШУВАННЯ
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// ФУНКЦІЯ ДЛЯ СТВОРЕННЯ МОНСТРА З PNG!
function createMonsterElementWithPNG(monster) {
    const container = document.createElement('div');
    container.className = `monster monster-${monster.color}`;
    container.setAttribute('draggable', 'true');
    container.setAttribute('data-color', monster.color);
    container.setAttribute('data-color-name', monster.colorName);
    container.setAttribute('data-id', monster.id);
    container.setAttribute('data-placed', 'false');
    
    container.style.cssText = `
        width: 180px;
        height: 220px;
        background: white;
        border: 8px solid ${monster.borderColor};
        border-radius: 20px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
        cursor: move;
        transition: all 0.3s;
        box-shadow: 0 8px 0 rgba(0,0,0,0.1);
        padding: 15px;
        box-sizing: border-box;
    `;
    
    // PNG ЗОБРАЖЕННЯ
    const monsterImage = document.createElement('img');
    monsterImage.src = monster.png;
    monsterImage.alt = `${monster.colorName} monster`;
    monsterImage.style.width = '120px';
    monsterImage.style.height = '120px';
    monsterImage.style.objectFit = 'contain'; // Зберігає пропорції
    monsterImage.style.display = 'block';
    monsterImage.style.margin = '0 auto';
    
    container.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; gap: 8px; width: 100%;">
            ${monsterImage.outerHTML}
            <div style="font-size: 1.3rem; font-weight: bold; color: ${monster.colorHex}; background: ${monster.colorHex}20; padding: 5px 15px; border-radius: 25px; width: 100%; text-align: center;">
                ${monster.colorName} МОНСТР
            </div>
            <div style="font-size: 1.1rem; color: #666; font-style: italic;">
                ${monster.colorNameEn} Monster
            </div>
        </div>
    `;
    
    // Drag функціонал
    container.addEventListener('dragstart', function(e) {
        if (this.getAttribute('data-placed') === 'true') {
            e.preventDefault();
            return;
        }
        e.dataTransfer.setData('text/plain', JSON.stringify({
            id: monster.id,
            color: monster.color,
            colorName: monster.colorName,
            colorNameEn: monster.colorNameEn,
            colorHex: monster.colorHex
        }));
        this.style.opacity = '0.7';
        this.style.transform = 'scale(1.02)';
        this.style.boxShadow = '0 12px 0 rgba(0,0,0,0.15)';
    });
    
    container.addEventListener('dragend', function() {
        this.style.opacity = '1';
        this.style.transform = 'scale(1)';
        this.style.boxShadow = '0 8px 0 rgba(0,0,0,0.1)';
    });
    
    return container;
}

// ФУНКЦІЯ ДЛЯ СТВОРЕННЯ БУДІВЛІ З PNG!
function createBuildingElementWithPNG(building) {
    const container = document.createElement('div');
    container.className = `building building-${building.color}`;
    container.setAttribute('data-color', building.color);
    container.setAttribute('data-color-name', building.colorName);
    container.setAttribute('data-id', building.id);
    container.setAttribute('data-name', building.name);
    container.setAttribute('data-name-en', building.nameEn);
    
    container.style.cssText = `
        width: 180px;
        height: 220px;
        background: white;
        border: 8px dashed ${building.borderColor};
        border-radius: 20px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
        position: relative;
        transition: all 0.3s;
        box-shadow: 0 8px 0 rgba(0,0,0,0.1);
        padding: 15px;
        box-sizing: border-box;
    `;
    
    // PNG ЗОБРАЖЕННЯ
    const buildingImage = document.createElement('img');
    buildingImage.src = building.png;
    buildingImage.alt = building.name;
    buildingImage.style.width = '100px';
    buildingImage.style.height = '100px';
    buildingImage.style.objectFit = 'contain'; // Зберігає пропорції
    buildingImage.style.display = 'block';
    buildingImage.style.margin = '0 auto';
    
    container.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; gap: 8px; width: 100%;">
            ${buildingImage.outerHTML}
            
            <!-- КОЛЬОРОВА РАМКА-ПІДКАЗКА -->
            <div style="position: absolute; top: 15px; right: 15px; width: 25px; height: 25px; background: ${building.colorHex}; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.2);"></div>
            
            <div style="font-size: 1.3rem; font-weight: bold; color: ${building.colorHex}; background: ${building.colorHex}20; padding: 5px 15px; border-radius: 25px; width: 100%; text-align: center;">
                ${building.name}
            </div>
            <div style="font-size: 1.1rem; color: #666; font-style: italic;">
                ${building.nameEn}
            </div>
        </div>
    `;
    
    // Drop функціонал
    container.addEventListener('dragover', function(e) {
        e.preventDefault();
        this.style.background = `${building.colorHex}15`;
        this.style.border = `8px solid ${building.colorHex}`;
        this.style.transform = 'scale(1.02)';
    });
    
    container.addEventListener('dragleave', function() {
        this.style.background = 'white';
        this.style.border = `8px dashed ${building.borderColor}`;
        this.style.transform = 'scale(1)';
    });
    
    container.addEventListener('drop', function(e) {
        e.preventDefault();
        this.style.background = 'white';
        this.style.border = `8px dashed ${building.borderColor}`;
        this.style.transform = 'scale(1)';
        
        try {
            const monsterData = JSON.parse(e.dataTransfer.getData('text/plain'));
            
            // ПЕРЕВІРКА ЗА КОЛЬОРОМ!
            if (monsterData.color === building.color) {
                // ПРАВИЛЬНО!
                this.style.background = '#4CAF5020';
                this.style.border = '8px solid #4CAF50';
                
                // Додаємо галочку успіху
                const successBadge = document.createElement('div');
                successBadge.style.cssText = `
                    position: absolute;
                    top: -10px;
                    left: -10px;
                    width: 40px;
                    height: 40px;
                    background: #4CAF50;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 1.5rem;
                    border: 3px solid white;
                    box-shadow: 0 4px 8px rgba(0,0,0,0.2);
                    z-index: 100;
                `;
                successBadge.innerHTML = '✓';
                this.appendChild(successBadge);
                
                // Ховаємо оригінального монстра
                const monsterElement = Array.from(document.querySelectorAll('.monster'))
                    .find(el => el.getAttribute('data-color') === monsterData.color && 
                               el.getAttribute('data-placed') === 'false');
                
                if (monsterElement) {
                    monsterElement.setAttribute('data-placed', 'true');
                    monsterElement.style.opacity = '0.5';
                    monsterElement.style.background = '#f5f5f5';
                    monsterElement.draggable = false;
                    
                    // Оновлюємо лічильники
                    const monstersPlaced = document.querySelectorAll('.monster[data-placed="true"]').length;
                    const totalMonsters = document.querySelectorAll('.monster').length;
                    document.getElementById('monstersPlaced').textContent = monstersPlaced;
                    document.getElementById('monstersRemaining').textContent = totalMonsters - monstersPlaced;
                }
                
                document.getElementById('feedback').innerHTML = `
                    <span style="color: #4CAF50; background: #E8F5E9; padding: 15px 30px; border-radius: 50px; display: inline-block; border: 4px solid #4CAF50;">
                        🎉 ЧУДОВО! / GREAT!<br>
                        <span style="font-size: 1.8rem;">${monsterData.colorName} → ${building.colorName}</span><br>
                        <span style="font-size: 1.2rem;">${monsterData.colorNameEn} → ${building.nameEn}</span>
                    </span>
                `;
                
                playSound('success');
                checkShapeLevelComplete(currentShapeLevel);
            } else {
                // НЕПРАВИЛЬНО - ПОКАЗУЄМО ПРАВИЛЬНИЙ КОЛІР
                this.style.background = '#FFEBEE';
                this.style.border = '8px solid #f44336';
                
                // Знаходимо правильну будівлю для цього монстра
                const correctBuilding = Array.from(document.querySelectorAll('.building'))
                    .find(b => b.getAttribute('data-color') === monsterData.color);
                
                const correctBuildingName = correctBuilding ? 
                    correctBuilding.getAttribute('data-name') : '???';
                
                document.getElementById('feedback').innerHTML = `
                    <span style="color: #f44336; background: #FFEBEE; padding: 15px 30px; border-radius: 50px; display: inline-block; border: 4px solid #f44336;">
                        ❌ ОЙ! НЕ ПІДХОДИТЬ / WRONG COLOR!<br>
                        <span style="font-size: 1.5rem;">${monsterData.colorName} → ${building.colorName}</span><br>
                        <span style="font-size: 1.2rem;">Потрібен ${monsterData.colorName} будинок!<br>Need ${monsterData.colorNameEn} building!</span>
                    </span>
                `;
                
                playSound('error');
                
                setTimeout(() => {
                    this.style.background = 'white';
                    this.style.border = `8px dashed ${building.borderColor}`;
                }, 2000);
            }
        } catch (error) {
            console.error('Drop error:', error);
        }
    });
    
    return container;
}

function checkShapeLevelComplete(level) {
    const monsters = document.querySelectorAll('.monster');
    const placedMonsters = Array.from(monsters).filter(m => m.getAttribute('data-placed') === 'true');
    const totalMonsters = monsters.length;
    
    if (placedMonsters.length === totalMonsters) {
        document.getElementById('feedback').innerHTML = `
            <span style="color: #FFD700; background: #FFF9C4; padding: 20px 40px; border-radius: 50px; display: inline-block; font-size: 2rem; border: 4px solid #FFD700;">
                РІВЕНЬ ${level} ЗАВЕРШЕНО!<br>
                LEVEL ${level} COMPLETE!
            </span>
        `;
        
        // Оновлюємо зірки
        const stars = document.querySelectorAll('.star');
        stars.forEach((star, index) => {
            if (index < 3) {
                star.innerHTML = '<i class="fas fa-star"></i>';
                star.classList.add('active');
            }
        });
        
        playSound('celebration');
        
        if (level === 2) {
            setTimeout(() => {
                if (typeof completeGame === 'function') {
                    completeGame(1, 3);
                }
            }, 2000);
        }
    }
}

function changeShapeLevel(level) {
    // Оновлюємо активну кнопку
    document.querySelectorAll('.level-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.level-btn')[level - 1].classList.add('active');
    
    setupShapeLevel(level);
}

function nextShapeLevel() {
    if (currentShapeLevel < 2) {
        changeShapeLevel(currentShapeLevel + 1);
    } else {
        alert('ВІТАЄМО! ВИ ПРОЙШЛИ ВСІ РІВНІ! / CONGRATULATIONS! YOU COMPLETED ALL LEVELS!');
    }
}

function resetShapeGame() {
    setupShapeLevel(currentShapeLevel);
}