document.addEventListener('DOMContentLoaded', function () {
    var openBtn = document.getElementById('bookConsultationBtn');
    var modal = document.getElementById('consultation-modal');
    if (!openBtn || !modal) return; // safety check
    var closeBtn = modal.querySelector('.close-modal');
    var form = document.getElementById('projectConsultForm');
    var message = document.getElementById('formMsg');
  
    openBtn.addEventListener('click', function () {
      modal.style.display = 'flex';
      if (message) message.style.display = 'none';
      if (form) form.reset();
    });
  
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        modal.style.display = 'none';
      });
    }
  
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        modal.style.display = 'none';
      }
    });
  
    if (form && message) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        message.style.display = 'block';
        form.reset();
        setTimeout(function () {
          modal.style.display = 'none';
        }, 1600);
      });
    }
  });
  const openBtn = document.getElementById('bookConsultationBtn');
const modal = document.getElementById('consultation-modal');
const closeBtn = modal.querySelector('.close-modal');

openBtn.addEventListener('click', function() {
  modal.style.display = 'flex';
});

closeBtn.addEventListener('click', function() {
  modal.style.display = 'none';
});

// Optional: hide modal if user clicks background
modal.addEventListener('click', function(e) {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});
