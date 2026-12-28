document.addEventListener('DOMContentLoaded', () => {
  // Light / Dark Mode Theme Toggle
  const themeToggle = document.getElementById('themeToggle');
  const themeColorMeta = document.getElementById('themeColorMeta');

  const applyTheme = (theme) => {
    const isLight = theme === 'light';
    document.documentElement.setAttribute('data-theme', isLight ? 'light' : 'dark');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', isLight ? '#f8fafc' : '#040611');
    }
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', isLight ? 'Alternar para modo escuro' : 'Alternar para modo claro');
      themeToggle.setAttribute('aria-pressed', String(isLight));
      themeToggle.title = isLight ? 'Mudar para modo escuro' : 'Mudar para modo claro';
    }
  };

  const initialTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try {
        localStorage.setItem('wdtech-theme', next);
      } catch (e) {}
    });
  }

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Lightbox for gallery photos
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.photo-card[data-lightbox]').forEach((card) => {
    const openCardLightbox = () => {
      const src = card.getAttribute('data-lightbox');
      const caption = card.getAttribute('data-caption') || '';
      const imgEl = card.querySelector('img');
      if (!lightbox || !lightboxImg || !src) return;

      lightboxImg.src = src;
      lightboxImg.alt = imgEl ? imgEl.alt : caption;
      if (lightboxCaption) lightboxCaption.textContent = caption;

      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    card.addEventListener('click', openCardLightbox);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openCardLightbox();
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });

  // Schedule Visit Form
  const visitForm = document.getElementById('visitForm');
  const visitDataInput = document.getElementById('visitData');
  const visitTelefoneInput = document.getElementById('visitTelefone');
  const visitRamoSelect = document.getElementById('visitRamo');
  const outroRamoGroup = document.getElementById('outroRamoGroup');
  const outroRamoInput = document.getElementById('visitOutroRamo');
  const visitFeedback = document.getElementById('visitFeedback');
  const visitSummary = document.getElementById('visitSummary');
  const visitSummaryList = document.getElementById('visitSummaryList');
  const visitWhatsappLink = document.getElementById('visitWhatsappLink');
  const visitEditBtn = document.getElementById('visitEditBtn');

  // Set minimum selectable date to today (local timezone)
  if (visitDataInput) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    visitDataInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // Format Brazilian phone mask while typing
  if (visitTelefoneInput) {
    visitTelefoneInput.addEventListener('input', (event) => {
      const digits = event.target.value.replace(/\D/g, '').slice(0, 11);
      let formatted = digits;
      if (digits.length > 6) {
        formatted = digits.length === 11
          ? `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
          : `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
      } else if (digits.length > 2) {
        formatted = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
      }
      event.target.value = formatted;
    });
  }

  // Toggle "Outro ramo" field
  if (visitRamoSelect && outroRamoGroup && outroRamoInput) {
    visitRamoSelect.addEventListener('change', () => {
      const isOther = visitRamoSelect.value === 'Outro';
      outroRamoGroup.classList.toggle('is-hidden', !isOther);
      outroRamoInput.required = isOther;
      if (!isOther) {
        outroRamoInput.value = '';
        outroRamoInput.classList.remove('is-invalid');
      }
    });
  }

  const formatDateBR = (isoDate) => {
    if (!isoDate || !isoDate.includes('-')) return isoDate;
    const [year, month, day] = isoDate.split('-');
    return `${day}/${month}/${year}`;
  };

  if (visitForm) {
    // Clear invalid state as user edits or selects fields
    visitForm.querySelectorAll('.form-control').forEach((field) => {
      const clearInvalid = () => {
        field.classList.remove('is-invalid');
        if (visitFeedback) visitFeedback.textContent = '';
      };
      field.addEventListener('input', clearInvalid);
      field.addEventListener('change', clearInvalid);
    });

    visitForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const modalidade = visitForm.querySelector('input[name="modalidade"]:checked')?.value || 'Visita Presencial';
      const nomeEl = document.getElementById('visitNome');
      const empresaEl = document.getElementById('visitEmpresa');
      const telefoneEl = document.getElementById('visitTelefone');
      const cidadeEl = document.getElementById('visitCidade');
      const ramoEl = document.getElementById('visitRamo');
      const dataEl = document.getElementById('visitData');
      const horaEl = document.getElementById('visitHora');
      const obsEl = document.getElementById('visitObs');

      const requiredFields = [nomeEl, empresaEl, telefoneEl, cidadeEl, ramoEl, dataEl, horaEl];
      if (ramoEl && ramoEl.value === 'Outro' && outroRamoInput) {
        requiredFields.push(outroRamoInput);
      }

      let firstInvalid = null;
      requiredFields.forEach((el) => {
        if (!el) return;
        const empty = !el.value || !el.value.trim();
        el.classList.toggle('is-invalid', empty);
        if (empty && !firstInvalid) firstInvalid = el;
      });

      if (firstInvalid) {
        if (visitFeedback) {
          visitFeedback.textContent = 'Por favor, preencha todos os campos obrigatórios destacados acima.';
        }
        firstInvalid.focus();
        return;
      }

      if (telefoneEl && telefoneEl.value.replace(/\D/g, '').length < 10) {
        telefoneEl.classList.add('is-invalid');
        if (visitFeedback) {
          visitFeedback.textContent = 'Por favor, informe um WhatsApp ou telefone válido com DDD.';
        }
        telefoneEl.focus();
        return;
      }

      if (dataEl && visitDataInput && visitDataInput.min && dataEl.value < visitDataInput.min) {
        dataEl.classList.add('is-invalid');
        if (visitFeedback) {
          visitFeedback.textContent = 'Por favor, escolha uma data a partir de hoje.';
        }
        dataEl.focus();
        return;
      }

      if (visitFeedback) visitFeedback.textContent = '';

      const nome = nomeEl.value.trim();
      const empresa = empresaEl.value.trim();
      const telefone = telefoneEl.value.trim();
      const cidade = cidadeEl.value.trim();
      const ramo = ramoEl.value === 'Outro' ? outroRamoInput.value.trim() : ramoEl.value;
      const dataBR = formatDateBR(dataEl.value);
      const hora = horaEl.value;
      const observacoes = obsEl ? obsEl.value.trim() : '';

      const messageLines = [
        'Olá, WDTECH! Gostaria de agendar uma visita:',
        '',
        `• *Atendimento:* ${modalidade}`,
        `• *Nome:* ${nome}`,
        `• *Empresa:* ${empresa}`,
        `• *WhatsApp/Tel:* ${telefone}`,
        `• *Cidade:* ${cidade}`,
        `• *Ramo:* ${ramo}`,
        `• *Data preferida:* ${dataBR}`,
        `• *Horário:* ${hora}`,
      ];

      if (observacoes) {
        messageLines.push(`• *Observações:* ${observacoes}`);
      }

      const whatsappUrl = `https://wa.me/5534999732722?text=${encodeURIComponent(messageLines.join('\n'))}`;

      // Populate confirmation summary card safely via DOM nodes
      if (visitSummaryList) {
        visitSummaryList.innerHTML = '';
        const summaryItems = [
          { label: 'Atendimento', value: modalidade },
          { label: 'Data e Horário', value: `${dataBR} às ${hora}` },
          { label: 'Nome', value: nome },
          { label: 'Empresa', value: empresa },
          { label: 'Cidade', value: cidade },
          { label: 'Ramo', value: ramo },
          { label: 'Telefone', value: telefone },
        ];
        if (observacoes) {
          summaryItems.push({ label: 'Observações', value: observacoes, full: true });
        }

        summaryItems.forEach((item) => {
          const wrapper = document.createElement('div');
          wrapper.className = item.full ? 'visit-summary__item visit-summary__item--full' : 'visit-summary__item';
          const dt = document.createElement('dt');
          dt.textContent = item.label;
          const dd = document.createElement('dd');
          dd.textContent = item.value;
          wrapper.appendChild(dt);
          wrapper.appendChild(dd);
          visitSummaryList.appendChild(wrapper);
        });
      }

      if (visitWhatsappLink) {
        visitWhatsappLink.href = whatsappUrl;
      }

      visitForm.classList.add('is-hidden');
      if (visitSummary) {
        visitSummary.classList.remove('is-hidden');
        visitSummary.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      // Open WhatsApp directly inside the user click gesture (iOS Safari, Android, Tablet & Desktop)
      const isMobileOrTablet = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
        || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

      if (isMobileOrTablet) {
        window.location.href = whatsappUrl;
      } else {
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      }
    });
  }

  if (visitEditBtn && visitForm && visitSummary) {
    visitEditBtn.addEventListener('click', () => {
      visitSummary.classList.add('is-hidden');
      visitForm.classList.remove('is-hidden');
    });
  }

  // Hide floating WhatsApp icon when sections that already have a dedicated WhatsApp CTA are in view
  const waFloat = document.getElementById('waFloat');
  const waCtaSections = [document.getElementById('agendar'), document.getElementById('contato')].filter(Boolean);

  if (waFloat && waCtaSections.length > 0 && 'IntersectionObserver' in window) {
    const visibleSections = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.add(entry.target.id);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });
        waFloat.classList.toggle('wa-float--hidden', visibleSections.size > 0);
      },
      { threshold: 0.15 }
    );

    waCtaSections.forEach((section) => observer.observe(section));
  }
});
