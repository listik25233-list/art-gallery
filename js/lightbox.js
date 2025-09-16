// Лайтбокс
var isOpen = false;

function openLightbox(imgSrc) {
    isOpen = true;
    
    // Создаем лайтбокс
    var lightbox = document.getElementById('lightbox');
    if (!lightbox) {
        makeLightbox();
        lightbox = document.getElementById('lightbox');
    }
    
    // Показываем картинку
    var img = lightbox.querySelector('.lightbox-image');
    img.src = imgSrc;
    
    // Показываем лайтбокс
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function makeLightbox() {
    var html = '<div class="lightbox" id="lightbox">' +
        '<div class="lightbox-overlay"></div>' +
        '<div class="lightbox-content">' +
        '<button class="lightbox-close">&times;</button>' +
        '<img class="lightbox-image" src="" alt="">' +
        '</div>' +
        '</div>';
    
    var div = document.createElement('div');
    div.innerHTML = html;
    var lightbox = div.firstElementChild;
    document.body.appendChild(lightbox);
    
    // Кнопка закрытия
    var closeBtn = lightbox.querySelector('.lightbox-close');
    var overlay = lightbox.querySelector('.lightbox-overlay');
    
    closeBtn.onclick = closeLightbox;
    overlay.onclick = closeLightbox;
}

function closeLightbox() {
    isOpen = false;
    var lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}