// Карта
function makeMap() {
    if (typeof ymaps === 'undefined') {
        return;
    }
    
    ymaps.ready(function () {
        var map = new ymaps.Map('map', {
            center: [55.7558, 37.6176],
            zoom: 15,
            controls: ['zoomControl', 'fullscreenControl']
        });
    });
}

// Запуск всего
document.addEventListener('DOMContentLoaded', function() {
    startSlider();
    startFilters();
    startLightbox();
    
    setTimeout(function() {
        makeMap();
    }, 1000);
});