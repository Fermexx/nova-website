"use strict";
document.documentElement.classList.add("js");
const toggle=document.querySelector(".menu-toggle");
const nav=document.getElementById("site-nav");
function closeMenu(){if(!toggle||!nav)return;nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation")}
if(toggle&&nav){
 toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){closeMenu();toggle.focus()}});
 document.addEventListener("click",e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target))closeMenu()});
 window.addEventListener("resize",()=>{if(window.innerWidth>680)closeMenu()});
}
const filters=[...document.querySelectorAll("[data-filter]")];
const cards=[...document.querySelectorAll("[data-category]")];
filters.forEach(button=>button.addEventListener("click",()=>{
 const value=button.dataset.filter;
 filters.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
 cards.forEach(card=>{card.hidden=value!=="All"&&card.dataset.category!==value});
}));
if("IntersectionObserver" in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:0.08});
 document.querySelectorAll("[data-reveal]").forEach(el=>{el.classList.add("reveal-ready");observer.observe(el)});
}
