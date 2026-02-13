// Гра 11: Ghost Color Sort 
function initializeGhostSort() {
    const gameContent = document.getElementById('game11Content');
    gameContent.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <h2 style="color: #6A1B9A; font-size: 36px;">👻 Ghost Color Sort</h2>
            
            <div style="margin: 30px;">
                <button onclick="level1()" style="background: #9C27B0; color: white; padding: 15px 30px; margin: 5px; border: none; border-radius: 30px; font-size: 18px; cursor: pointer; font-weight: bold;">Рівень 1</button>
                <button onclick="level2()" style="background: #9C27B0; color: white; padding: 15px 30px; margin: 5px; border: none; border-radius: 30px; font-size: 18px; cursor: pointer; font-weight: bold;">Рівень 2</button>
                <button onclick="level3()" style="background: #9C27B0; color: white; padding: 15px 30px; margin: 5px; border: none; border-radius: 30px; font-size: 18px; cursor: pointer; font-weight: bold;">Рівень 3</button>
            </div>
            
            <div id="gameArea"></div>
        </div>
    `;
    
    level1();
}

function level1() {
    const area = document.getElementById('gameArea');
    area.innerHTML = `
        <div style="display: flex; justify-content: center; gap: 40px; margin: 40px 0; flex-wrap: wrap;">
            <div id="house1" data-color="orange" data-count="0" style="border: 12px solid orange; padding: 25px; border-radius: 30px; width: 200px; background: white; box-shadow: 0 10px 0 #e68900;">
                <h3 style="color: orange; font-size: 28px; margin-bottom: 15px;">🏠 ORANGE</h3>
                <div id="house1count" style="font-size: 24px; background: orange; color: white; padding: 10px; border-radius: 20px; pointer-events: none;">0/2</div>
            </div>
            <div id="house2" data-color="blue" data-count="0" style="border: 12px solid blue; padding: 25px; border-radius: 30px; width: 200px; background: white; box-shadow: 0 10px 0 #0000b0;">
                <h3 style="color: blue; font-size: 28px; margin-bottom: 15px;">🏠 BLUE</h3>
                <div id="house2count" style="font-size: 24px; background: blue; color: white; padding: 10px; border-radius: 20px; pointer-events: none;">0/2</div>
            </div>
            <div id="house3" data-color="purple" data-count="0" style="border: 12px solid purple; padding: 25px; border-radius: 30px; width: 200px; background: white; box-shadow: 0 10px 0 #4b0082;">
                <h3 style="color: purple; font-size: 28px; margin-bottom: 15px;">🏠 PURPLE</h3>
                <div id="house3count" style="font-size: 24px; background: purple; color: white; padding: 10px; border-radius: 20px; pointer-events: none;">0/2</div>
            </div>
        </div>
        
        <div style="display: flex; justify-content: center; gap: 30px; margin: 40px 0; flex-wrap: wrap; background: #f5f5f5; padding: 30px; border-radius: 50px;">
            <div draggable="true" id="ghost1" data-color="orange" style="background: orange; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #e68900; box-shadow: 0 8px 0 #e68900; cursor: grab;">👻</div>
            <div draggable="true" id="ghost2" data-color="orange" style="background: orange; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #e68900; box-shadow: 0 8px 0 #e68900; cursor: grab;">👻</div>
            <div draggable="true" id="ghost3" data-color="blue" style="background: blue; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #0000b0; box-shadow: 0 8px 0 #0000b0; cursor: grab;">👻</div>
            <div draggable="true" id="ghost4" data-color="blue" style="background: blue; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #0000b0; box-shadow: 0 8px 0 #0000b0; cursor: grab;">👻</div>
            <div draggable="true" id="ghost5" data-color="purple" style="background: purple; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #4b0082; box-shadow: 0 8px 0 #4b0082; cursor: grab;">👻</div>
            <div draggable="true" id="ghost6" data-color="purple" style="background: purple; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #4b0082; box-shadow: 0 8px 0 #4b0082; cursor: grab;">👻</div>
        </div>
        
        <div id="message" style="font-size: 28px; margin: 30px; color: green; font-weight: bold;"></div>
    `;
    
    setupDragDrop();
}

function level2() {
    const area = document.getElementById('gameArea');
    area.innerHTML = `
        <div style="display: flex; justify-content: center; gap: 40px; margin: 40px 0; flex-wrap: wrap;">
            <div id="house1" data-color="orange" data-count="0" style="border: 12px solid orange; padding: 25px; border-radius: 30px; width: 200px; background: white; box-shadow: 0 10px 0 #e68900;">
                <h3 style="color: orange; font-size: 28px; margin-bottom: 15px;">🏠 ORANGE</h3>
                <div id="house1count" style="font-size: 24px; background: orange; color: white; padding: 10px; border-radius: 20px; pointer-events: none;">0/2</div>
            </div>
            <div id="house2" data-color="blue" data-count="0" style="border: 12px solid blue; padding: 25px; border-radius: 30px; width: 200px; background: white; box-shadow: 0 10px 0 #0000b0;">
                <h3 style="color: blue; font-size: 28px; margin-bottom: 15px;">🏠 BLUE</h3>
                <div id="house2count" style="font-size: 24px; background: blue; color: white; padding: 10px; border-radius: 20px; pointer-events: none;">0/2</div>
            </div>
            <div id="house3" data-color="purple" data-count="0" style="border: 12px solid purple; padding: 25px; border-radius: 30px; width: 200px; background: white; box-shadow: 0 10px 0 #4b0082;">
                <h3 style="color: purple; font-size: 28px; margin-bottom: 15px;">🏠 PURPLE</h3>
                <div id="house3count" style="font-size: 24px; background: purple; color: white; padding: 10px; border-radius: 20px; pointer-events: none;">0/2</div>
            </div>
            <div id="house4" data-color="gold" data-count="0" style="border: 12px solid gold; padding: 25px; border-radius: 30px; width: 200px; background: white; box-shadow: 0 10px 0 #ccac00;">
                <h3 style="color: gold; font-size: 28px; margin-bottom: 15px;">🏠 GOLD</h3>
                <div id="house4count" style="font-size: 24px; background: gold; color: white; padding: 10px; border-radius: 20px; pointer-events: none;">0/2</div>
            </div>
        </div>
        
        <div style="display: flex; justify-content: center; gap: 30px; margin: 40px 0; flex-wrap: wrap; background: #f5f5f5; padding: 30px; border-radius: 50px;">
            <div draggable="true" id="ghost1" data-color="orange" style="background: orange; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #e68900; box-shadow: 0 8px 0 #e68900; cursor: grab;">👻</div>
            <div draggable="true" id="ghost2" data-color="orange" style="background: orange; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #e68900; box-shadow: 0 8px 0 #e68900; cursor: grab;">👻</div>
            <div draggable="true" id="ghost3" data-color="blue" style="background: blue; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #0000b0; box-shadow: 0 8px 0 #0000b0; cursor: grab;">👻</div>
            <div draggable="true" id="ghost4" data-color="blue" style="background: blue; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #0000b0; box-shadow: 0 8px 0 #0000b0; cursor: grab;">👻</div>
            <div draggable="true" id="ghost5" data-color="purple" style="background: purple; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #4b0082; box-shadow: 0 8px 0 #4b0082; cursor: grab;">👻</div>
            <div draggable="true" id="ghost6" data-color="purple" style="background: purple; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #4b0082; box-shadow: 0 8px 0 #4b0082; cursor: grab;">👻</div>
            <div draggable="true" id="ghost7" data-color="gold" style="background: gold; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #ccac00; box-shadow: 0 8px 0 #ccac00; cursor: grab;">👻</div>
            <div draggable="true" id="ghost8" data-color="gold" style="background: gold; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #ccac00; box-shadow: 0 8px 0 #ccac00; cursor: grab;">👻</div>
        </div>
        
        <div id="message" style="font-size: 28px; margin: 30px; color: green; font-weight: bold;"></div>
    `;
    
    setupDragDrop();
}

function level3() {
    const area = document.getElementById('gameArea');
    area.innerHTML = `
        <div style="display: flex; justify-content: center; gap: 40px; margin: 40px 0; flex-wrap: wrap;">
            <div id="house1" data-color="orange" data-count="0" style="border: 12px solid orange; padding: 25px; border-radius: 30px; width: 200px; background: white; box-shadow: 0 10px 0 #e68900;">
                <h3 style="color: orange; font-size: 28px; margin-bottom: 15px;">🏠 ORANGE</h3>
                <div id="house1count" style="font-size: 24px; background: orange; color: white; padding: 10px; border-radius: 20px; pointer-events: none;">0/2</div>
            </div>
            <div id="house2" data-color="blue" data-count="0" style="border: 12px solid blue; padding: 25px; border-radius: 30px; width: 200px; background: white; box-shadow: 0 10px 0 #0000b0;">
                <h3 style="color: blue; font-size: 28px; margin-bottom: 15px;">🏠 BLUE</h3>
                <div id="house2count" style="font-size: 24px; background: blue; color: white; padding: 10px; border-radius: 20px; pointer-events: none;">0/2</div>
            </div>
            <div id="house3" data-color="purple" data-count="0" style="border: 12px solid purple; padding: 25px; border-radius: 30px; width: 200px; background: white; box-shadow: 0 10px 0 #4b0082;">
                <h3 style="color: purple; font-size: 28px; margin-bottom: 15px;">🏠 PURPLE</h3>
                <div id="house3count" style="font-size: 24px; background: purple; color: white; padding: 10px; border-radius: 20px; pointer-events: none;">0/2</div>
            </div>
            <div id="house4" data-color="gold" data-count="0" style="border: 12px solid gold; padding: 25px; border-radius: 30px; width: 200px; background: white; box-shadow: 0 10px 0 #ccac00;">
                <h3 style="color: gold; font-size: 28px; margin-bottom: 15px;">🏠 GOLD</h3>
                <div id="house4count" style="font-size: 24px; background: gold; color: white; padding: 10px; border-radius: 20px; pointer-events: none;">0/2</div>
            </div>
            <div id="house5" data-color="brown" data-count="0" style="border: 12px solid brown; padding: 25px; border-radius: 30px; width: 200px; background: white; box-shadow: 0 10px 0 #654321;">
                <h3 style="color: brown; font-size: 28px; margin-bottom: 15px;">🏠 BROWN</h3>
                <div id="house5count" style="font-size: 24px; background: brown; color: white; padding: 10px; border-radius: 20px; pointer-events: none;">0/2</div>
            </div>
        </div>
        
        <div style="display: flex; justify-content: center; gap: 30px; margin: 40px 0; flex-wrap: wrap; background: #f5f5f5; padding: 30px; border-radius: 50px;">
            <div draggable="true" id="ghost1" data-color="orange" style="background: orange; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #e68900; box-shadow: 0 8px 0 #e68900; cursor: grab;">👻</div>
            <div draggable="true" id="ghost2" data-color="orange" style="background: orange; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #e68900; box-shadow: 0 8px 0 #e68900; cursor: grab;">👻</div>
            <div draggable="true" id="ghost3" data-color="blue" style="background: blue; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #0000b0; box-shadow: 0 8px 0 #0000b0; cursor: grab;">👻</div>
            <div draggable="true" id="ghost4" data-color="blue" style="background: blue; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #0000b0; box-shadow: 0 8px 0 #0000b0; cursor: grab;">👻</div>
            <div draggable="true" id="ghost5" data-color="purple" style="background: purple; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #4b0082; box-shadow: 0 8px 0 #4b0082; cursor: grab;">👻</div>
            <div draggable="true" id="ghost6" data-color="purple" style="background: purple; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #4b0082; box-shadow: 0 8px 0 #4b0082; cursor: grab;">👻</div>
            <div draggable="true" id="ghost7" data-color="gold" style="background: gold; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #ccac00; box-shadow: 0 8px 0 #ccac00; cursor: grab;">👻</div>
            <div draggable="true" id="ghost8" data-color="gold" style="background: gold; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #ccac00; box-shadow: 0 8px 0 #ccac00; cursor: grab;">👻</div>
            <div draggable="true" id="ghost9" data-color="brown" style="background: brown; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #654321; box-shadow: 0 8px 0 #654321; cursor: grab;">👻</div>
            <div draggable="true" id="ghost10" data-color="brown" style="background: brown; width: 100px; height: 100px; border-radius: 50% 50% 0 0; display: flex; align-items: center; justify-content: center; font-size: 50px; color: white; margin: 15px; border: 5px solid #654321; box-shadow: 0 8px 0 #654321; cursor: grab;">👻</div>
        </div>
        
        <div id="message" style="font-size: 28px; margin: 30px; color: green; font-weight: bold;"></div>
    `;
    
    setupDragDrop();
}

function setupDragDrop() {
    const houses = document.querySelectorAll('[id^="house"]');
    const ghosts = document.querySelectorAll('[draggable="true"]');
    
    ghosts.forEach(ghost => {
        ghost.addEventListener('dragstart', function(e) {
            e.dataTransfer.setData('text/plain', this.id);
            // ПРИБИРАЄМО ПРОЗОРІСТЬ
            this.style.opacity = '1';
        });
        
        ghost.addEventListener('dragend', function() {
            this.style.opacity = '1';
        });
    });
    
    houses.forEach(house => {
        const houseChildren = house.querySelectorAll('*');
        houseChildren.forEach(child => {
            child.style.pointerEvents = 'none';
        });
        
        house.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.background = '#f0f0f0';
        });
        
        house.addEventListener('dragleave', function() {
            this.style.background = 'white';
        });
        
        house.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.background = 'white';
            
            const ghostId = e.dataTransfer.getData('text/plain');
            const ghost = document.getElementById(ghostId);
            
            if (!ghost) return;
            
            const ghostColor = ghost.getAttribute('data-color');
            const houseColor = this.getAttribute('data-color');
            const currentCount = parseInt(this.getAttribute('data-count'));
            
            if (ghostColor === houseColor && currentCount < 2) {
                const newCount = currentCount + 1;
                this.setAttribute('data-count', newCount);
                
                const houseId = this.id;
                const countId = houseId + 'count';
                const counterElement = document.getElementById(countId);
                
                if (counterElement) {
                    counterElement.innerHTML = newCount + '/2';
                    counterElement.style.pointerEvents = 'none';
                }
                
                ghost.remove();
                
                document.getElementById('message').innerHTML = 'Правильно! Молодець!';
                
                const totalGhosts = document.querySelectorAll('[draggable="true"]').length;
                if (totalGhosts === 0) {
                    document.getElementById('message').innerHTML = 'ВІТАЄМО! РІВЕНЬ ПРОЙДЕНО!';
                }
            } else if (ghostColor !== houseColor) {
                document.getElementById('message').innerHTML = '❌ Неправильний будинок!';
            } else if (currentCount >= 2) {
                document.getElementById('message').innerHTML = '❌ В будинку вже 2 привиди!';
            }
        });
    });
}

window.initializeGhostSort = initializeGhostSort;
window.level1 = level1;
window.level2 = level2;
window.level3 = level3;
window.setupDragDrop = setupDragDrop;