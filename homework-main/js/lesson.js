//проверка номера
const phoneInput = document.querySelector('#phone_input');
const phoneButton = document.querySelector('#phone_button');
const phoneSpan = document.querySelector('#phone_result');

const phoneInput1 = document.querySelector('#phone_input1');
const phoneButton1 = document.querySelector('#phone_button1');
const phoneSpan1 = document.querySelector('#phone_result1');

const tab_slider = document.querySelector('#tab_slider');

const RussianreqExp = /^\+7 9\d{2} \d{3}-\d{2}-\d{2}$/

//+996550644772
const reqExp = /^\+996 [2579]\d{2} \d{2}-\d{2}-\d{2}$/

phoneButton.addEventListener('click', () => {
  if (reqExp.test(phoneInput.value)) {
    phoneSpan.innerHTML = 'Этот номер существует';
    phoneSpan.style.color = 'green';
  } else {
    phoneSpan.innerHTML = 'Этот номер не существует';
    phoneSpan.style.color = 'red';
  }
})

phoneButton1.addEventListener('click', () => {
  if (RussianreqExp.test(phoneInput1.value)) {
    phoneSpan1.innerHTML = 'Этот номер существует';
    phoneSpan1.style.color = 'green';
  } else {
    phoneSpan1.innerHTML = 'Этот номер не существует';
    phoneSpan1.style.color = 'red';
  }
})

const tabContentCards = document.querySelectorAll('.tab_content_block');
const tabItems = document.querySelectorAll('.tab_content_item');
const tabsItemParent = document.querySelector('.tab_content_items');

let currentIndex = 0;
let intervalId;
let pauseTimeout;

const hideTabsContentCards = () => {
  tabContentCards.forEach(card => card.style.display = 'none');
  tabItems.forEach(tab => tab.classList.remove('tab_content_item_active'));
};

const showTabsContentCards = (index = 0) => {
  hideTabsContentCards();
  tabContentCards[index].style.display = 'block';
  tabItems[index].classList.add('tab_content_item_active');
};

const startAutoSlider = () => {
  intervalId = setInterval(() => {
    currentIndex = (currentIndex + 1) % tabItems.length;
    showTabsContentCards(currentIndex);
  }, 2000);
};

const pauseAutoSlider = () => {
  clearInterval(intervalId);
  clearTimeout(pauseTimeout);
  pauseTimeout = setTimeout(() => {
    startAutoSlider();
  }, 3000)
};

showTabsContentCards(currentIndex);
startAutoSlider();

tabsItemParent.onclick = (event) => {
  if (event.target.classList.contains('tab_content_item')) {
    tabItems.forEach((tab, index) => {
      if (event.target === tab) {
        currentIndex = index;
        showTabsContentCards(currentIndex);
        pauseAutoSlider();
      }
    });
  }
};

const somInput = document.querySelector('#som');
const usdInput = document.querySelector('#usd');
const eurInput = document.querySelector('#eur');

const converter = (element, target1, target2, currentType) => {
  element.addEventListener('input', async () => {
    try {
      const response = await fetch ('../data/converter.json');
      if (!response.ok) throw new Error('Не удалось загрузить данные')

      const data = await response.json();
      const value = parseFloat(element.value);

      if (!element.value || isNaN(value)) {
        target1.value = '';
        target2.value = '';
        return;
      }

      switch(currentType) {
            case 'som' : 
                    target1.value = (value / data.usd).toFixed(2);
                    target2.value = (value / data.eur).toFixed(2);
                     break;
            case 'usd':
                    target1.value = (value * data.usd).toFixed(2);
                    target2.value = ((value * data.usd) / data.eur).toFixed(2);
                    break;
            case 'eur':
                    target1.value = (value * data.eur).toFixed(2);
                    target2.value = ((value * data.eur) / data.usd).toFixed(2);
                    break;

      }
    
    } catch (error) {
            console.error(error);
    }
  });
};

converter(somInput, usdInput, eurInput, 'som');
converter(usdInput, somInput, eurInput, 'usd');
converter(eurInput, somInput, usdInput, 'eur');


// === ПЕРСОНАЖИ STRANGER THINGS ===
const characters = [
    { emoji: '🎲💡', name: 'Майк' },
    { emoji: '👻😰', name: 'Уилл' },
    { emoji: '🦖🎤', name: 'Дастин' },
    { emoji: '👮‍♂️🚔', name: 'Хоппер' },
    { emoji: '🛹🎧', name: 'Макс' },
    { emoji: '📰🔪', name: 'Нэнси' },
    { emoji: '📷📚', name: 'Джонатан' },
    { emoji: '👹🕳️', name: 'Демогоргон' }
];

let currentCharacterIndex = 0;

// === Показ персонажа ===
function showCharacter() {
    const emojiEl = document.getElementById('characterEmoji');
    const nameEl = document.getElementById('characterName');

    if (!emojiEl || !nameEl) return;

    const char = characters[currentCharacterIndex];

    // 1. Показываем смайлики СРАЗУ
    emojiEl.textContent = char.emoji;
    emojiEl.style.opacity = '1';
    emojiEl.style.transform = 'scale(1.2)';

 
    nameEl.textContent = '';
    nameEl.style.opacity = '0';

    setTimeout(() => {
        emojiEl.style.transform = 'scale(1)';
    }, 300);
}

// === КНОПКИ ===
document.addEventListener('DOMContentLoaded', () => {
    const nextBtn = document.getElementById('btn-next');
    const prevBtn = document.getElementById('btn-prev');

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentCharacterIndex = (currentCharacterIndex + 1) % characters.length;
            showCharacter();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentCharacterIndex = (currentCharacterIndex - 1 + characters.length) % characters.length;
            showCharacter();
        });
    }

    showCharacter();
});

// === КНОПКА "ОТВЕТ" ===
document.getElementById('btn-answer')?.addEventListener('click', () => {
    const nameEl = document.getElementById('characterName');
    if (nameEl) {
        nameEl.textContent = characters[currentCharacterIndex].name;
        nameEl.style.opacity = '1';
        nameEl.style.transform = 'translateY(0)';
      
        nameEl.style.textShadow = '0 0 30px #00ffff, 0 0 50px #ff0044';
        setTimeout(() => {
            nameEl.style.textShadow = '0 0 15px #00ffff, 0 0 25px #ff0044';
        }, 3000);
    }
});


document.addEventListener('DOMContentLoaded', () => {
    const cityInput = document.querySelector('.cityName');
    const cityOutput = document.querySelector('.city');
    const tempOutput = document.querySelector('.temp');

    if (!cityInput || !cityOutput || !tempOutput) return;

    const API_KEY = '5effc671f7faf779ad0b909c172ae238'; 
    const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

    const getWeather = async (city) => {
        try {
            const res = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=ru`);
            if (!res.ok) throw new Error('Город не найден');

            const data = await res.json();
            cityOutput.textContent = data.name;
            tempOutput.textContent = `${Math.round(data.main.temp)}°C`;
            
            // Анимация появления
            cityOutput.style.opacity = '0';
            tempOutput.style.opacity = '0';
            setTimeout(() => {
                cityOutput.style.opacity = '1';
                tempOutput.style.opacity = '1';
            }, 100);
        } catch (error) {
            cityOutput.textContent = 'Ошибка';
            tempOutput.textContent = 'Город не найден';
            console.error(error);
        }
    };

    // По нажатию Enter
    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && cityInput.value.trim()) {
            getWeather(cityInput.value.trim());
        }
    });

    // По умолчанию — Бишкек
    getWeather('Bishkek');
});