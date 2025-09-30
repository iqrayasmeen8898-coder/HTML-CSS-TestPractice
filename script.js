// function showSlide(n) {
//     index = (n + dots.length) % dots.length;
//     slides.style.transform = `translateX(${-index * 320}px)`;
//     dots.forEach(dot => dot.classList.remove('active'));
//     dots[index].classList.add('active');
// }

// document.querySelector('.prev').addEventListener('click', () => {
//     showSlide(index - 1);
// });

// document.querySelector('.next').addEventListener('click', () => {
//     showSlide(index + 1);
// });

// dots.forEach((dot, i) => {
//     dot.addEventListener('click', () => showSlide(i));
// });
// const slides = document.querySelector('.slides');
// const testimonial_slider = document.querySelectorAll('.testimonial_slider');
// const testimonial_box = document.querySelectorAll('.testimonial_box');
// const profile = document.querySelectorAll('.profile');
// const info = document.querySelectorAll('.info');
// const prev = document.querySelectorAll('.prev');
// const next = document.querySelectorAll('.next');
// const dots = document.querySelectorAll('.dots');
// const quote = document.querySelectorAll('.quote');
// function init(){
//     testimonial_box.forEach((box,i)=>{
//      box.style.left = i*100+'%';
//     });
//     let numberofslides = testimonial_box.length;
//     testimonial_box[0].classList.add('active'); 
//     profile[0].classList.add('active'); 
//     createdots();
// }
// init();
// function createdots(){
// }

// prev.addEventListener('click',()=>{
    // slides.style.transform = 'translateX(-" + 100 + "px )" ;  
//     slides.style.transform = `translateX(${-index * 320}px)`;
//     dots.forEach(dot => dot.classList.remove('active'));
//     dots[index].classList.add('active');
// });

// document.querySelector('.prev').addEventListener('click', () => {
//     showSlide(index - 1);
// });

// document.querySelector('.next').addEventListener('click', () => {
//     showSlide(index + 1);
// });

// dots.forEach((dot, i) => {
//     dot.addEventListener('click', () => showSlide(i));
// });
var dot = document.getElementsByClassName("dot");
var dot = document.getElementById("slide");
dot[0].onclick=function(){
        slides.style.transform = "translateX(0px)";
    }
    dot[1].onclick=function(){
        slides.style.transform = "translateX(-800px)";
    }
    dot[2].onclick=function(){
        slides.style.transform = "translateX(-1600px)";
    }
    dot[3].onclick=function(){
        slides.style.transform = "translateX(-2400px)";
    }
// var prev = document.querySelector('.prev');
// next[0].onclick=function(){
//     slides.style.transform = "translateX(0px)";
// }
// prev[0].onclick=function(){
//     slides.style.transform="translateX(-320px)";
// }
// }