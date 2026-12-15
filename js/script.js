/* ---------------------------------------------------
   David Bonneville · Script 
   --------------------------------------------------- */

/* ---------- Menu hamburguer ---------- */
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

if (menuBtn && menu) {
  menuBtn.addEventListener("click", function () {
    if (menu.classList.contains("is-open")) {
      menu.classList.remove("is-open");
    } else {
      menu.classList.add("is-open");
    }
  });

  const menuLinks = menu.querySelectorAll("a");
  for (let i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener("click", function () {
      menu.classList.remove("is-open");
    });
  }
}

/* ---------- Controlos do vídeo ---------- */
const video = document.getElementById("video");
const soundBtn = document.getElementById("sound-btn");
const pauseBtn = document.getElementById("pause-btn");

if (video && soundBtn) {
  soundBtn.addEventListener("click", function () {
    if (video.muted) {
      video.muted = false;
      soundBtn.textContent = "Som: Ligado";
    } else {
      video.muted = true;
      soundBtn.textContent = "Som: Desligado";
    }
  });
}

if (video && pauseBtn) {
  pauseBtn.addEventListener("click", function () {
    if (video.paused) {
      video.play();
      pauseBtn.textContent = "Pausar trailer";
    } else {
      video.pause();
      pauseBtn.textContent = "Retomar trailer";
    }
  });
}

/* ---------- 3. Filtro da filmografia ---------- */
const filtroBtns = document.querySelectorAll(".filtro-btn");
const filmeCards = document.querySelectorAll("#grelha .card");

if (filtroBtns.length > 0 && filmeCards.length > 0) {
  for (let i = 0; i < filtroBtns.length; i++) {
    filtroBtns[i].addEventListener("click", function () {
      const categoriaFiltros = this.textContent.trim();

      for (let j = 0; j < filtroBtns.length; j++) {
        filtroBtns[j].classList.remove("is-active");
      }
      this.classList.add("is-active");

      for (let k = 0; k < filmeCards.length; k++) {
        const categoriaCard = filmeCards[k].getAttribute("data-categoria");

        if (categoriaFiltros === "Todos" || (categoriaCard && categoriaCard.indexOf(categoriaFiltros) !== -1)) {
          filmeCards[k].classList.remove("hidden");
        } else {
          filmeCards[k].classList.add("hidden");
        }
      }
    });
  }
}

/* ---------- 4. Botão voltar ao topo ---------- */
const backTopBtn = document.getElementById("btn-voltar-topo");

if (backTopBtn) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 200 || document.documentElement.scrollTop > 200) {
      backTopBtn.classList.add("is-visible");
    } else {
      backTopBtn.classList.remove("is-visible");
    }
  });

  backTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}