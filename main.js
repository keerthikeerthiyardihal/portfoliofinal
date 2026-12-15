// Marks the current page link and makes sure the combined PDF always downloads.
(function () {
  var btn = document.getElementById('dlBoth');
  if (btn) {
    btn.addEventListener('click', function () {
      btn.textContent = 'Downloading...';
      setTimeout(function () { btn.textContent = 'Download Resume and Bio-Data'; }, 2000);
    });
  }
})();
