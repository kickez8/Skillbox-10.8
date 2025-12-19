
document.addEventListener('DOMContentLoaded', function() {
    
    const thumbnails = document.querySelectorAll('.thumbnail');
    const fullImage = document.getElementById('fullImage');
    const placeholder = document.getElementById('placeholder');
    
    console.log('Найдено миниатюр:', thumbnails.length);
    
    thumbnails.forEach(function(thumbnail) {
        thumbnail.addEventListener('click', function() {
            console.log('Кликнули на миниатюру!');
            
            const fullSizeUrl = this.getAttribute('data-full');
            console.log('URL большого изображения:', fullSizeUrl);
            
            if (!fullSizeUrl) {
                console.error('Не найден data-full атрибут!');
                return;
            }
            
            fullImage.src = fullSizeUrl;
            fullImage.alt = "Полноразмерное изображение";
            
            fullImage.style.display = 'block';
            placeholder.style.display = 'none';
            
            console.log('Изображение обновлено!');
        });
    });
    
    setTimeout(() => {
        if (thumbnails.length > 0) {
            console.log('Авто-клик на первую миниатюру для теста...');
            thumbnails[0].click();
        }
    }, 1000);
});