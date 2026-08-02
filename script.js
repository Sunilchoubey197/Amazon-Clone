// ===========================
// Search Products
// ===========================

const searchInput = document.querySelector(".search-box input");
const productCards = document.querySelectorAll(".card");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const keyword = this.value.toLowerCase();

        productCards.forEach(card => {

            const title = card.querySelector("h3").textContent.toLowerCase();

            if (title.includes(keyword)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}


// ===========================
// Buy Now Button
// ===========================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("click", function (e) {

        e.preventDefault();

        const link = this.getAttribute("href");

        if (link && link !== "#") {

            window.open(link, "_blank");

        } else {

            alert("Affiliate Link Not Added Yet.");

        }

    });

});


// ===========================
// Hero Banner Slider
// ===========================

const banner = document.querySelector(".hero-image img");

const banners = [

"images/banner1.jpg",

"images/banner2.jpg",

"images/banner3.jpg"

];

let current = 0;

if (banner) {

setInterval(function(){

current++;

if(current >= banners.length){

current = 0;

}

banner.src = banners[current];

},5000);

}


// ===========================
// Active Navbar
// ===========================

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link=>{

link.addEventListener("click",function(){

navLinks.forEach(item=>{

item.classList.remove("active");

});

this.classList.add("active");

});

});


// ===========================
// Smooth Scroll
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});


// ===========================
// Back To Top Button
// ===========================

const topButton=document.createElement("button");

topButton.innerHTML="↑";

topButton.id="topBtn";

document.body.appendChild(topButton);

topButton.style.position="fixed";
topButton.style.bottom="30px";
topButton.style.right="30px";
topButton.style.width="50px";
topButton.style.height="50px";
topButton.style.border="none";
topButton.style.borderRadius="50%";
topButton.style.background="#ff9900";
topButton.style.color="#fff";
topButton.style.fontSize="22px";
topButton.style.cursor="pointer";
topButton.style.display="none";
topButton.style.zIndex="999";

window.addEventListener("scroll",function(){

if(window.scrollY>300){

topButton.style.display="block";

}else{

topButton.style.display="none";

}

});

topButton.addEventListener("click",function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

});


// ===========================
// Console Message
// ===========================

console.log("Best Product Hub Loaded Successfully");
