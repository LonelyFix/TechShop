 function all() {
    let inputs = document.querySelectorAll("input");
    let input_values = [];
    for (let i = 0; i < inputs.length; i++) {
        input_values.push(inputs[i].value);
    }
    alert("Отзыв оставлен!")
}
let button = document.querySelector('.btn');
button.addEventListener('click', all);


let links = document.querySelectorAll('.scroll');
let targetID;

links.forEach(function (element) {
    element.addEventListener('click', function (event) {
        event.preventDefault();
        targetID = element.getAttribute('href');
        document.querySelector(targetID).scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});
$('.bxslider').bxSlider({
  minSlides: 4,
  maxSlides: 4,
  slideWidth: 200,
  slideMargin: 50,
  ticker: true,
  speed: 15000
});
