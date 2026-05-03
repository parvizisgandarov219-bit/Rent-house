function submitContact(e) {
  e.preventDefault();

  const btn = document.getElementById('contact-submit');
  const success = document.getElementById('contact-success');

  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

  setTimeout(() => {
    btn.style.display = 'none';
    success.classList.remove('hidden');
    e.target.reset();

    setTimeout(() => {
      btn.style.display = '';
      btn.disabled = false;
      btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
      success.classList.add('hidden');
    }, 5000);
  }, 1200);
}
