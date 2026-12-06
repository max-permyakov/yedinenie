const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');

menuButton.hidden = false;
menuButton.addEventListener('click', () => {
  const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isExpanded));
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) menuButton.setAttribute('aria-expanded', 'false');
});

document.querySelector('.header-inner').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.focus();
  }
});

const mediaDialog = document.querySelector('#media-dialog');

if (typeof mediaDialog.showModal === 'function') {
  const title = mediaDialog.querySelector('#media-title');
  const content = mediaDialog.querySelector('.dialog-content');
  const footer = mediaDialog.querySelector('.dialog-footer');
  let trigger;

  for (const link of document.querySelectorAll('[data-gallery], [data-video]')) {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;

      if (link.hasAttribute('data-video')) {
        title.textContent = 'Видео из студии';
        const player = document.createElement('iframe');
        player.src = link.href;
        player.title = 'Аэройога в студии «Единение» — видео с Яндекс Карт';
        player.allow = 'autoplay; fullscreen; picture-in-picture';
        player.allowFullscreen = true;
        content.replaceChildren(player);

        const externalLink = document.createElement('a');
        externalLink.className = 'text-link';
        externalLink.href = link.href;
        externalLink.target = '_blank';
        externalLink.rel = 'noreferrer';
        externalLink.textContent = 'Открыть в плеере Яндекса';
        footer.replaceChildren(externalLink);
      } else {
        title.textContent = 'Студия «Единение»';
        const photo = document.createElement('img');
        photo.src = link.href;
        photo.alt = link.querySelector('img').alt;
        content.replaceChildren(photo);
      }

      mediaDialog.showModal();
    });
  }

  mediaDialog.querySelector('.dialog-close').addEventListener('click', () => mediaDialog.close());
  mediaDialog.addEventListener('click', (event) => {
    if (event.target !== mediaDialog) return;
    const bounds = mediaDialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) mediaDialog.close();
  });
  mediaDialog.addEventListener('close', () => {
    content.replaceChildren();
    footer.replaceChildren();
    trigger?.focus();
  });
}
