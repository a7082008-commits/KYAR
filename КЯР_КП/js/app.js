document.addEventListener('DOMContentLoaded', () => {
  const shopsData = {
    'Минск': [
      'пр-т. Победителей 9, ТЦ "Galleria Minsk"',
      'ул. Петра Мстиславца 9, ТЦ "Dana Mall"',
      'ул. Бобруйская 6, "Galileo Mall"',
      'пр-т. Победителей 65, ТЦ "Замок"'
    ],
    'Брест': [
      'пр-т. Машерова 16, ТЦ "ЦУМ"',
      'ул. Московская 210, ТЦ "Корона"',
      'ул. Варшавское шоссе 11, ТЦ "Евроопт"'
    ],
    'Гродно': [
      'пр-т. Янки Купалы 87, ТРК "Triniti"',
      'ул. Дубко 17, ТЦ "OldCity"',
      'ул. Советская 18, ТЦ "Неман"'
    ],
    'Витебск': [
      'пр-т. Строителей 15В, ТРЦ "Трио"',
      'ул. Ленина 26А, ТЦ "Марко-Сити"',
      'пр-т. Черняховского 27, ТЦ "GreenЦентр"'
    ],
    'Гомель': [
      'ул. Гагарина 65, ТЦ "Секрет"',
      'ул. Советская 60, ТЦ "Европа"',
      'пр-т. Речицкий 5В, ТЦ "Мандарин Плаза"'
    ],
    'Могилёв': [
      'ул. Первомайская 57, ТЦ "Атриум"',
      'ул. Минское шоссе 31, ТЦ "Парк Сити"',
      'ул. Габровская 45, ТЦ "Е-Сити"'
    ],
    'Барановичи': [
      'ул. Советская 74А, ТЦ "Светиловский"',
      'пр-т. Советский 2, ТЦ "Корона"'
    ],
    'Бобруйск': [
      'ул. Минская 135, ТЦ "Карусель"',
      'ул. 50 лет ВЛКСМ 33, ТЦ "Корона"'
    ],
    'Лида': [
      'ул. Красноармейская 63, ТЦ "Потсдам"',
      'ул. Советская 16, ТЦ "Континент"'
    ],
    'Орша': [
      'ул. Советская 2В, ТЦ "Центрум"',
      'пр-т. Текстильщиков 31, ТЦ "Орша-Сити"'
    ],
    'Солигорск': [
      'ул. Железнодорожная 21А, ТЦ "Галерея"',
      'ул. Козлова 76, ТЦ "Корона"'
    ],
    'Речица': [
      'ул. Пролетарская 118, ТЦ "Квартал"',
      'ул. Советская 80, ТЦ "Global Market"'
    ]
  };

  const cityItems = document.querySelectorAll('.cities-grid__item');
  const addressesContainer = document.querySelector('.addresses-list__container');

  if (cityItems.length && addressesContainer) {
    cityItems.forEach((item) => {
      item.addEventListener('click', () => {
        if (item.classList.contains('cities-grid__item--active')) return;
        const addresses = shopsData[item.textContent.trim()];
        if (!addresses) return;

        cityItems.forEach((el) => el.classList.remove('cities-grid__item--active'));
        item.classList.add('cities-grid__item--active');

        addressesContainer.style.opacity = '0';
        setTimeout(() => {
          addressesContainer.innerHTML = addresses
            .map((addr) => `<li class="addresses-list__item">${addr}</li>`)
            .join('');
          addressesContainer.style.opacity = '1';
        }, 150);
      });
    });
  }

  const cards = document.querySelectorAll('.product-thumb, .product-card, .catalog-card, .item-card');
  const savedFavorites = JSON.parse(localStorage.getItem('iskra_favorites') || '[]');

  const outlineHeartSVG = `
    <svg width="24" height="22" viewBox="0 0 24 22" fill="none" xmlns="http://w3.org">
      <path d="M12 20.35L10.55 19.03C5.4 14.36 2 11.28 2 7.5C2 4.42 4.42 2 7.5 2C9.24 2 10.91 2.81 12 4.09C13.09 2.81 14.76 2 16.5 2C19.58 2 22 4.42 22 7.5C22 11.28 18.6 14.36 13.45 19.04L12 20.35Z" stroke="#2B2D2F" stroke-width="1.3"/>
    </svg>
  `;

  const filledHeartSVG = `
    <svg width="24" height="22" viewBox="0 0 24 22" fill="#B84A4A" xmlns="http://w3.org">
      <path d="M12 20.35L10.55 19.03C5.4 14.36 2 11.28 2 7.5C2 4.42 4.42 2 7.5 2C9.24 2 10.91 2.81 12 4.09C13.09 2.81 14.76 2 16.5 2C19.58 2 22 4.42 22 7.5C22 11.28 18.6 14.36 13.45 19.04L12 20.35Z" stroke="#B84A4A" stroke-width="1.3"/>
    </svg>
  `;

  cards.forEach((card, index) => {
    if (getComputedStyle(card).position === 'static') {
      card.style.position = 'relative';
    }

    let favBtn = card.querySelector('.product-thumb__favorite-btn, .product-card__favorite-btn, [class*="favorite"]');

    if (!favBtn) {
      favBtn = document.createElement('button');
      favBtn.type = 'button';
      favBtn.setAttribute('aria-label', 'Добавить в избранное');
      card.appendChild(favBtn);
    }

    Object.assign(favBtn.style, {
      position: 'absolute',
      top: '18px',
      right: '22px',
      width: '24px',
      height: '22px',
      padding: '0',
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      zIndex: '10',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'transform 0.2s ease'
    });

    const titleEl = card.querySelector('h3, [class*="title"]');
    const productId = titleEl ? titleEl.textContent.trim() : `item_${index}`;

    const setHeartState = (active) => {
      favBtn.classList.toggle('is-favorite', active);
      favBtn.innerHTML = active ? filledHeartSVG : outlineHeartSVG;
    };

    setHeartState(savedFavorites.includes(productId));

    favBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      const nextState = !favBtn.classList.contains('is-favorite');
      setHeartState(nextState);

      favBtn.style.transform = 'scale(1.25)';
      setTimeout(() => { favBtn.style.transform = 'scale(1)'; }, 180);

      const currentList = JSON.parse(localStorage.getItem('iskra_favorites') || '[]');
      if (nextState) {
        if (!currentList.includes(productId)) currentList.push(productId);
      } else {
        const idx = currentList.indexOf(productId);
        if (idx > -1) currentList.splice(idx, 1);
      }
      localStorage.setItem('iskra_favorites', JSON.stringify(currentList));
    });
  });
});
