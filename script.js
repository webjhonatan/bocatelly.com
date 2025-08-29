"use strict";

// Fade-in del logo al cargar
window.addEventListener("load", () => {
  const logo = document.querySelector(".imgprincipal");
  if (logo) {
    logo.style.opacity = "0";
    logo.style.transition = "opacity 0.6s ease";
    requestAnimationFrame(() =>
      setTimeout(() => (logo.style.opacity = "1"), 50)
    );
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const logo = document.querySelector(".imgprincipal");

  // Logo: volver al "inicio vacío"
  if (logo) {
    logo.style.cursor = "pointer";
    logo.addEventListener("mouseenter", () => {
      logo.style.transform = "scale(1.1)";
      logo.style.transition = "transform 0.3s";
    });
    logo.addEventListener("mouseleave", () => (logo.style.transform = "scale(1)"));
    logo.addEventListener("click", (e) => {
      e.preventDefault?.();
      logo.style.transform = "scale(0.9)";
      setTimeout(() => (logo.style.transform = "scale(1.1)"), 150);
      setTimeout(() => {
        logo.style.transform = "scale(1)";
        window.scrollTo({ top: 0, behavior: "smooth" });
        document.querySelectorAll(".seccion").forEach(sec => sec.style.display = "none");
        document.getElementById("inicio").style.display = "block";
      }, 300);
    });
  }

  // Hover en items del menú de acordeón
  document.querySelectorAll("nav li").forEach((li) => {
    li.addEventListener("mouseenter", () => {
      li.style.transform = "scale(1.05)";
      li.style.transition = "transform 0.3s";
    });
    li.addEventListener("mouseleave", () => (li.style.transform = "scale(1)"));
  });

  // Botón "volver arriba"
  const btnTop = Object.assign(document.createElement("button"), {
    id: "btnTop",
    textContent: "↑",
    style: `display:none;position:fixed;bottom:20px;right:20px;
            padding:10px;border:none;border-radius:50%;background:orange;
            color:white;font-size:18px;cursor:pointer;z-index:1000;`
  });
  document.body.appendChild(btnTop);

  window.addEventListener("scroll", () => {
    btnTop.style.display = window.scrollY > 200 ? "block" : "none";
  }, { passive: true });

  btnTop.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );

  // Animación en iconos del menú principal
  document.querySelectorAll(".menuiconos img").forEach((img) => {
    img.addEventListener("mouseenter", () => {
      img.style.transform = "scale(1.2)";
      img.style.transition = "transform 0.3s";
    });
    img.addEventListener("mouseleave", () => (img.style.transform = "scale(1)"));
  });

  // Acordeón de categorías (solo una abierta)
  document.querySelectorAll("nav section").forEach((sec) => {
    const title = sec.querySelector("h4");
    title?.addEventListener("click", () => {
      document.querySelectorAll("nav section").forEach((s) => s.classList.remove("active"));
      sec.classList.add("active");
    });
  });

  // Fade-in en secciones de presentación
  const revealTargets = document.querySelectorAll(".section-quienes");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    revealTargets.forEach((el) => obs.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("visible"));
  }

  // Validación básica del formulario
  const form = document.getElementById("pedidoForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const { nombre, telefono, correo, producto, cantidad } = form;
      if (![nombre, telefono, correo, producto, cantidad].every(f => f.value.trim())) {
        alert("⚠️ Por favor, completa todos los campos requeridos.");
        return;
      }
      alert("✅ Pedido enviado correctamente. ¡Gracias por tu compra!");
      form.reset();
    });
  }

  // === NUEVO: control de secciones SPA ===
  document.querySelectorAll(".menuiconos").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.dataset.section;
      document.querySelectorAll(".seccion").forEach(sec => sec.style.display = "none");

      // Mostrar la sección seleccionada
      const sec = document.getElementById(target);
      sec.style.display = "block";

      // FIX: si es el formulario, asegurar que tenga la clase de estilo
      if (target === "pedidos") {
        sec.classList.add("formulario-pedido");
      } else {
        sec.classList.remove("formulario-pedido");
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
});
