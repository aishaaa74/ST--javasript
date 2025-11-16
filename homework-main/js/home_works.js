const input = document.getElementById('gmail_input');
const button = document.getElementById('gmail_button');
const result = document.getElementById('gmail_result');

const inn_input = document.getElementById('inn_input');
const inn_button = document.getElementById('inn_button');
const inn_result = document.getElementById('inn_result');

const gmailRegExp = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

const innRegExp = /^(\d{12})$/;


button.addEventListener('click', ()=>{
    const value = input.value.trim();
    if (gmailRegExp.test(value)){
        result.textContent = 'Почта верна';
        result.style.color = 'green';
    }else{
         result.textContent = 'Почта не верна';
         result.style.color = 'red';
    }
});


inn_button.addEventListener('click', ()=>{
    const value = inn_input.value.trim();
    if (innRegExp.test(value)){
        inn_result.textContent = 'Правильный ИНН';
        inn_result.style.color = 'green';
    }else{
         inn_result.textContent = 'Не правильный ИНН';
         inn_result.style.color = 'red';
    }
});



//Секундомер
let milliseconds = 0;
let intervalId;
let running = false;

function updateTimer() {
    milliseconds++;
    
    // Рассчитываем минуты, секунды и миллисекунды
    const minutes = Math.floor(milliseconds / 6000); // 6000 = 60 сек * 100 десятых долей
    const seconds = Math.floor((milliseconds % 6000) / 100);
    const tenths = milliseconds % 100;
    
    // Обновляем все элементы
    document.getElementById('minutesS').innerText = minutes.toString().padStart(2, '0');
    document.getElementById('secondsS').innerText = seconds.toString().padStart(2, '0');
    document.getElementById('ml-secondsS').innerText = tenths.toString().padStart(2, '0');
}

// Функция сброса таймера
function resetTimer() {
    milliseconds = 0;
    document.getElementById('minutesS').innerText = '00';
    document.getElementById('secondsS').innerText = '00';
    document.getElementById('ml-secondsS').innerText = '00';
    
    if (running) {
        clearInterval(intervalId);
        running = false;
    }
}

// Обработчики событий
document.getElementById('start').addEventListener('click', function() {
    if (!running) {
        intervalId = setInterval(updateTimer, 10); // 10ms = 0.01 секунды
        running = true;
    }
});

document.getElementById('stop').addEventListener('click', function() {
    if (running) {
        clearInterval(intervalId);
        running = false;
    }
});

document.getElementById('reset').addEventListener('click', resetTimer);