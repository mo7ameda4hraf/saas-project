let boxStar = document.getElementById("images-star");
let paragraphBox = document.getElementById("paragraph");
let imageEndBox = document.getElementById("imageEnd")
    // console.log(boxStar);

function sliderBox(content, image) {

    paragraphBox.innerHTML = content
    imageEndBox.src = image

}
let opjectAuto = [
    { content: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magni, asperiores fuga. Officiis, repellendus modi ducimus architecto quasi consequatur labore fuga amet quisquam reiciendis, quos error nihil veniam alias nesciunt quod? ', image: 'photo/Aven.png' },
    { content: ' who chooses to enjoy a pleasure that has no annoying consequences, or one who avoids a pain that produces no resulta that has no annoying consequences, or that has no annoying consequences, or', image: 'photo/Ideaa.png' },
    { content: 'Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maximeNam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime', image: 'photo/Velocity 9.png' },
    { content: 'Get your blood tests delivered at the home collect a sample from management news. Get your blood tests delivered at the home collect a sample from management news. Get your blood tests delivered at the home collect a sample from management newd at the home.', image: 'photo/Liva.png' },
    { content: 'The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested The standard chunk of Lorem Ipsum used since the 1500s ishose interested', image: 'photo/Treva.png' }
]

let currentIndex = 0;

function autoPlay() {
    const slide = opjectAuto[currentIndex];
    sliderBox(slide.content, slide.image);
    currentIndex = (currentIndex + 1) % opjectAuto.length;
}
setInterval(autoPlay, 2000)

const dots = document.querySelectorAll('.dots div');
let current = 0;

setInterval(() => {
    dots.forEach(dot => dot.classList.remove('active'));
    dots[current].classList.add('active');
    current = (current + 1) % dots.length;

}, 2000);