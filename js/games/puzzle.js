// Гра 5: Kids in Leaf Pile
function initializePuzzle() {
    console.log(' Запуск Kids in Leaf Pile');
    
    const gameContent = document.getElementById('game5Content');
    if (!gameContent) {
        console.error('❌ game5Content не знайдено!');
        return;
    }
    
    gameContent.innerHTML = `
        <div style="text-align: center; padding: 20px; font-family: Arial, sans-serif;">
            <h2 style="color: #FF8C00; font-size: 42px; margin-bottom: 10px; text-shadow: 3px 3px 0 #FFE0B2;">
                🍂 Kids in Leaf Pile
            </h2>
            <p style="font-size: 20px; color: #795548; margin-bottom: 25px; font-weight: bold;">
                Збери пазл! / Assemble the puzzle!
            </p>
            
            <!-- ІНФОРМАЦІЙНА ПАНЕЛЬ -->
            <div style="display: flex; justify-content: center; gap: 30px; margin: 20px 0; flex-wrap: wrap;">
                <div style="background: linear-gradient(135deg, #FFD700, #FFA500); padding: 12px 25px; border-radius: 50px; box-shadow: 0 8px 0 #B26A00;">
                    <span style="font-size: 22px; font-weight: bold; color: #4A148C;">🧩 <span id="puzzlePiecesPlaced">0</span>/<span id="puzzlePiecesTotal">16</span></span>
                </div>
            </div>
            
            <!-- КОНТЕЙНЕР З ПАЗЛОМ -->
            <div style="display: flex; gap: 40px; margin: 30px 0; flex-wrap: wrap; justify-content: center;">
                
                <!-- ========== РАМКА ДЛЯ ПАЗЛА ========== -->
                <div style="flex: 1; min-width: 450px; background: linear-gradient(135deg, #8B4513, #5D3A1A); border-radius: 30px; padding: 25px; box-shadow: 0 15px 0 #3E2B1B; border: 6px solid #D2B48C;">
                    <h3 style="color: white; font-size: 26px; margin-bottom: 15px; text-shadow: 2px 2px 0 #3E2B1B;">
                         PUZZLE FRAME / РАМКА
                    </h3>
                    
                    <!-- РАМКА ДЛЯ ПАЗЛА -->
                    <div id="puzzleFrame" style="position: relative; width: 400px; height: 400px; margin: 0 auto; background: #F5DEB3; border: 8px solid #8B4513; border-radius: 20px; box-shadow: inset 0 0 30px rgba(0,0,0,0.3); display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(4, 1fr); gap: 2px; padding: 2px; overflow: hidden;">
                        <!-- СЛОТИ ДЛЯ ПАЗЛІВ БУДУТЬ ДОДАНІ ДИНАМІЧНО -->
                    </div>
                    
                    <!-- КНОПКИ КЕРУВАННЯ -->
                    <div style="margin-top: 20px; display: flex; justify-content: center; gap: 15px;">
                        <button onclick="checkPuzzleComplete()" style="background: #4CAF50; color: white; padding: 10px 25px; border: none; border-radius: 30px; font-size: 18px; font-weight: bold; cursor: pointer; box-shadow: 0 6px 0 #1B5E20;">✅ ПЕРЕВІРИТИ</button>
                        <button onclick="resetPuzzle()" style="background: #FF9800; color: white; padding: 10px 25px; border: none; border-radius: 30px; font-size: 18px; font-weight: bold; cursor: pointer; box-shadow: 0 6px 0 #B26A00;">🔄 ЗАНОВО</button>
                    </div>
                </div>
                
                <!-- ========== ЧАСТИНИ ПАЗЛА (СПРАВА) ========== -->
                <div style="flex: 1; min-width: 450px; background: linear-gradient(135deg, #FFE0B2, #FFCC80); border-radius: 30px; padding: 25px; box-shadow: 0 15px 0 #B26A00; border: 6px solid #FF9800;">
                    <h3 style="color: #4A148C; font-size: 26px; margin-bottom: 15px; text-shadow: 2px 2px 0 white;">
                         PUZZLE PIECES / ЧАСТИНИ
                    </h3>
                    
                    <!-- КОНТЕЙНЕР ДЛЯ ЧАСТИН ПАЗЛА -->
                    <div id="puzzlePiecesContainer" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; padding: 20px; background: rgba(255,255,255,0.5); border-radius: 30px; min-height: 450px; border: 4px dashed #FF9800;">
                        <!-- ЧАСТИНИ ПАЗЛА БУДУТЬ ДОДАНІ ДИНАМІЧНО - ВСІ 16 ШТУК -->
                    </div>
                    
                    <p style="color: #795548; margin-top: 20px; font-size: 16px; font-style: italic;">
                         Перетягни частини в рамку! / Drag pieces into the frame!
                    </p>
                </div>
            </div>
            
            <!-- ПОВІДОМЛЕННЯ -->
            <div id="puzzleMessage" style="font-size: 24px; margin: 30px 0; min-height: 50px; font-weight: bold; color: #4CAF50; background: #F3E5F5; padding: 15px; border-radius: 50px; display: inline-block; padding: 15px 40px;"></div>
            
            <!-- ІНСТРУКЦІЯ -->
            <div style="background: linear-gradient(135deg, #E1BEE7, #CE93D8); padding: 20px; border-radius: 40px; margin: 30px auto; max-width: 800px; border-left: 12px solid #6A1B9A; box-shadow: 0 10px 0 #4A0072;">
                <div style="display: flex; align-items: center; gap: 20px;">
                    <span style="font-size: 50px;">🍂</span>
                    <div style="text-align: left;">
                        <h3 style="color: white; font-size: 24px; margin-bottom: 5px; text-shadow: 2px 2px 0 #4A0072;">Як грати?</h3>
                        <p style="font-size: 18px; color: white; margin: 0; text-shadow: 1px 1px 0 #4A0072;">
                            1.  Перетягни частину пазла в рамку<br>
                            2.  Постав її на правильне місце<br>
                            3.  Збери всі 16 частин - ПЕРЕМОГА!
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Ініціалізуємо пазл
    initPuzzle();
}

// ============================================
// ГЛОБАЛЬНІ ЗМІННІ
// ============================================
let puzzlePieces = [];
let puzzleSlots = [];
let puzzleCorrectCount = 0;
let puzzleTotalPieces = 16;
let puzzleImageUrl = '';

// ============================================
// ІНІЦІАЛІЗАЦІЯ ПАЗЛА
// ============================================
function initPuzzle() {
    console.log('🧩 Ініціалізація пазла...');
    
    const frame = document.getElementById('puzzleFrame');
    const piecesContainer = document.getElementById('puzzlePiecesContainer');
    
    // Очищаємо
    frame.innerHTML = '';
    piecesContainer.innerHTML = '';
    
    puzzlePieces = [];
    puzzleSlots = [];
    puzzleCorrectCount = 0;
    
    document.getElementById('puzzlePiecesPlaced').textContent = '0';
    document.getElementById('puzzlePiecesTotal').textContent = puzzleTotalPieces;
    document.getElementById('puzzleMessage').innerHTML = ' Збери картинку!';
    
    // ============================================
    // ШЛЯХ ДО ЗОБРАЖЕННЯ
    // ============================================
    puzzleImageUrl = 'assets/images/kids-leaf-pile.png';
    console.log(' Шлях до зображення:', puzzleImageUrl);
    
    // ============================================
    // СТВОРЮЄМО СЛОТИ В РАМЦІ (4x4 = 16 СЛОТІВ)
    // ============================================
    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
            const slot = document.createElement('div');
            slot.className = 'puzzle-slot';
            slot.setAttribute('data-row', row);
            slot.setAttribute('data-col', col);
            slot.setAttribute('data-filled', 'false');
            slot.setAttribute('data-piece-id', '');
            
            slot.style.cssText = `
                position: relative;
                width: 100%;
                height: 100%;
                background: rgba(139, 69, 19, 0.1);
                border: 2px dashed #8B4513;
                border-radius: 8px;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.2s;
                box-sizing: border-box;
            `;
            
            // Номер слоту 
            const slotNumber = document.createElement('span');
            slotNumber.style.cssText = `
                position: absolute;
                top: 5px;
                left: 5px;
                font-size: 12px;
                color: #8B4513;
                font-weight: bold;
                opacity: 0.5;
                z-index: 10;
            `;
            slotNumber.textContent = `${row * 4 + col + 1}`;
            slot.appendChild(slotNumber);
            
            // ========== DRAG AND DROP ДЛЯ СЛОТУ ==========
            slot.addEventListener('dragover', (e) => {
                e.preventDefault();
                if (slot.getAttribute('data-filled') === 'false') {
                    slot.style.background = 'rgba(76, 175, 80, 0.3)';
                    slot.style.border = '2px solid #4CAF50';
                }
            });
            
            slot.addEventListener('dragleave', () => {
                if (slot.getAttribute('data-filled') === 'false') {
                    slot.style.background = 'rgba(139, 69, 19, 0.1)';
                    slot.style.border = '2px dashed #8B4513';
                }
            });
            
            slot.addEventListener('drop', (e) => {
                e.preventDefault();
                
                if (slot.getAttribute('data-filled') === 'true') {
                    document.getElementById('puzzleMessage').innerHTML = ' Це місце вже зайняте!';
                    return;
                }
                
                const pieceId = e.dataTransfer.getData('text/plain');
                const piece = document.getElementById(pieceId);
                
                if (!piece) return;
                
                const pieceRow = parseInt(piece.getAttribute('data-row'));
                const pieceCol = parseInt(piece.getAttribute('data-col'));
                
                // Перевіряємо чи правильне місце
                if (pieceRow === row && pieceCol === col) {
                    // ПРАВИЛЬНО!
                    slot.setAttribute('data-filled', 'true');
                    slot.setAttribute('data-piece-id', pieceId);
                    
                    // Видаляємо номер слоту
                    if (slotNumber.parentNode) {
                        slot.removeChild(slotNumber);
                    }
                    
                    // ВАЖЛИВО: Зберігаємо фон з частини
                    const pieceBg = window.getComputedStyle(piece).backgroundImage;
                    const pieceBgPosition = window.getComputedStyle(piece).backgroundPosition;
                    
                    slot.style.backgroundImage = pieceBg;
                    slot.style.backgroundSize = '400px 400px';
                    slot.style.backgroundPosition = pieceBgPosition;
                    slot.style.backgroundRepeat = 'no-repeat';
                    slot.style.backgroundColor = 'transparent';
                    slot.style.border = '2px solid #4CAF50';
                    
                    // Видаляємо частину з контейнера
                    piece.remove();
                    
                    // Оновлюємо лічильник
                    puzzleCorrectCount++;
                    document.getElementById('puzzlePiecesPlaced').textContent = puzzleCorrectCount;
                    
                    document.getElementById('puzzleMessage').innerHTML = ' Правильно! Молодець!';
                    
                    // Перевіряємо чи зібрано весь пазл (16 частин!)
                    if (puzzleCorrectCount === puzzleTotalPieces) {
                        completePuzzle();
                    }
                } else {
                    // НЕПРАВИЛЬНО
                    document.getElementById('puzzleMessage').innerHTML = ' Це не те місце! Спробуй ще!';
                    slot.style.background = 'rgba(244, 67, 54, 0.3)';
                    slot.style.border = '2px solid #f44336';
                    
                    setTimeout(() => {
                        if (slot.getAttribute('data-filled') === 'false') {
                            slot.style.background = 'rgba(139, 69, 19, 0.1)';
                            slot.style.border = '2px dashed #8B4513';
                        }
                    }, 500);
                }
            });
            
            frame.appendChild(slot);
            puzzleSlots.push(slot);
        }
    }
    
    // ============================================
    // СТВОРЮЄМО ЧАСТИНИ ПАЗЛА - 16 ШТУК!
    // ============================================
    
    // Створюємо 16 частин (4x4 = 16)
    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
            const pieceId = `puzzle-piece-${row}-${col}`;
            const piece = document.createElement('div');
            piece.id = pieceId;
            piece.className = 'puzzle-piece';
            piece.setAttribute('draggable', 'true');
            piece.setAttribute('data-row', row);
            piece.setAttribute('data-col', col);
            
            // Встановлюємо CSS фон
            piece.style.cssText = `
                width: 100px;
                height: 100px;
                border-radius: 15px;
                border: 4px solid #FF9800;
                cursor: grab;
                transition: all 0.2s;
                box-shadow: 0 6px 0 #B26A00;
                position: relative;
                margin: 0 auto;
                background-image: url('${puzzleImageUrl}');
                background-size: 400px 400px;
                background-position: -${col * 100}px -${row * 100}px;
                background-repeat: no-repeat;
                background-color: white;
            `;
            
            // ========== DRAG AND DROP ДЛЯ ЧАСТИНИ ==========
            piece.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', piece.id);
                piece.style.opacity = '0.9';
                piece.style.cursor = 'grabbing';
                piece.style.transform = 'scale(1.05)';
                piece.style.boxShadow = '0 8px 0 #B26A00, 0 0 15px rgba(255,152,0,0.5)';
            });
            
            piece.addEventListener('dragend', () => {
                piece.style.opacity = '1';
                piece.style.cursor = 'grab';
                piece.style.transform = 'scale(1)';
                piece.style.boxShadow = '0 6px 0 #B26A00';
            });
            
            piecesContainer.appendChild(piece);
            puzzlePieces.push(piece);
        }
    }
    
    // ПЕРЕМІШУЄМО ЧАСТИНИ
    shufflePuzzlePieces();
    
    console.log(` Створено ${puzzlePieces.length} частин пазла з 16`);
}

// ============================================
// ПЕРЕМІШУВАННЯ ЧАСТИН
// ============================================
function shufflePuzzlePieces() {
    const container = document.getElementById('puzzlePiecesContainer');
    const pieces = Array.from(container.children);
    
    for (let i = pieces.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        container.appendChild(pieces[j]);
    }
    
    console.log('🔄 Частини пазла перемішано!');
}

// ============================================
// ПЕРЕВІРКА ПАЗЛА
// ============================================
function checkPuzzleComplete() {
    if (puzzleCorrectCount === puzzleTotalPieces) {
        completePuzzle();
    } else {
        const remaining = puzzleTotalPieces - puzzleCorrectCount;
        document.getElementById('puzzleMessage').innerHTML = ` Залишилось ${remaining} частин!`;
        document.getElementById('puzzleMessage').style.color = '#FF9800';
    }
}

// ============================================
// ПЕРЕМОГА!
// ============================================
function completePuzzle() {
    console.log('ПАЗЛ ЗІБРАНО! 16/16');
    
    document.getElementById('puzzleMessage').innerHTML = ' ВІТАЄМО! ТИ ЗІБРАВ ПАЗЛ! (16/16) ';
    document.getElementById('puzzleMessage').style.color = '#FFD700';
    document.getElementById('puzzleMessage').style.background = '#FFF9C4';
    document.getElementById('puzzleMessage').style.border = '4px solid #FFD700';
    
    // Анімація рамки
    const frame = document.getElementById('puzzleFrame');
    frame.style.animation = 'celebrate 1.5s';
    setTimeout(() => { frame.style.animation = ''; }, 1500);
    
    // Звук перемоги
    if (typeof window.playSound === 'function') window.playSound('celebration');
    
    // Завершуємо гру
    setTimeout(() => {
        if (typeof window.completeGame === 'function') {
            window.completeGame(5, 3);
        }
    }, 2000);
}

// ============================================
// СКИНУТИ ПАЗЛ
// ============================================
function resetPuzzle() {
    console.log('🔄 Скидання пазла...');
    initPuzzle();
    document.getElementById('puzzleMessage').innerHTML = '🔄 Гра скинута!';
    document.getElementById('puzzleMessage').style.color = '#4CAF50';
    document.getElementById('puzzleMessage').style.background = '#F3E5F5';
    document.getElementById('puzzleMessage').style.border = 'none';
}

// ============================================
// ДОДАЄМО СТИЛІ
// ============================================
const puzzleStyle = document.createElement('style');
puzzleStyle.textContent = `
    @keyframes celebrate {
        0% { transform: scale(1); border-color: #FFD700; box-shadow: 0 0 20px gold; }
        50% { transform: scale(1.05); border-color: #FF8C00; box-shadow: 0 0 40px orange; }
        100% { transform: scale(1); border-color: #FFD700; box-shadow: 0 0 20px gold; }
    }
    
    .puzzle-piece {
        transition: all 0.2s;
        user-select: none;
        -webkit-user-drag: element;
    }
    
    .puzzle-piece:hover {
        transform: scale(1.05) !important;
        box-shadow: 0 8px 0 #B26A00, 0 0 15px rgba(255, 152, 0, 0.5) !important;
        border-color: #FFD700 !important;
    }
    
    .puzzle-slot {
        transition: all 0.2s;
    }
    
    .puzzle-slot[data-filled="true"] {
        background-size: 400px 400px !important;
        background-repeat: no-repeat !important;
    }
`;
document.head.appendChild(puzzleStyle);

// ============================================
// РОБИМО ФУНКЦІЇ ГЛОБАЛЬНИМИ
// ============================================
window.initializePuzzle = initializePuzzle;
window.checkPuzzleComplete = checkPuzzleComplete;
window.resetPuzzle = resetPuzzle;

console.log(' Kids in Leaf Pile завантажено! (16 частин)');