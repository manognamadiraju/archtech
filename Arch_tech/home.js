document.addEventListener('DOMContentLoaded', function () {

  /* -----------------------------------
     PROJECT MODAL
  ----------------------------------- */

  const projectCards = document.querySelectorAll('.project-card');
  const projectModal = document.getElementById('project-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalMeta = document.getElementById('modal-meta');
  const modalDesc = document.getElementById('modal-desc');
  const projectModalCloseBtn = projectModal ? projectModal.querySelector('.close-modal') : null;

  // Open project modal
  projectCards.forEach(card => {
    card.addEventListener('click', function () {
      if (!projectModal) return;

      projectModal.classList.add('active');
      modalImg.src = card.dataset.img || "image.jpg";
      modalTitle.textContent = card.dataset.title || card.querySelector('h2').textContent;
      modalMeta.textContent = card.dataset.meta || card.querySelector('.project-meta').textContent;
      modalDesc.textContent = card.dataset.desc || card.querySelector('p').textContent;
    });
  });

  // Close project modal
  if (projectModalCloseBtn) {
    projectModalCloseBtn.addEventListener('click', () => {
      projectModal.classList.remove('active');
    });

    projectModal.addEventListener('click', e => {
      if (e.target === projectModal) projectModal.classList.remove('active');
    });
  }


  /* -----------------------------------
     CONSULTATION MODAL
  ----------------------------------- */

  const bookBtn = document.getElementById('bookConsultationBtn');
  const consultationModal = document.getElementById('consultation-modal');
  const consultationModalCloseBtn = consultationModal.querySelector('.close-modal');
  const consultationForm = document.getElementById('consultationForm');
  const consultMsg = document.getElementById('consultMsg');

  // Open consultation modal
  if (bookBtn) {
    bookBtn.addEventListener('click', e => {
      e.preventDefault();
      consultationModal.classList.add('active');

      consultMsg.style.display = 'none'; // Hide success message
      consultationForm.reset();          // Reset form
    });
  }

  // Close consultation modal
  consultationModalCloseBtn.addEventListener('click', () => {
    consultationModal.classList.remove('active');
  });

  consultationModal.addEventListener('click', e => {
    if (e.target === consultationModal) {
      consultationModal.classList.remove('active');
    }
  });

  // On submit → show success msg + auto close
  consultationForm.addEventListener('submit', e => {
    e.preventDefault();

    consultMsg.style.display = 'block';   // Show thank you message

    setTimeout(() => {
      consultationModal.classList.remove('active');
    }, 1400);
  });


  /* -----------------------------------
     PROJECT SEARCH FILTER
  ----------------------------------- */

  const searchInput = document.querySelector('.project-search');

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      const query = this.value.trim().toLowerCase();

      projectCards.forEach(card => {
        const title = card.querySelector('h2').textContent.toLowerCase();
        const meta = card.querySelector('.project-meta').textContent.toLowerCase();
        const desc = card.querySelector('p').textContent.toLowerCase();

        if (
          title.includes(query) ||
          meta.includes(query) ||
          desc.includes(query)
        ) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }

});

