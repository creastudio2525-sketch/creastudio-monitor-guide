const viewer = document.querySelector('#image-viewer');
const viewerImage = document.querySelector('#viewer-image');
const viewerCaption = document.querySelector('#viewer-caption');
const closeButton = viewer.querySelector('.viewer-close');

if (location.protocol === 'file:') {
  const download = document.querySelector('[data-local-download]');
  download.href = download.dataset.localDownload;
}

for (const link of document.querySelectorAll('[data-zoom]')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !viewer.showModal) return;
    const image = link.querySelector('img');
    event.preventDefault();
    viewerImage.src = link.href;
    viewerImage.alt = image.alt;
    viewerCaption.textContent = link.closest('figure')?.querySelector('figcaption')?.textContent || image.alt;
    viewer.showModal();
  });
}

closeButton.addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target !== viewer) return;
  const bounds = viewer.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
});
viewer.addEventListener('close', () => viewerImage.removeAttribute('src'));

if ('IntersectionObserver' in window) {
  const navLinks = [...document.querySelectorAll('.nav a')];
  const sections = navLinks.map(link => document.getElementById(link.hash.slice(1)));
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const matching = navLinks[sections.indexOf(entry.target)];
      if (!entry.isIntersecting) {
        matching.removeAttribute('aria-current');
        continue;
      }
      for (const link of navLinks) link.removeAttribute('aria-current');
      matching.setAttribute('aria-current', 'location');
    }
  }, { rootMargin: '-25% 0px -72% 0px' });
  for (const section of sections) observer.observe(section);
}
