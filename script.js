// Слайдер блок 6
const slides6 = document.querySelectorAll('.block-6-slide');
const prevBtn6 = document.querySelector('.block-6-prev');
const nextBtn6 = document.querySelector('.block-6-next');
let currentSlide6 = 0;

// Функция показа слайда
function showSlide6(index) {
  slides6.forEach((slide, i) => {
    slide.classList.remove('active');
    slide.style.zIndex = 0;
    if (i === index) {
      slide.classList.add('active');
      slide.style.zIndex = 1;
    }
  });
}

// Кнопка "Назад"
prevBtn6.addEventListener('click', () => {
  currentSlide6 = (currentSlide6 - 1 + slides6.length) % slides6.length;
  showSlide6(currentSlide6);
});

// Кнопка "Вперед"
nextBtn6.addEventListener('click', () => {
  currentSlide6 = (currentSlide6 + 1) % slides6.length;
  showSlide6(currentSlide6);
});

// Показываем первый слайд при загрузке
showSlide6(currentSlide6);

const fixedButton = document.querySelector('.fixed-button');
const block7 = document.getElementById('block-7');

fixedButton.addEventListener('click', (e) => {
  e.preventDefault();

  const nameInput = document.getElementById('name').value.trim();
  const serviceSelect = document.getElementById('service').value;

  if(nameInput === "" || serviceSelect === "") {
    // Если поля пустые — прокрутка к блоку 7
    block7.scrollIntoView({ behavior: 'smooth' });
  } else {
    const phone = "77788720731"; // только цифры, без "+" и пробелов

    // Формируем текст для сообщения
    const text = `Здравствуйте, меня зовут ${nameInput}. Хочу записаться на услугу: ${serviceSelect}.`;

    // Попытка скопировать текст в буфер
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {
        // fallback через execCommand
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      });
    }

    // Кодируем текст для URL
    const encodedText = encodeURIComponent(text);

    // Формируем полный URL
    const url = `https://wa.me/${phone}?text=${encodedText}`;

    // Открываем WhatsApp в новом окне/вкладке
    window.open(url, '_blank');
  }
});

const burgerIcon = document.querySelector('.burger-icon');
const burgerNav = document.querySelector('.burger-nav');

burgerIcon.addEventListener('click', () => {
  burgerNav.style.display = burgerNav.style.display === 'flex' ? 'none' : 'flex';
});



// Находим все ссылки внутри бургер-меню
const menuLinks = document.querySelectorAll('.burger-nav a');

menuLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault(); // отменяем стандартный прыжок

    const targetId = this.getAttribute('href').substring(1); // убираем #
    const targetElement = document.getElementById(targetId);

    if(targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' }); // плавный скролл
    }

    // Если меню открыто — закрываем его после клика
    const burgerNav = this.closest('.burger-nav');
    if (burgerNav) burgerNav.style.display = 'none';
  });
});




//Модалка
document.addEventListener("DOMContentLoaded", () => {
  const serviceCards = document.querySelectorAll('.service-card');
  const modal = document.getElementById('modal');
  const modalContent = document.getElementById('modal-content');

  const priceList = {
    "Стрижки/Укладку": [
      "Мужская стрижка — 5000₸",
      "Женская стрижка — от 7000₸ до 10000₸",
      "детские стрижки — 3000₸",
      "Биозавивка — от 15000₸",
      "Укладка — от 7000₸",
      "Локоны — от 10000₸",
    ],
    "Покраску": [
      "Покраска в один тон — от 15000₸",
      "Покраска корней — от 10000₸",
      "Тонирование волос — от 15000₸",
      "Сложное окрашивание — от 25000₸"
    ],
    "Брови": [
      "Коррекция бровей(без покраски) — 4000₸",
      "Коррекция бровей с покраской(краской) — 5000₸",
      "Коррекция бровей с покраской(хной)— 5500₸"
    ],
    "Шугаринг": [
      "Лицо — 4000₸",
      "Бикини(глубокое) — 10000₸",
      "Подмышки — 1000₸",
      "Грудь — 2000₸",
      "Живот — 3000₸",
      "Руки — 3000₸",
      "Ноги — 5000₸",
      "Спина — 2000₸"
    ],
    "Прочее": [
      "Макияж дневной — 10000₸",
      "Макияж вечерний — 12000₸",
      "Прокол ушей(от 6 мес.) — 6000₸",
      "Маникюр — уточнять цену у мастера"
    ]
  };

function openModal(category) {
  modalContent.innerHTML = ''; // очистка содержимого

  const title = document.createElement('h3');
  title.textContent = `Прайс на ${category}`;
  modalContent.appendChild(title);

  const ul = document.createElement('ul');

  // Объект с индексами для заголовков
  // Например: перед 0-м элементом — "Лицо", перед 1-м элементом — "Тело"
  const headers = {

    // можно добавить другие категории, если нужно
  };

  const items = priceList[category] || [];
  const categoryHeaders = headers[category] || {};

  items.forEach((item, i) => {
    // Если для этого индекса есть заголовок — вставляем
    if(categoryHeaders[i]) {
      const h4 = document.createElement('h4');
      h4.textContent = categoryHeaders[i];
      modalContent.appendChild(h4);
    }

    const li = document.createElement('li');
    li.textContent = item;
    ul.appendChild(li);
  });

  modalContent.appendChild(ul);

  const closeBtn = document.createElement('span');
  closeBtn.innerHTML = "&times;"; // крестик
  closeBtn.classList.add('modal-close-x');
  closeBtn.addEventListener('click', () => modal.classList.remove('show'));
  modalContent.appendChild(closeBtn);


  modal.classList.add('show'); // показываем модалку
}


  serviceCards.forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
      const category = e.currentTarget.dataset.category;
      openModal(category);
    });
  });

  // Закрытие при клике на фон
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('show');
  });
});
