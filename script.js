function nextSlide() {
    document.getElementById('slide1').classList.remove('active');
    document.getElementById('slide2').classList.add('active');
}

function prevSlide() {
    document.getElementById('slide2').classList.remove('active');
    document.getElementById('slide1').classList.add('active');
}

function finishSlide() {
    document.getElementById('slide2').classList.remove('active');
    document.getElementById('slide3').classList.add('active');
}
