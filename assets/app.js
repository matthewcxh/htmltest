const toast = document.querySelector('.toast');
let toastTimer;

document.querySelectorAll('[data-toast]').forEach((control) => {
  control.addEventListener('click', () => {
    if (!toast) return;
    toast.textContent = control.dataset.toast;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1400);
  });
});
