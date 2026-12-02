document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const copyBtn = document.getElementById("copy-github");
  const feedbackMsg = document.getElementById("copy-feedback");

  // Abre e fecha o menu em telas pequenas
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });

    // Fecha o menu ao clicar em um link
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
      });
    });
  }

  // Copia o endereço do GitHub para a área de transferência
  if (copyBtn && feedbackMsg) {
    copyBtn.addEventListener("click", async () => {
      const githubUrl = "https://github.com";
      try {
        await navigator.clipboard.writeText(githubUrl);
        feedbackMsg.textContent = "Link copiado para a área de transferência!";
      } catch (err) {
        feedbackMsg.textContent = "Não foi possível copiar automaticamente: " + githubUrl;
      }

      setTimeout(() => {
        feedbackMsg.textContent = "";
      }, 3500);
    });
  }
});
