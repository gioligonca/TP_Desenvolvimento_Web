/* ---------------------------------------------------
   David Bonneville · Script principal
   --------------------------------------------------- */

/* ---------- 1. Menu mobile ---------- */
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", function () {
    if (nav.classList.contains("is-open")) {
      nav.classList.remove("is-open");
    } else {
      nav.classList.add("is-open");
    }
  });

  const navLinks = nav.querySelectorAll("a");
  for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function () {
      nav.classList.remove("is-open");
    });
  }
}

/* ---------- 2. Controlos do vídeo hero ---------- */
const heroVideo = document.getElementById("hero-video");
const soundBtn = document.getElementById("sound-btn");
const pauseBtn = document.getElementById("pause-btn");

if (heroVideo && soundBtn) {
  soundBtn.addEventListener("click", function () {
    if (heroVideo.muted) {
      heroVideo.muted = false;
      soundBtn.textContent = "Som: Ligado";
    } else {
      heroVideo.muted = true;
      soundBtn.textContent = "Som: Desligado";
    }
  });
}

if (heroVideo && pauseBtn) {
  pauseBtn.addEventListener("click", function () {
    if (heroVideo.paused) {
      heroVideo.play();
      pauseBtn.textContent = "Pausar trailer";
    } else {
      heroVideo.pause();
      pauseBtn.textContent = "Retomar trailer";
    }
  });
}

/* ---------- 3. Filtro da filmografia ---------- */
const filterBtns = document.querySelectorAll(".filter-btn");
const filmCards = document.querySelectorAll("#film-grid .card");

if (filterBtns.length > 0 && filmCards.length > 0) {
  for (let i = 0; i < filterBtns.length; i++) {
    filterBtns[i].addEventListener("click", function () {
      const categoria = this.textContent.trim();

      for (let j = 0; j < filterBtns.length; j++) {
        filterBtns[j].classList.remove("is-active");
      }
      this.classList.add("is-active");

      for (let k = 0; k < filmCards.length; k++) {
        const catFilme = filmCards[k].getAttribute("data-categoria");

        if (
          categoria === "Todos" ||
          (catFilme && catFilme.indexOf(categoria) !== -1)
        ) {
          filmCards[k].classList.remove("hidden");
        } else {
          filmCards[k].classList.add("hidden");
        }
      }
    });
  }
}

/* ---------- 4. Botão voltar ao topo ---------- */
const backTopBtn = document.getElementById("back-top");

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
/* ---------- 5. Galeria de cartazes (páginas de filme) ---------- */
const galeriaLinks = document.querySelectorAll("#galeria-cartazes a");
const lightboxEl = document.getElementById("lightbox");
const abrirGaleriaBtn = document.getElementById("abrir-galeria");

if (galeriaLinks.length > 0 && lightboxEl) {
  const lbImg = lightboxEl.querySelector("img");
  let posicaoAtual = 0;

  // Mostra o cartaz número "posicao" (volta ao início/fim se passar do limite)
  function mostrarCartaz(posicao) {
    if (posicao < 0) {
      posicao = galeriaLinks.length - 1;
    }
    if (posicao >= galeriaLinks.length) {
      posicao = 0;
    }
    posicaoAtual = posicao;
    lbImg.src = galeriaLinks[posicao].href;
    lbImg.alt = galeriaLinks[posicao].querySelector("img").alt;
    
  }

  function abrirLightbox(posicao) {
    mostrarCartaz(posicao);
    lightboxEl.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function fecharLightbox() {
    lightboxEl.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  // Clicar numa miniatura abre o cartaz correspondente
  for (let i = 0; i < galeriaLinks.length; i++) {
    galeriaLinks[i].addEventListener("click", function (e) {
      e.preventDefault();
      abrirLightbox(i);
    });
  }

  // Botão "Ver cartazes" (só existe se usares a versão com botão)
  if (abrirGaleriaBtn) {
    abrirGaleriaBtn.addEventListener("click", function () {
      abrirLightbox(0);
    });
  }

  // Botões ✕, ← e →
  lightboxEl.querySelector(".lb-close").addEventListener("click", fecharLightbox);
  lightboxEl.querySelector(".lb-anterios").addEventListener("click", function () {
    mostrarCartaz(posicaoAtual - 1);
  });
  lightboxEl.querySelector(".lb-seguinte").addEventListener("click", function () {
    mostrarCartaz(posicaoAtual + 1);
  });

  // Clicar no fundo escuro fecha
  lightboxEl.addEventListener("click", function (e) {
    if (e.target === lightboxEl) {
      fecharLightbox();
    }
  });

  // Teclado: Esc fecha, setas mudam de cartaz
  document.addEventListener("keydown", function (e) {
    if (!lightboxEl.classList.contains("is-open")) {
      return;
    }
    if (e.key === "Escape") {
      fecharLightbox();
    } else if (e.key === "ArrowLeft") {
      mostrarCartaz(posicaoAtual - 1);
    } else if (e.key === "ArrowRight") {
      mostrarCartaz(posicaoAtual + 1);
    }
  });
}