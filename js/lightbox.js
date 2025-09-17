
var lightbox = null;

function openLightbox(src) {
    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.id = 'lightbox';
        lightbox.style.position = 'fixed';
        lightbox.style.top = '0';
        lightbox.style.left = '0';
        lightbox.style.right = '0';
        lightbox.style.bottom = '0';
        lightbox.style.background = 'rgba(0, 0, 0, 0.8)';
        lightbox.style.display = 'flex';
        lightbox.style.alignItems = 'center';
        lightbox.style.justifyContent = 'center';
        lightbox.style.zIndex = '9999';

        var img = document.createElement('img');
        img.style.maxWidth = '90%';
        img.style.maxHeight = '90%';
        img.alt = '';
        lightbox.appendChild(img);

        lightbox.onclick = function() {
            closeLightbox();
        };
        img.onclick = function(e) {
            e.stopPropagation();
        };
    }

    var image = lightbox.querySelector('img');
    image.src = src;
    document.body.appendChild(lightbox);
}

function closeLightbox() {
    if (lightbox && lightbox.parentNode) {
        lightbox.parentNode.removeChild(lightbox);
    }
}