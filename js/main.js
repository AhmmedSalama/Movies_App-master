// let landingPage = document.querySelector(".home");

// let imageArray = ["home1.jpg" , "home2.jpg" , "home3.jpg"];

// landingPage.style.backgroundImage = 'url("img/home1.jpg)';


// let randomNumber = Math.floor(Math.random() * imageArray.length );


// let randomOption = true;


// function randomizeImgs(){
//   if( randomOption === true){
//     setInterval(() => {

//       let randomNumber = Math.floor(Math.random() * imageArray.length );
    
//       landingPage.style.backgroundImage = 'url("img/'+  imageArray[randomNumber] +'")';
    
//     }, 4000);
    
//   }
// }
// randomizeImgs();

let listActive = document.querySelectorAll("header .nav-item .nav-link");

listActive.forEach((li) => {
  li.addEventListener("click", function () {
    listActive.forEach((el) => el.classList.remove("active"));

    this.classList.add("active");
  });
});


window.addEventListener('scroll', function() {
  const header = document.querySelector('header');
  const navbartoggler = document.querySelector('.navbar-toggler');
  if (window.scrollY > 50) {
    header.classList.add('shadow');
    navbartoggler.classList.remove('white-icon');
  } else {
    header.classList.remove('shadow');
    navbartoggler.classList.add('white-icon');
  }
});

