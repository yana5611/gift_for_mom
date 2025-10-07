// Главная функция для запуска игр
function startGame(gameType) {
    const container = document.getElementById('game-container');
    
    // Красивое появление контейнера
    container.style.opacity = '0';
    container.innerHTML = '';
    
    setTimeout(() => {
        container.style.opacity = '1';
        
        switch(gameType) {
            case 'cake':
                createCakeGame(container);
                break;
            case 'find':
                createFindGame(container);
                break;
            case 'wish':
                createWishGame(container);
                break;
            case 'memory':
                createMemoryGame(container);
                break;
        }
    }, 300);
}

// Игра 1: Собери Торт Любви
function createCakeGame(container) {
    container.innerHTML = `
        <div class="cake-game">
            <h2>🎂 Собери Торт Нашей Любви!</h2>
            <p>Перетащи слои торта в область сборки. Каждый слой — это годы нашей любви!</p>
            
            <div class="cake-parts">
                <div class="cake-part" draggable="true" style="background: #f8c471;" title="Слой Заботы"></div>
                <div class="cake-part" draggable="true" style="background: #f5b7b1;" title="Слой Тепла"></div>
                <div class="cake-part" draggable="true" style="background: #d7bde2;" title="Слой Мудрости"></div>
                <div class="cake-part" draggable="true" style="background: #a9dfbf;" title="Слой Ласки"></div>
                <div class="cake-part" draggable="true" style="background: #aed6f1;" title="Слой Поддержки"></div>
            </div>

            <div class="cake-area" id="cake-area">
                <p style="color: #999; padding-top: 70px;">Перетащи слои сюда</p>
            </div>
        </div>
    `;

    const parts = document.querySelectorAll('.cake-part');
    const area = document.getElementById('cake-area');
    
    let collectedParts = 0;

    parts.forEach(part => {
        part.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', part.style.background);
        });
    });

    area.addEventListener('dragover', (e) => {
        e.preventDefault();
        area.style.borderColor = '#ff69b4';
    });

    area.addEventListener('dragleave', () => {
        area.style.borderColor = '#ffb6c1';
    });

    area.addEventListener('drop', (e) => {
        e.preventDefault();
        area.style.borderColor = '#ffb6c1';
        const color = e.dataTransfer.getData('text/plain');
        
        const newPart = document.createElement('div');
        newPart.style.background = color;
        newPart.style.width = '90px';
        newPart.style.height = '25px';
        newPart.style.margin = '4px auto';
        newPart.style.borderRadius = '8px';
        newPart.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
        
        area.appendChild(newPart);
        collectedParts++;

        // Убираем подсказку после первого перетаскивания
        if (collectedParts === 1) {
            area.innerHTML = '';
        }

        if (collectedParts === 5) {
            setTimeout(() => {
                container.innerHTML += `
                    <div style="margin-top: 30px; padding: 25px; background: linear-gradient(145deg, #ffb6c1, #ff69b4); color: white; border-radius: 20px; animation: fadeIn 1s;">
                        <h3>🎉 Торт готов!</h3>
                        <p>Этот торт — как наша любовь: многослойная, сладкая и самая прочная в мире!</p>
                        <p><em>"Спасибо за каждую секунду твоей заботы, мама!"</em></p>
                    </div>
                `;
            }, 800);
        }
    });
}

// Игра 2: Найди Подарки Дома (ИСПРАВЛЕННАЯ ДЛЯ ТЕЛЕФОНОВ)
let foundItems = [];
function createFindGame(container) {
    foundItems = []; // Сбрасываем массив при каждом запуске игры
    
    const isMobile = window.innerWidth <= 768;
    
    container.innerHTML = `
        <div class="find-game">
            <h2>🏡 Найди Скрытые Сокровища Нашего Дома</h2>
            <p>Найди все предметы, которые делают наш дом уютным! ${isMobile ? 'Нажимай на кружки пальцем.' : 'Кликай на кружки с эмодзи.'}</p>
            
            <div class="room-container" style="position: relative; display: inline-block; margin: 20px auto; width: 100%;">
                <!-- Фоновая картинка комнаты -->
                <div class="room-background" style="width: ${isMobile ? '100%' : '600px'}; height: ${isMobile ? '250px' : '400px'}; border: 3px solid #ffb6c1; border-radius: 15px; position: relative; margin: 0 auto; overflow: hidden; background: linear-gradient(135deg, #e8f4f8, #f5e8f8); display: flex; align-items: center; justify-content: center; color: #666;">
                    <div style="text-align: center;">
                        <div style="font-size: ${isMobile ? '36px' : '48px'}; margin-bottom: 10px;">🏠</div>
                        <div>Уютная комната</div>
                        <div style="font-size: 12px; margin-top: 5px;">${isMobile ? 'Нажми на кружки с эмодзи' : 'Кликай на кружки с эмодзи'}</div>
                    </div>
                    
                    <!-- Элементы для поиска - разные позиции для мобильных и десктопов -->
                    <div class="find-item" style="${isMobile ? 'top: 40px; left: 20px;' : 'top: 80px; left: 120px;'}" onclick="findItem(this, 'Семейное фото')" title="Семейное фото">
                        <div style="font-size: ${isMobile ? '20px' : '24px'};">📸</div>
                        <div style="font-size: ${isMobile ? '11px' : '12px'}; margin-top: 2px;">Фото</div>
                    </div>
                    <div class="find-item" style="${isMobile ? 'top: 180px; left: 40px;' : 'top: 250px; left: 100px;'}" onclick="findItem(this, 'Любимая чашка')" title="Любимая чашка">
                        <div style="font-size: ${isMobile ? '20px' : '24px'};">☕</div>
                        <div style="font-size: ${isMobile ? '11px' : '12px'}; margin-top: 2px;">Чашка</div>
                    </div>
                    <div class="find-item" style="${isMobile ? 'top: 100px; left: 50%; transform: translateX(-50%);' : 'top: 180px; left: 200px;'}" onclick="findItem(this, 'Вязаные носочки')" title="Вязаные носочки">
                        <div style="font-size: ${isMobile ? '20px' : '24px'};">🧦</div>
                        <div style="font-size: ${isMobile ? '11px' : '12px'}; margin-top: 2px;">Носочки</div>
                    </div>
                    <div class="find-item" style="${isMobile ? 'top: 50px; right: 20px;' : 'top: 120px; right: 120px;'}" onclick="findItem(this, 'Цветок на окне')" title="Цветок на окне">
                        <div style="font-size: ${isMobile ? '20px' : '24px'};">🌷</div>
                        <div style="font-size: ${isMobile ? '11px' : '12px'}; margin-top: 2px;">Цветок</div>
                    </div>
                </div>
            </div>
            
            <div id="found-items" style="margin-top: 20px; font-size: 1.1em; min-height: 100px;"></div>
            
            <div style="margin-top: 20px; color: #666; font-size: 0.9em; background: rgba(255,255,255,0.7); padding: 10px; border-radius: 10px;">
                💡 Подсказка: ищи предметы в цветных кружках с эмодзи 📸 ☕ 🧦 🌷
            </div>
        </div>
    `;
    
    // Пытаемся загрузить фоновую картинку, если она есть
    loadRoomBackground();
}

function loadRoomBackground() {
    const roomBackground = document.querySelector('.room-background');
    const testImage = new Image();
    
    testImage.onload = function() {
        // Если картинка загрузилась успешно
        roomBackground.style.backgroundImage = 'url("images/mom-room.jpg")';
        roomBackground.style.backgroundSize = 'cover';
        roomBackground.style.backgroundPosition = 'center';
        roomBackground.innerHTML = ''; // Убираем заглушку
        
        // Добавляем элементы обратно после загрузки картинки
        const isMobile = window.innerWidth <= 768;
        roomBackground.innerHTML = `
            <div class="find-item" style="${isMobile ? 'top: 40px; left: 20px;' : 'top: 80px; left: 120px;'}" onclick="findItem(this, 'Семейное фото')" title="Семейное фото">
                <div style="font-size: ${isMobile ? '20px' : '24px'};">📸</div>
                <div style="font-size: ${isMobile ? '11px' : '12px'}; margin-top: 2px;">Фото</div>
            </div>
            <div class="find-item" style="${isMobile ? 'top: 180px; left: 40px;' : 'top: 250px; left: 100px;'}" onclick="findItem(this, 'Любимая чашка')" title="Любимая чашка">
                <div style="font-size: ${isMobile ? '20px' : '24px'};">☕</div>
                <div style="font-size: ${isMobile ? '11px' : '12px'}; margin-top: 2px;">Чашка</div>
            </div>
            <div class="find-item" style="${isMobile ? 'top: 100px; left: 50%; transform: translateX(-50%);' : 'top: 180px; left: 200px;'}" onclick="findItem(this, 'Вязаные носочки')" title="Вязаные носочки">
                <div style="font-size: ${isMobile ? '20px' : '24px'};">🧦</div>
                <div style="font-size: ${isMobile ? '11px' : '12px'}; margin-top: 2px;">Носочки</div>
            </div>
            <div class="find-item" style="${isMobile ? 'top: 50px; right: 20px;' : 'top: 120px; right: 120px;'}" onclick="findItem(this, 'Цветок на окне')" title="Цветок на окне">
                <div style="font-size: ${isMobile ? '20px' : '24px'};">🌷</div>
                <div style="font-size: ${isMobile ? '11px' : '12px'}; margin-top: 2px;">Цветок</div>
            </div>
        `;
    };
    
    testImage.onerror = function() {
        // Если картинка не загрузилась, оставляем градиентный фон
        console.log('Картинка mom-room.jpg не найдена. Используется градиентный фон.');
    };
    
    testImage.src = 'images/mom-room.jpg';
}

function findItem(item, itemName) {
    if (!foundItems.includes(itemName)) {
        foundItems.push(itemName);
        item.style.background = 'rgba(255, 105, 180, 0.9)';
        item.style.border = '3px solid #e75480';
        item.style.color = 'white';
        item.style.transform = 'scale(1.1)';
        item.onclick = null;
        
        const foundContainer = document.getElementById('found-items');
        foundContainer.innerHTML += `<div style="margin: 10px; padding: 10px; background: rgba(255, 182, 193, 0.3); border-radius: 10px; animation: fadeIn 0.5s;">
            ✅ Найдено: ${itemName}
        </div>`;

        if (foundItems.length === 4) {
            setTimeout(() => {
                const container = document.getElementById('game-container');
                container.innerHTML += `
                    <div style="margin-top: 25px; padding: 25px; background: rgba(255, 255, 255, 0.9); border-radius: 20px; border: 3px solid #ff69b4; animation: fadeIn 1s;">
                        <h3 style="color: #e75480;">🏡 Наш Уютный Дом!</h3>
                        <p>Именно такие мелочи создают ту самую атмосферу дома, куда всегда хочется возвращаться.</p>
                        <p><em>"Спасибо, мама, что создаёшь такой уют!"</em></p>
                    </div>
                `;
            }, 1000);
        }
    }
}

// Игра 3: Загадай Желание
function createWishGame(container) {
    container.innerHTML = `
        <div class="wish-game">
            <h2>✨ Загадай Самое Заветное Желание</h2>
            <p>Запиши его здесь — и оно обязательно сбудется! Ведь это мамино желание 💫</p>
            
            <textarea id="wish-input" placeholder="Напиши здесь своё самое сокровенное желание... Пусть Вселенная его услышит!"></textarea>
            <br>
            <button id="wish-button" onclick="sendWishToUniverse()">Зажечь Звезду и Отправить Желание!</button>
            
            <div id="wish-result" style="margin-top: 25px;"></div>
        </div>
    `;
}

function sendWishToUniverse() {
    const wish = document.getElementById('wish-input').value;
    const result = document.getElementById('wish-result');
    
    if (wish.trim() === '') {
        alert('Мамочка, напиши своё желание! Оно самое важное!');
        return;
    }

    // Создаем красивую анимацию
    result.innerHTML = `
        <div style="text-align: center; animation: fadeIn 1s;">
            <div style="font-size: 50px; margin: 10px;">✨🌟💫</div>
            <div style="background: linear-gradient(145deg, #fffacd, #ffd700); padding: 25px; border-radius: 20px; border: 3px solid #ffb347;">
                <h3 style="color: #d2691e;">Твоё желание принято Вселенной!</h3>
                <p style="font-style: italic; margin: 15px 0; font-size: 1.1em;">"${wish}"</p>
                <p style="color: #e75480; font-weight: bold; font-size: 1.2em;">
                    Мечты мамы — самые сильные во Вселенной!<br>
                    Это желание обязательно сбудется! ✨
                </p>
            </div>
        </div>
    `;

    // Очищаем поле
    document.getElementById('wish-input').value = '';
}

// Игра 4: Наша Память
let correctAnswers = 0;
let totalQuestions = 0;
let answeredQuestions = 0;

function createMemoryGame(container) {
    correctAnswers = 0;
    answeredQuestions = 0;
    totalQuestions = 3;
    
    container.innerHTML = `
        <div class="memory-game">
            <h2>📸 Наша Общая Память</h2>
            <p>Давай проверим, насколько хорошо мы помним наши семейные моменты!</p>
            
            <div class="memory-questions">
                <div class="question" id="question1">
                    <p><strong>1. Что я больше всего любила в детстве?</strong></p>
                    <button class="answer-btn" onclick="checkAnswer(this, false, 'question1')">Твои сказки на ночь</button>
                    <button class="answer-btn" onclick="checkAnswer(this, false, 'question1')">Смотреть мультики</button>
                    <button class="answer-btn" onclick="checkAnswer(this, true, 'question1')">Играть в компьютер</button>
                </div>
                
                <div class="question" id="question2">
                    <p><strong>2. Какое твое фирменное блюдо я обожаю?</strong></p>
                    <button class="answer-btn" onclick="checkAnswer(this, false, 'question2')">Супы</button>
                    <button class="answer-btn" onclick="checkAnswer(this, true, 'question2')">Твои пирожки/торты</button>
                    <button class="answer-btn" onclick="checkAnswer(this, false, 'question2')">Салат</button>
                </div>
                
                <div class="question" id="question3">
                    <p><strong>3. Что я ценю в тебе больше всего?</strong></p>
                    <button class="answer-btn" onclick="checkAnswer(this, false, 'question3')">Твою строгость</button>
                    <button class="answer-btn" onclick="checkAnswer(this, true, 'question3')">Твою бесконечную любовь</button>
                    <button class="answer-btn" onclick="checkAnswer(this, false, 'question3')">Твои советы</button>
                </div>
            </div>
            
            <div id="memory-result" style="margin-top: 25px;"></div>
        </div>
    `;
}

function checkAnswer(button, isCorrect, questionId) {
    const questionDiv = document.getElementById(questionId);
    const allButtons = questionDiv.querySelectorAll('.answer-btn');
    
    // Если вопрос уже отвечен - выходим
    if (questionDiv.classList.contains('answered')) {
        return;
    }
    
    // Помечаем вопрос как отвеченный
    questionDiv.classList.add('answered');
    answeredQuestions++;
    
    // Блокируем все кнопки в этом вопросе
    allButtons.forEach(btn => {
        btn.style.pointerEvents = 'none';
        if (btn === button) {
            if (isCorrect) {
                btn.style.background = 'linear-gradient(145deg, #90EE90, #32CD32)';
                btn.style.color = 'white';
                btn.style.border = '2px solid #228B22';
                correctAnswers++;
            } else {
                btn.style.background = 'linear-gradient(145deg, #FFB6C1, #FF69B4)';
                btn.style.color = 'white';
                btn.style.border = '2px solid #DC143C';
            }
        }
    });

    // Проверяем, все ли вопросы отвечены
    if (answeredQuestions === totalQuestions) {
        setTimeout(showMemoryResult, 500);
    }
}

function showMemoryResult() {
    const result = document.getElementById('memory-result');
    let message = '';
    
    if (correctAnswers === 3) {
        message = `
            <div style="background: linear-gradient(145deg, #90EE90, #32CD32); color: white; padding: 25px; border-radius: 20px; text-align: center; animation: fadeIn 1s;">
                <h3>🎉 Идеально! Ты знаешь меня на 100%!</h3>
                <p>Мама, ты помнишь обо всех самых важных моментах! Спасибо за твоё внимание и любовь!</p>
                <div style="font-size: 40px; margin-top: 10px;">💝💝💝</div>
            </div>
        `;
    } else if (correctAnswers >= 1) {
        message = `
            <div style="background: linear-gradient(145deg, #FFD700, #FFA500); color: white; padding: 25px; border-radius: 20px; text-align: center; animation: fadeIn 1s;">
                <h3>💝 Хороший результат! ${correctAnswers} из 3</h3>
                <p>Ты помнишь самое главное! А я помню каждую секунду, проведённую с тобой, мама!</p>
                <div style="font-size: 40px; margin-top: 10px;">💖💖</div>
            </div>
        `;
    } else {
        message = `
            <div style="background: linear-gradient(145deg, #FFB6C1, #FF69B4); color: white; padding: 25px; border-radius: 20px; text-align: center; animation: fadeIn 1s;">
                <h3>❤️ Неважно! 0 из 3</h3>
                <p>Главное — мы любим друг друга! А я помню всё: и твои сказки, и твои пирожки, и каждое тёплое слово!</p>
                <div style="font-size: 40px; margin-top: 10px;">💕</div>
            </div>
        `;
    }
    
    result.innerHTML = message;
}

// Добавляем CSS анимации при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
});