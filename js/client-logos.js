/* Discover image files in the public GitHub logo folder and build the marquee. */
(function () {
  'use strict';

  var track = document.getElementById('client-logo-track');
  var logoSet = document.getElementById('client-logo-set');
  var logoSection = document.querySelector('.client-logos[data-github-repo]');
  if (!track || !logoSet || !logoSection) return;

  var repo = logoSection.dataset.githubRepo;
  var folder = 'client logo';
  var imageExtensions = /\.(png|jpe?g|webp|gif|svg)$/i;

  function logoCard(file) {
    var card = document.createElement('div');
    card.className = 'client-logo';
    var image = document.createElement('img');
    image.src = file.download_url;
    image.alt = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ') + ' logo';
    image.decoding = 'async';
    card.appendChild(image);
    return card;
  }

  function duplicateSet() {
    var oldDuplicate = track.querySelector('.client-logos__set--duplicate');
    if (oldDuplicate) oldDuplicate.remove();
    var duplicate = logoSet.cloneNode(true);
    duplicate.removeAttribute('id');
    duplicate.classList.add('client-logos__set--duplicate');
    duplicate.setAttribute('aria-hidden', 'true');
    duplicate.querySelectorAll('img').forEach(function (image) { image.alt = ''; });
    track.appendChild(duplicate);
  }

  duplicateSet();

  if (!repo) return;
  var repoPath = repo.split('/').map(encodeURIComponent).join('/');
  var endpoint = 'https://api.github.com/repos/' + repoPath + '/contents/' + encodeURIComponent(folder);
  fetch(endpoint, { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (response) {
      if (!response.ok) throw new Error('Could not load the logo folder');
      return response.json();
    })
    .then(function (files) {
      var images = files.filter(function (file) {
        return file.type === 'file' && imageExtensions.test(file.name) && file.download_url;
      }).sort(function (a, b) { return a.name.localeCompare(b.name); });
      if (!images.length) return;
      logoSet.replaceChildren.apply(logoSet, images.map(logoCard));
      duplicateSet();
    })
    .catch(function () {
      // Keep the checked-in image fallback usable when offline or API-limited.
    });
})();
