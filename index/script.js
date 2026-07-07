// ======================================
// PORTFOLIO JAVASCRIPT
// ======================================

console.log("Portfolio Loaded Successfully!");

// ======================================
// TYPING EFFECT
// ======================================

const text = "Santusti Borah";

let index = 0;

function typeWriter(){

    if(index < text.length){

        document.getElementById("typing").innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter,120);

    }

}

window.onload = function(){

    typeWriter();

    revealCards();

};

// ======================================
// DARK MODE
// ======================================

const darkBtn = document.getElementById("darkBtn");

// Check previous preference

if(localStorage.getItem("theme")=="dark"){

    document.body.classList.add("dark");

    darkBtn.innerHTML="☀️";

}

darkBtn.addEventListener("click",function(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        darkBtn.innerHTML="☀️";

    }

    else{

        localStorage.setItem("theme","light");

        darkBtn.innerHTML="🌙";

    }

});

// ======================================
// SCROLL TO TOP BUTTON
// ======================================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",function(){

    if(window.scrollY>300){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ======================================
// REVEAL CARDS
// ======================================

const cards=document.querySelectorAll(".card");

function revealCards(){

    cards.forEach(function(card){

        const position=card.getBoundingClientRect().top;

        const screen=window.innerHeight;

        if(position<screen-100){

            card.classList.add("show");

        }

    });

}

window.addEventListener("scroll",revealCards);

// ======================================
// ACTIVE NAVIGATION
// ======================================

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",function(){

    let current="";

    sections.forEach(function(section){

        const sectionTop=section.offsetTop;

        if(scrollY>=sectionTop-150){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(function(link){

        link.classList.remove("active");

        if(link.getAttribute("href")=="#"+current){

            link.classList.add("active");

        }

    });

});

// ======================================
// SKILL BAR ANIMATION
// ======================================

const bars=document.querySelectorAll(".bar div");

bars.forEach(function(bar){

    const width=bar.style.width;

    bar.style.width="0";

    setTimeout(function(){

        bar.style.width=width;

    },600);

});

// ======================================
// FIRST VISIT MESSAGE
// ======================================

if(!localStorage.getItem("visited")){

    setTimeout(function(){

        alert("👋 Welcome to Santusti Borah's Portfolio!");

    },1000);

    localStorage.setItem("visited","yes");

}

// ======================================
// KEYBOARD SHORTCUT
// Press D to toggle Dark Mode
// ======================================

document.addEventListener("keydown",function(e){

    if(e.key=="d" || e.key=="D"){

        darkBtn.click();

    }

});

// ======================================
// CURRENT YEAR
// ======================================

const year=document.getElementById("year");

if(year){

    year.innerHTML=new Date().getFullYear();

}