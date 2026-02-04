const input = document.getElementById("searchInput");
const cards = Array.from(document.querySelectorAll(".card"));
const noResults = document.getElementById("noResults");

function normalize(str){
  return (str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function filterProducts(){
  const q = normalize(input.value.trim());
  let visibleCount = 0;

  cards.forEach(card => {
    const haystack = normalize(card.getAttribute("data-search") || card.innerText);
    const match = haystack.includes(q);
    card.style.display = match ? "" : "none";
    if (match) visibleCount++;
  });

  if (noResults){
    noResults.style.display = (q.length > 0 && visibleCount === 0) ? "block" : "none";
  }
}

if (input){
  input.addEventListener("input", filterProducts);
}
// ===== Slider Promo =====
(function(){
  const slider = document.getElementById("promoSlider");
  if(!slider) return;

  const slides = Array.from(slider.querySelectorAll(".slide"));
  const dots = Array.from(slider.querySelectorAll(".dot"));
  const prevBtn = slider.querySelector(".prev");
  const nextBtn = slider.querySelector(".next");

  let index = 0;
  let timer = null;

  function show(i){
    index = (i + slides.length) % slides.length;

    slides.forEach((s, n) => s.classList.toggle("active", n === index));
    dots.forEach((d, n) => d.classList.toggle("active", n === index));
  }

  function next(){ show(index + 1); }
  function prev(){ show(index - 1); }

  function start(){
    stop();
    timer = setInterval(next, 4500);
  }
  function stop(){
    if(timer) clearInterval(timer);
    timer = null;
  }

  nextBtn?.addEventListener("click", () => { next(); start(); });
  prevBtn?.addEventListener("click", () => { prev(); start(); });

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => { show(i); start(); });
  });

  // pausa al pasar el mouse
  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", start);

  // swipe básico en móvil
  let startX = 0;
  slider.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  }, {passive:true});

  slider.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;
    const diff = endX - startX;
    if(Math.abs(diff) > 40){
      diff < 0 ? next() : prev();
      start();
    }
  }, {passive:true});

  show(0);
  start();
})();
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

// todas las imágenes de productos
document.querySelectorAll(".card__img img").forEach(img => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightbox.style.display = "flex";
  });
});

// cerrar al clickear fondo
lightbox.addEventListener("click", () => {
  lightbox.style.display = "none";
  lightboxImg.src = "";
});

// cerrar con ESC
document.addEventListener("keydown", e => {
  if(e.key === "Escape"){
    lightbox.style.display = "none";
    lightboxImg.src = "";
  }
});
