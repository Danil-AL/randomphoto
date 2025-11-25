document.addEventListener('DOMContentLoaded', () => {
    const generateButton = document.getElementById('generateButton');
    const randomImage = document.getElementById('randomImage');

    // Базовый URL для API Lorem Picsum
    // https://picsum.photos/ - предоставляет случайные изображения
    // /800/600 - указывает ширину 800px и высоту 600px
    // ?random=${Math.random()} - очень важная часть! Добавляет уникальный параметр,
    // чтобы браузер каждый раз запрашивал НОВУЮ картинку, а не брал из кэша.
    const baseUrl = 'https://picsum.photos/800/600';

    // Функция для обновления изображения через API
    function updateImage() {
        // Генерируем уникальный URL для новой случайной картинки
        const newImageUrl = `${baseUrl}?random=${Math.random()}`;

        // Обновляем src изображения
        randomImage.src = newImageUrl;

        // Опционально: можно добавить обработку загрузки, чтобы избежать "мерцания"
        // randomImage.style.opacity = 0; // Скрываем изображение перед загрузкой
        // randomImage.onload = () => {
        //     randomImage.style.opacity = 1; // Показываем после полной загрузки
        // };
        // randomImage.onerror = () => {
        //     console.error('Не удалось загрузить изображение с API.');
        //     // Можно установить изображение-заглушку или показать сообщение об ошибке
        //     randomImage.src = 'https://via.placeholder.com/800x600?text=Ошибка+загрузки';
        // };
    }

    // Добавляем обработчик события для кнопки
    generateButton.addEventListener('click', updateImage);

    // Вызываем функцию при первой загрузке страницы, чтобы сразу показать случайную картинку
    updateImage();
});