// 6) *Реалізувати функцію для формування розмітки картки товару. Функція має приймати
// адресу зображення товару (по дефолту, наприклад, взяти https://cdn-icons-png.flaticon.com/512/1170/1170679.png), 
// назву, 
// короткий опис, 
// ціну, 
// ціну зі знижкою (якщо undefined - то не виводити, якщо знижка є - то вивести нову ціну, стару ціну закреслити і порахувати і вивести розмір знижки у відсотках (округлити до цілого))

/**
 * Створює HTML-розмітку картки товару.
 *
 * @param {string} [img='https://wookie.com.ua/content/uploads/images/news/2023/07/6-khoroshikh-kompaktnikh-smartfoniv-dlya-tikh-khto-vtomivsya-vid-lopat/7.jpg']
 *   URL зображення товару (за замовчуванням — картинка смартфона).
 * @param {string} title - Назва товару.
 * @param {string} description - Короткий опис товару.
 * @param {number} price - Повна ціна товару.
 * @param {number} [discountPrice] - Ціна зі знижкою (якщо не вказана — знижка не відображається).
 * @returns {string} HTML-розмітка картки товару.
 */
function createProductCard(
  img = 'https://wookie.com.ua/content/uploads/images/news/2023/07/6-khoroshikh-kompaktnikh-smartfoniv-dlya-tikh-khto-vtomivsya-vid-lopat/7.jpg',
  title,    
    description,
    price,
    discountPrice
) {
  let discountPercent = ''; 
    let priceHTML = `<p class="price">Ціна: ${price} грн</p>`;
    if (discountPrice !== undefined) {
        const discount = price - discountPrice;
        discountPercent = Math.round((discount / price) * 100);
        priceHTML = `<p class="price">Ціна: <span class="old-price" style="text-decoration: line-through;">${price} грн</span> <span class="discount-price">${discountPrice} грн</span> <span class="discount-percent">(${discountPercent}% знижка)</span></p>`;
    }
    return `
    <div class="product-card">
        <img src="${img}" alt="${title}" class="product-image"/>
        <h2 class="product-title">${title}</h2>
        <p class="product-description">${description}</p>
        ${priceHTML}
    </div>
    `;
}
console.log(createProductCard(
  undefined,
  'Смартфон',
    'Samsung Galaxy Z Flip 4 — дорогий, але суперкомпактний у складеному стані',
    10000,
    8000
));

const cardHTML = createProductCard(undefined,
  'Смартфон',
    'Samsung Galaxy Z Flip 4 — дорогий, але суперкомпактний у складеному стані',
    10000,
    8000
)
document.body.insertAdjacentHTML('beforeend', cardHTML);