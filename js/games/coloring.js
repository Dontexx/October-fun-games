// Гра 6: Cute Pumpkin
function initializeColoring() {
    console.log('🎨 Запуск Cute Pumpkin');
    
    const gameContent = document.getElementById('game6Content');
    if (!gameContent) {
        console.error('❌ game6Content не знайдено!');
        return;
    }
    
    gameContent.innerHTML = `
        <div style="text-align: center; padding: 20px; font-family: Arial, sans-serif;">
            <h2 style="color: #FF5722; font-size: 36px; margin-bottom: 5px; text-shadow: 2px 2px 0 #FFE0B2;">
                🎃 Cute Pumpkin
            </h2>
            <p style="font-size: 18px; color: #E65100; margin-bottom: 20px; font-weight: bold;">
                Розфарбуй гарбуза! / Color the pumpkin!
            </p>
            
            <!-- ПАНЕЛЬ ІНСТРУМЕНТІВ -->
            <div style="display: flex; justify-content: center; gap: 15px; margin: 20px 0; flex-wrap: wrap;">
                <div style="background: linear-gradient(135deg, #FFE0B2, #FFCC80); padding: 15px 25px; border-radius: 50px; box-shadow: 0 6px 0 #B26A00;">
                    <span style="font-size: 18px; font-weight: bold; color: #4A148C;">🖌️ ПЕНЗЕЛЬ</span>
                </div>
            </div>
            
            <!-- РОЗМІР ПЕНЗЛЯ -->
            <div style="background: linear-gradient(135deg, #E1BEE7, #CE93D8); padding: 15px 25px; border-radius: 50px; margin: 15px auto; max-width: 500px; box-shadow: 0 6px 0 #6A1B9A;">
                <div style="display: flex; align-items: center; justify-content: center; gap: 20px; flex-wrap: wrap;">
                    <span style="font-size: 18px; font-weight: bold; color: #4A148C;">🖌️ РОЗМІР:</span>
                    <div style="display: flex; gap: 10px; align-items: center;">
                        <button onclick="changeBrushSize(-2)" style="width: 40px; height: 40px; background: #9C27B0; color: white; border: none; border-radius: 50%; font-size: 20px; font-weight: bold; cursor: pointer; box-shadow: 0 4px 0 #6A1B9A;">−</button>
                        <span id="brushSizeDisplay" style="font-size: 22px; font-weight: bold; color: #4A148C; background: white; padding: 5px 20px; border-radius: 30px; border: 3px solid #9C27B0;">15</span>
                        <button onclick="changeBrushSize(2)" style="width: 40px; height: 40px; background: #9C27B0; color: white; border: none; border-radius: 50%; font-size: 20px; font-weight: bold; cursor: pointer; box-shadow: 0 4px 0 #6A1B9A;">+</button>
                    </div>
                    <button onclick="resetBrushSize()" style="background: #FF9800; color: white; padding: 8px 20px; border: none; border-radius: 30px; font-size: 16px; font-weight: bold; cursor: pointer; box-shadow: 0 4px 0 #B26A00;">↺</button>
                </div>
            </div>
            
            <!-- ПАЛІТРА КОЛЬОРІВ -->
            <div style="background: linear-gradient(135deg, #F5F5F5, #EEEEEE); padding: 20px; border-radius: 50px; margin: 20px auto; max-width: 600px; box-shadow: 0 8px 0 #BDBDBD;">
                <h3 style="color: #4A148C; font-size: 20px; margin-bottom: 15px;">КОЛЬОРИ / COLORS</h3>
                <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
                    <div class="color-btn" data-color="#FF9800" data-name="Помаранчевий" onclick="setColor('#FF9800', 'Помаранчевий')" style="width: 50px; height: 50px; background: #FF9800; border-radius: 50%; cursor: pointer; border: 4px solid white; box-shadow: 0 4px 0 #B26A00; transition: all 0.2s;"></div>
                    <div class="color-btn" data-color="#FF5722" data-name="Яскраво-помаранчевий" onclick="setColor('#FF5722', 'Яскраво-помаранчевий')" style="width: 50px; height: 50px; background: #FF5722; border-radius: 50%; cursor: pointer; border: 4px solid white; box-shadow: 0 4px 0 #B26A00; transition: all 0.2s;"></div>
                    <div class="color-btn" data-color="#FFC107" data-name="Жовтий" onclick="setColor('#FFC107', 'Жовтий')" style="width: 50px; height: 50px; background: #FFC107; border-radius: 50%; cursor: pointer; border: 4px solid white; box-shadow: 0 4px 0 #B26A00; transition: all 0.2s;"></div>
                    <div class="color-btn" data-color="#8BC34A" data-name="Зелений" onclick="setColor('#8BC34A', 'Зелений')" style="width: 50px; height: 50px; background: #8BC34A; border-radius: 50%; cursor: pointer; border: 4px solid white; box-shadow: 0 4px 0 #558B2F; transition: all 0.2s;"></div>
                    <div class="color-btn" data-color="#795548" data-name="Коричневий" onclick="setColor('#795548', 'Коричневий')" style="width: 50px; height: 50px; background: #795548; border-radius: 50%; cursor: pointer; border: 4px solid white; box-shadow: 0 4px 0 #4E342E; transition: all 0.2s;"></div>
                    <div class="color-btn" data-color="#9C27B0" data-name="Фіолетовий" onclick="setColor('#9C27B0', 'Фіолетовий')" style="width: 50px; height: 50px; background: #9C27B0; border-radius: 50%; cursor: pointer; border: 4px solid white; box-shadow: 0 4px 0 #6A1B9A; transition: all 0.2s;"></div>
                    <div class="color-btn" data-color="#2196F3" data-name="Синій" onclick="setColor('#2196F3', 'Синій')" style="width: 50px; height: 50px; background: #2196F3; border-radius: 50%; cursor: pointer; border: 4px solid white; box-shadow: 0 4px 0 #0D47A1; transition: all 0.2s;"></div>
                    <div class="color-btn" data-color="#F44336" data-name="Червоний" onclick="setColor('#F44336', 'Червоний')" style="width: 50px; height: 50px; background: #F44336; border-radius: 50%; cursor: pointer; border: 4px solid white; box-shadow: 0 4px 0 #B71C1C; transition: all 0.2s;"></div>
                </div>
            </div>
            
            <!-- КОНТЕЙНЕР З ГАРБУЗОМ -->
            <div style="display: flex; justify-content: center; margin: 20px 0;">
                <div style="background: linear-gradient(135deg, #FFF9C4, #FFF59D); padding: 30px; border-radius: 60px; box-shadow: 0 15px 0 #FBC02D; border: 6px solid #FFB300;">
                    <div style="position: relative; width: 500px; height: 500px; margin: 0 auto;">
                        
                        <!-- ============================================ -->
                        <!-- ГАРБУЗ -->
                        <!-- ============================================ -->
                        <img id="pumpkinTemplate" src="assets/images/pumpkin-outline.png" alt="Pumpkin Outline" 
                             style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: contain; pointer-events: none; z-index: 3; opacity: 1;">
                        
                        <!-- КАНВАС ДЛЯ РОЗМАЛЬОВКИ -->
                        <canvas id="pumpkinCanvas" width="500" height="500" 
                                style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: block; cursor: crosshair; border-radius: 30px; z-index: 2;">
                        </canvas>
                        
                        <!-- НЕВИДИМИЙ КАНВАС ДЛЯ МАСКИ -->
                        <canvas id="maskCanvas" width="500" height="500" 
                                style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: none;">
                        </canvas>
                    </div>
                </div>
            </div>
            
            <!-- КНОПКИ КЕРУВАННЯ -->
            <div style="display: flex; justify-content: center; gap: 20px; margin: 25px 0; flex-wrap: wrap;">
                <button onclick="clearCanvas()" style="background: #f44336; color: white; padding: 12px 30px; border: none; border-radius: 50px; font-size: 18px; font-weight: bold; cursor: pointer; box-shadow: 0 6px 0 #B71C1C; display: flex; align-items: center; gap: 8px;">
                    🧹 ОЧИСТИТИ
                </button>
                <button onclick="savePumpkin()" style="background: #9C27B0; color: white; padding: 12px 40px; border: none; border-radius: 50px; font-size: 18px; font-weight: bold; cursor: pointer; box-shadow: 0 6px 0 #6A1B9A; display: flex; align-items: center; gap: 8px;">
                    📸 ЗБЕРЕГТИ
                </button>
            </div>
            
            <!-- ПОВІДОМЛЕННЯ -->
            <div id="coloringMessage" style="font-size: 18px; margin: 20px 0; min-height: 40px; font-weight: bold; color: #4CAF50; background: #F3E5F5; padding: 12px 30px; border-radius: 50px; display: inline-block;">
                🎨 Обери колір і малюй!
            </div>
            
            <!-- ІНСТРУКЦІЯ -->
            <div style="background: linear-gradient(135deg, #FFE0B2, #FFCC80); padding: 15px; border-radius: 30px; margin: 30px auto; max-width: 700px; border-left: 8px solid #FF9800; box-shadow: 0 6px 0 #B26A00;">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <span style="font-size: 40px;">🎨</span>
                    <div style="text-align: left;">
                        <h3 style="color: #4A148C; font-size: 18px; margin-bottom: 3px;">Як малювати?</h3>
                        <p style="font-size: 14px; color: #4A148C; margin: 0;">
                            1. Обери колір з палітри<br>
                            2. Змінюй розмір пензля +/−<br>
                            3. Малюй прямо по гарбузу!<br>
                            4. Збережи свій шедевр!
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Ініціалізуємо канвас
    initPumpkinCanvas();
}

// ============================================
// ГЛОБАЛЬНІ ЗМІННІ
// ============================================
let pumpkinCanvas, ctx, maskCanvas, maskCtx;
let currentColor = '#FF9800';
let currentColorName = 'Помаранчевий';
let brushSize = 15;
let isDrawing = false;
let lastX = 0, lastY = 0;
let pumpkinMaskLoaded = false;

// ============================================
// ІНІЦІАЛІЗАЦІЯ КАНВАСУ
// ============================================
function initPumpkinCanvas() {
    console.log('🎃 Ініціалізація гарбуза...');
    
    pumpkinCanvas = document.getElementById('pumpkinCanvas');
    maskCanvas = document.getElementById('maskCanvas');
    
    if (!pumpkinCanvas || !maskCanvas) {
        console.error('❌ Канвас не знайдено!');
        return;
    }
    
    ctx = pumpkinCanvas.getContext('2d');
    maskCtx = maskCanvas.getContext('2d');
    
    // Налаштування пензля
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    // Очищаємо канваси
    ctx.clearRect(0, 0, 500, 500);
    maskCtx.clearRect(0, 0, 500, 500);
    
    // Створюємо маску гарбуза
    createPumpkinMask();
    
    // ========== НАЛАШТУВАННЯ ПОДІЙ ==========
    pumpkinCanvas.addEventListener('mousedown', startDrawing);
    pumpkinCanvas.addEventListener('mousemove', draw);
    pumpkinCanvas.addEventListener('mouseup', stopDrawing);
    pumpkinCanvas.addEventListener('mouseleave', stopDrawing);
    
    // Для мобільних пристроїв
    pumpkinCanvas.addEventListener('touchstart', handleTouch);
    pumpkinCanvas.addEventListener('touchmove', handleTouch);
    pumpkinCanvas.addEventListener('touchend', stopDrawing);
    
    // Оновлюємо відображення розміру
    document.getElementById('brushSizeDisplay').textContent = brushSize;
    
    console.log('✅ Гарбуз готовий до малювання!');
}

// ============================================
// СТВОРЕННЯ МАСКИ ГАРБУЗА
// ============================================
function createPumpkinMask() {
    const pumpkinImg = document.getElementById('pumpkinTemplate');
    
    if (pumpkinImg.complete) {
        drawMaskFromImage(pumpkinImg);
    } else {
        pumpkinImg.onload = function() {
            drawMaskFromImage(pumpkinImg);
            console.log('✅ Маска гарбуза створена!');
        };
        pumpkinImg.onerror = function() {
            console.error('❌ Помилка завантаження зображення!');
            createFallbackMask();
        };
    }
}

function drawMaskFromImage(img) {
    maskCtx.clearRect(0, 0, 500, 500);
    maskCtx.drawImage(img, 0, 0, 500, 500);
    
    const imageData = maskCtx.getImageData(0, 0, 500, 500);
    const data = imageData.data;
    
    for (let i = 0; i < data.length; i += 4) {
        const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
        
        if (brightness < 200) {
            data[i] = 0;
            data[i + 1] = 0;
            data[i + 2] = 0;
            data[i + 3] = 255;
        } else {
            data[i + 3] = 0;
        }
    }
    
    maskCtx.putImageData(imageData, 0, 0);
    pumpkinMaskLoaded = true;
}

function createFallbackMask() {
    maskCtx.clearRect(0, 0, 500, 500);
    maskCtx.beginPath();
    maskCtx.ellipse(250, 250, 180, 200, 0, 0, Math.PI * 2);
    maskCtx.fillStyle = 'black';
    maskCtx.fill();
    pumpkinMaskLoaded = true;
}

// ============================================
// ПЕРЕВІРКА ЧИ ПІКСЕЛЬ В МЕЖАХ ГАРБУЗА
// ============================================
function isPointInPumpkin(x, y) {
    if (!pumpkinMaskLoaded) return true;
    if (x < 0 || x >= 500 || y < 0 || y >= 500) return false;
    
    const pixelData = maskCtx.getImageData(x, y, 1, 1).data;
    return pixelData[0] === 0 && pixelData[1] === 0 && pixelData[2] === 0 && pixelData[3] > 0;
}

// ============================================
// ФУНКЦІЇ МАЛЮВАННЯ
// ============================================
function startDrawing(e) {
    e.preventDefault();
    
    const pos = getCanvasCoordinates(e);
    
    if (!isPointInPumpkin(pos.x, pos.y)) {
        document.getElementById('coloringMessage').innerHTML = '⚠️ Малюй тільки всередині гарбуза!';
        return;
    }
    
    isDrawing = true;
    lastX = pos.x;
    lastY = pos.y;
}

function draw(e) {
    e.preventDefault();
    if (!isDrawing) return;
    
    const pos = getCanvasCoordinates(e);
    
    if (!isPointInPumpkin(pos.x, pos.y) || !isPointInPumpkin(lastX, lastY)) {
        return;
    }
    
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(pos.x, pos.y);
    ctx.strokeStyle = currentColor;
    ctx.lineWidth = brushSize;
    ctx.stroke();
    
    lastX = pos.x;
    lastY = pos.y;
}

function stopDrawing() {
    isDrawing = false;
}

function handleTouch(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent(e.type === 'touchstart' ? 'mousedown' : 'mousemove', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    
    if (e.type === 'touchstart') {
        startDrawing(mouseEvent);
    } else if (e.type === 'touchmove') {
        draw(mouseEvent);
    }
}

function getCanvasCoordinates(e) {
    const rect = pumpkinCanvas.getBoundingClientRect();
    const scaleX = pumpkinCanvas.width / rect.width;
    const scaleY = pumpkinCanvas.height / rect.height;
    
    let clientX, clientY;
    
    if (e.touches) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
    } else {
        clientX = e.clientX;
        clientY = e.clientY;
    }
    
    const canvasX = (clientX - rect.left) * scaleX;
    const canvasY = (clientY - rect.top) * scaleY;
    
    return {
        x: Math.max(0, Math.min(canvasX, pumpkinCanvas.width)),
        y: Math.max(0, Math.min(canvasY, pumpkinCanvas.height))
    };
}

// ============================================
// ФУНКЦІЇ РОЗМІРУ ПЕНЗЛЯ
// ============================================
function changeBrushSize(delta) {
    brushSize += delta;
    
    // Обмеження розміру (від 5 до 50)
    if (brushSize < 5) brushSize = 5;
    if (brushSize > 50) brushSize = 50;
    
    document.getElementById('brushSizeDisplay').textContent = brushSize;
    document.getElementById('coloringMessage').innerHTML = `🖌️ Розмір пензля: ${brushSize}`;
}

function resetBrushSize() {
    brushSize = 15;
    document.getElementById('brushSizeDisplay').textContent = brushSize;
    document.getElementById('coloringMessage').innerHTML = `🖌️ Розмір пензля: ${brushSize} (стандартний)`;
}

// ============================================
// ДОПОМІЖНІ ФУНКЦІЇ
// ============================================
function setColor(color, name) {
    currentColor = color;
    currentColorName = name;
    
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.style.border = '4px solid white';
        btn.style.transform = 'scale(1)';
        btn.style.boxShadow = '0 4px 0 #B26A00';
    });
    
    const selectedBtn = document.querySelector(`.color-btn[data-color="${color}"]`);
    if (selectedBtn) {
        selectedBtn.style.border = '4px solid #FFD700';
        selectedBtn.style.transform = 'scale(1.15)';
        selectedBtn.style.boxShadow = '0 6px 0 #B26A00';
    }
    
    document.getElementById('coloringMessage').innerHTML = `🎨 Вибрано: ${name}`;
}

function clearCanvas() {
    ctx.clearRect(0, 0, 500, 500);
    document.getElementById('coloringMessage').innerHTML = '🧹 Канвас очищено!';
}

function savePumpkin() {
    const saveCanvas = document.createElement('canvas');
    saveCanvas.width = 500;
    saveCanvas.height = 500;
    const saveCtx = saveCanvas.getContext('2d');
    
    saveCtx.fillStyle = 'white';
    saveCtx.fillRect(0, 0, 500, 500);
    saveCtx.drawImage(pumpkinCanvas, 0, 0);
    
    const pumpkinImg = document.getElementById('pumpkinTemplate');
    saveCtx.drawImage(pumpkinImg, 0, 0, 500, 500);
    
    const link = document.createElement('a');
    link.download = 'my-cute-pumpkin.png';
    link.href = saveCanvas.toDataURL('image/png');
    link.click();
    
    document.getElementById('coloringMessage').innerHTML = '📸 Гарбуза збережено!';
    
    if (typeof window.playSound === 'function') window.playSound('success');
    
    setTimeout(() => {
        if (typeof window.completeGame === 'function') {
            window.completeGame(6, 3);
        }
    }, 1000);
}

// ============================================
// СТИЛІ
// ============================================
const coloringStyle = document.createElement('style');
coloringStyle.textContent = `
    .color-btn {
        transition: all 0.2s;
    }
    
    .color-btn:hover {
        transform: scale(1.15) !important;
        box-shadow: 0 6px 0 #B26A00 !important;
    }
    
    #pumpkinCanvas {
        cursor: crosshair;
    }
`;
document.head.appendChild(coloringStyle);

// ============================================
// ГЛОБАЛЬНІ ФУНКЦІЇ
// ============================================
window.initializeColoring = initializeColoring;
window.setColor = setColor;
window.clearCanvas = clearCanvas;
window.savePumpkin = savePumpkin;
window.changeBrushSize = changeBrushSize;
window.resetBrushSize = resetBrushSize;

console.log('✅ Cute Pumpkin завантажено!');