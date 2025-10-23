// Функція для знаходження найбільшого спільного дільника (НСД) за алгоритмом Евкліда
function gcd(a, b) {
    return b ? gcd(b, a % b) : a;
}

// Функція для скорочення дробу
function simplifyFraction(num, den) {
    const common = gcd(num, den);
    return {
        num: num / common,
        den: den / common
    };
}

let currentNumerator, currentDenominator;
let simplifiedNumerator, simplifiedDenominator;

// Функція для генерації "незвичайного" дробу
function generateNewFraction() {
    let commonFactor;
    do {
        // Генеруємо випадковий НСД від 2 до 4 (для кращої візуалізації)
        commonFactor = Math.floor(Math.random() * 3) + 2; 

        // Генеруємо скорочений чисельник і знаменник (від 1 до 7)
        simplifiedNumerator = Math.floor(Math.random() * 7) + 1;
        simplifiedDenominator = Math.floor(Math.random() * 7) + 2; 

        // Переконуємося, що скорочений дріб не є цілим числом і менший за одиницю
        if (simplifiedNumerator >= simplifiedDenominator) {
            continue; // Пропускаємо, якщо дріб >= 1
        }
    } while (gcd(simplifiedNumerator, simplifiedDenominator) !== 1 || 
             simplifiedDenominator * commonFactor > 12); // Обмежуємо знаменник до 12 для наочності

    currentNumerator = simplifiedNumerator * commonFactor;
    currentDenominator = simplifiedDenominator * commonFactor;

    displayFraction();
    drawPizza();
    document.getElementById('message').textContent = '';
    document.getElementById('input-numerator').value = '';
    document.getElementById('input-denominator').value = '';
}

// Функція для відображення дробу
function displayFraction() {
    document.getElementById('numerator').textContent = currentNumerator;
    document.getElementById('denominator').textContent = currentDenominator;
}

// ФУНКЦІЯ МАЛЮВАННЯ ПІЦИ - ВИПРАВЛЕНО
function drawPizza() {
    const pizzaContainer = document.getElementById('pizza-container');
    
    // Перевіряємо, чи існує елемент візуалізації
    let pizzaViz = pizzaContainer.querySelector('.pizza-viz');
    if (!pizzaViz) {
        // Якщо елемента немає, створюємо його і додаємо
        pizzaViz = document.createElement('div');
        pizzaViz.className = 'pizza-viz';
        pizzaContainer.appendChild(pizzaViz);
    }

    const totalSlices = currentDenominator;
    const shadedSlices = currentNumerator;

    let gradientStops = [];
    const sliceAngle = 360 / totalSlices;
    let currentAngle = 0;
    
    // Колір "начинки" та "тіста"
    const toppingColor = '#ffb347'; // Помаранчевий (заливка)
    const crustColor = '#f9d949'; // Жовтий (тісто)

    // Генеруємо конічний градієнт для візуалізації шматочків
    for (let i = 0; i < totalSlices; i++) {
        const startAngle = currentAngle;
        const endAngle = currentAngle + sliceAngle;
        
        // Визначаємо колір: якщо шматочок у чисельнику, він зафарбований
        const color = (i < shadedSlices) ? toppingColor : crustColor;

        // Додаємо зупинки градієнта
        gradientStops.push(`${color} ${startAngle}deg ${endAngle}deg`);
        
        currentAngle = endAngle;
    }

    const gradient = `conic-gradient(${gradientStops.join(', ')})`;
    pizzaViz.style.background = gradient;
}

// Функція для перевірки відповіді (залишилася без змін, оскільки логіка була вірна)
function checkAnswer() {
    const inputNum = parseInt(document.getElementById('input-numerator').value);
    const inputDen = parseInt(document.getElementById('input-denominator').value);
    const messageElement = document.getElementById('message');

    if (isNaN(inputNum) || isNaN(inputDen) || inputNum <= 0 || inputDen <= 0) {
        messageElement.textContent = "Будь ласка, введіть додатні числа у відповідь.";
        messageElement.className = 'message incorrect';
        return;
    }

    // Скорочуємо введену відповідь, щоб перевірити, чи вона є мінімальною
    const simplifiedInput = simplifyFraction(inputNum, inputDen);

    if (simplifiedInput.num === simplifiedNumerator && simplifiedInput.den === simplifiedDenominator) {
        messageElement.textContent = `🎉 Вірно! Дріб ${currentNumerator}/${currentDenominator} скорочується до ${simplifiedNumerator}/${simplifiedDenominator}. Ви знайшли мінімальну кількість шматочків!`;
        messageElement.className = 'message correct';
    } else if (inputNum / inputDen === currentNumerator / currentDenominator) {
        // Це коректний, але не повністю скорочений дріб
        messageElement.textContent = `🧐 Правильно, але це не найменша кількість шматочків. Спробуйте скоротити дріб ще більше!`;
        messageElement.className = 'message incorrect';
    } else {
        messageElement.textContent = `❌ Неправильно. Спробуйте ще раз!`;
        messageElement.className = 'message incorrect';
    }
}

// Ініціалізація
generateNewFraction();