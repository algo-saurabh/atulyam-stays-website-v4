
document.addEventListener("DOMContentLoaded",()=>{
 const h=document.querySelector(".site-header");
 if(h) window.addEventListener("scroll",()=>h.classList.toggle("scrolled",window.scrollY>40));
 const menu=document.querySelector(".menu"), nav=document.querySelector(".nav");
 if(menu && nav) menu.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menu.setAttribute("aria-expanded",String(open));
 });
 const modal=document.getElementById("modal"), mi=document.getElementById("modalImg");
 document.querySelectorAll("[data-lightbox]").forEach(b=>b.addEventListener("click",()=>{if(mi){mi.src=b.dataset.lightbox;modal.classList.add("open")}}));
 if(modal) modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.remove("open")});
 document.querySelectorAll(".reveal").forEach(el=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.12}).observe(el));
});
function closeModal(){document.getElementById("modal")?.classList.remove("open")}
