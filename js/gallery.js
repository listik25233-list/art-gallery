
function filterGallery(category) {
    var items = document.querySelectorAll('.gallery-item');
    
    for (var i = 0; i < items.length; i++) {
        var item = items[i];
        var itemCategory = item.getAttribute('data-category');
        
        if (category === 'all' || itemCategory === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    }
}

function startFilters() {
    var buttons = document.querySelectorAll('.filter-btn');
    
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].onclick = function() {
            var category = this.getAttribute('data-category');
            filterGallery(category);
            

            for (var j = 0; j < buttons.length; j++) {
                buttons[j].classList.remove('active');
            }

            this.classList.add('active');
        };
    }
}

function startLightbox() {
    var images = document.querySelectorAll('.gallery-item img');
    
    for (var i = 0; i < images.length; i++) {
        images[i].onclick = function() {
            openLightbox(this.src);
        };
    }
}