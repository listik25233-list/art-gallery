// Слайдер
var slideNumber = 0;
var allSlides = document.querySelectorAll('.hero-slide');
var allDots = document.querySelectorAll('.nav-dot');

function showSlide(number) {

    for (var i = 0; i < allSlides.length; i++) {
        allSlides[i].classList.remove('active');
        allDots[i].classList.remove('active');
    }

    allSlides[number].classList.add('active');
    allDots[number].classList.add('active');
    
    slideNumber = number;
}

function nextSlide() {
    var next = slideNumber + 1;
    if (next >= allSlides.length) {
        next = 0;
    }
    showSlide(next);
}

function prevSlide() {
    var prev = slideNumber - 1;
    if (prev < 0) {
        prev = allSlides.length - 1;
    }
    showSlide(prev);
}

function startSlider() {
 
    for (var i = 0; i < allSlides.length; i++) {
        var bg = allSlides[i].getAttribute('data-bg');
        var bgDiv = allSlides[i].querySelector('.hero-bg');
        if (bg && bgDiv) {
            bgDiv.style.backgroundImage = bg;
        }
    }
    

    for (var i = 0; i < allDots.length; i++) {
        allDots[i].onclick = function() {
            var num = parseInt(this.getAttribute('data-slide'));
            showSlide(num);
        };
    }
    

    var prevBtn = document.querySelector('.hero-arrow-prev');
    var nextBtn = document.querySelector('.hero-arrow-next');
    
    if (prevBtn) {
        prevBtn.onclick = prevSlide;
    }
    if (nextBtn) {
        nextBtn.onclick = nextSlide;
    }
}