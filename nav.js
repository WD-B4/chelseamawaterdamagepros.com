(function(){
var t=document.querySelector(".menu-toggle"),n=document.getElementById("navlinks");
if(t&&n){t.addEventListener("click",function(){var o=n.classList.toggle("open");t.setAttribute("aria-expanded",o?"true":"false");t.setAttribute("aria-label",o?"Close menu":"Open menu");});}
var bs=document.querySelectorAll(".navbtn");
bs.forEach(function(b){b.addEventListener("click",function(e){var li=b.parentNode;var o=li.classList.toggle("open");b.setAttribute("aria-expanded",o?"true":"false");bs.forEach(function(x){if(x!==b){x.parentNode.classList.remove("open");x.setAttribute("aria-expanded","false");}});e.stopPropagation();});});
document.addEventListener("click",function(e){if(!e.target.closest(".has-drop")){document.querySelectorAll(".has-drop.open").forEach(function(l){l.classList.remove("open");l.querySelector(".navbtn").setAttribute("aria-expanded","false");});}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){document.querySelectorAll(".has-drop.open").forEach(function(l){l.classList.remove("open");});if(n){n.classList.remove("open");}}});
})();
