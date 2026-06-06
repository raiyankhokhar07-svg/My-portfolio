// Loader
window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.display="none";

},1200);

});

// Typing Effect
const text =
"Web Developer • BCA Student • Software Engineer";

let i = 0;

function type(){

if(i < text.length){

document.getElementById("typing").innerHTML +=
text.charAt(i);

i++;

setTimeout(type,70);

}

}

type();

// Progress Bar
window.addEventListener("scroll",()=>{

let h=document.documentElement;

let scrolled=
(h.scrollTop/
(h.scrollHeight-h.clientHeight))*100;

document.getElementById("progress-bar")
.style.width=scrolled+"%";

});

// Cursor
document.addEventListener("mousemove",e=>{

const cursor=document.querySelector(".cursor");

cursor.style.left=e.clientX+"px";
cursor.style.top=e.clientY+"px";

});

// Counters
document.querySelectorAll(".counter")
.forEach(counter=>{

let target=
+counter.getAttribute("data-target");

let count=0;

const update=()=>{

count++;

counter.innerText=count;

if(count<target){

requestAnimationFrame(update);

}

};

update();

});

// Reveal Animation
function reveal(){

document
.querySelectorAll(".reveal")
.forEach(el=>{

let top=
el.getBoundingClientRect().top;

// Fixed the typo '100s' to '100' here
if(top<window.innerHeight-100){

el.classList.add("active");

}

});

}

window.addEventListener("scroll",reveal);
reveal();
