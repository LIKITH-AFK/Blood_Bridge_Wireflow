// Highlight the active sidebar link based on current page filename
document.addEventListener('DOMContentLoaded', function () {
  const currentPage = window.location.pathname.split('/').pop() || 'overview.html';
  document.querySelectorAll('.sidebar-item').forEach(function (item) {
    const href = item.getAttribute('href');
    if (href && href === currentPage) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
    // Update dot color
    const dot = item.querySelector('.dot');
    if (dot) {
      dot.style.background = item.classList.contains('active') ? 'var(--accent)' : '';
    }
  });
});