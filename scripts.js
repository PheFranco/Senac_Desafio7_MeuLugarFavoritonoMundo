// scripts.js - lightbox e envio de formulário (Formspree placeholder)

document.addEventListener('DOMContentLoaded', function () {
  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.querySelector('.lightbox-img');
  const lightboxCaption = document.querySelector('.lightbox-caption');
  const closeBtn = document.querySelector('.lightbox-close');

  let lastFocused = null;
  function openLightbox(src, alt, trigger) {
    lastFocused = trigger || document.activeElement;
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightboxCaption.textContent = alt || '';
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
    lightboxCaption.textContent = '';
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    lastFocused = null;
  }

  document.querySelectorAll('.gallery img').forEach(img => {
    img.addEventListener('click', (e) => {
      const full = img.dataset.full || img.src;
      openLightbox(full, img.alt, img);
    });
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const full = img.dataset.full || img.src;
        openLightbox(full, img.alt);
      }
    });
    img.setAttribute('tabindex','0');
  });

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === closeBtn) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.getAttribute('aria-hidden') === 'false') closeLightbox();
  });

  // Formulário de contato
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = document.getElementById('formStatus');
      status.textContent = 'Enviando...';

      const data = new FormData(form);

      try {
        // Substitua a URL abaixo pela sua URL do Formspree ou endpoint real
        const FORM_ENDPOINT = 'https://formspree.io/f/your-form-id';

        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          body: data,
          headers: {
            'Accept': 'application/json'
          }
        });

        if (res.ok) {
          status.textContent = 'Mensagem enviada com sucesso. Obrigado!';
          form.reset();
        } else {
          const json = await res.json();
          status.textContent = json.error || 'Erro ao enviar. Tente novamente.';
        }
      } catch (err) {
        status.textContent = 'Erro de rede. Verifique sua conexão.';
      }

    });
  }

  // (Carrossel removido - layout atual não utiliza)

});