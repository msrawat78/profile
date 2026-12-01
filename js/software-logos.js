/* Load software logo images from the public repository folder. */
(function () {
  'use strict';

  var section = document.querySelector('.software-tools[data-github-repo]');
  var grid = document.getElementById('software-logo-grid');
  if (!section || !grid) return;

  var repo = section.dataset.githubRepo;
  var folder = section.dataset.githubFolder || 'software logos';
  var imageExtensions = /\.(png|jpe?g|webp|gif|svg)$/i;
  var preferredOrder = ['claude.svg', 'chatgpt.svg', 'vs-code-studio.svg', 'python.svg', 'powerbi.svg', 'excel.svg', 'google-sheets.svg', 'tableau.svg', 'aws.svg'];
  var knownLabels = {
    'claude.svg': 'Claude',
    'chatgpt.svg': 'ChatGPT',
    'vs-code-studio.svg': 'Visual Studio Code',
    'vscode.svg': 'Visual Studio Code',
    'python.svg': 'Python',
    'powerbi.svg': 'Power BI',
    'excel.svg': 'Excel',
    'google-sheets.svg': 'Google Sheets',
    'tableau.svg': 'Tableau',
    'aws.svg': 'AWS'
  };

  function labelFor(fileName) {
    var key = fileName.toLowerCase();
    if (knownLabels[key]) return knownLabels[key];
    return fileName.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').replace(/\b\w/g, function (letter) { return letter.toUpperCase(); });
  }

  function makeLogo(file) {
    var card = document.createElement('div');
    card.className = 'software-logo';
    var image = document.createElement('img');
    image.src = file.download_url;
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    var label = document.createElement('span');
    label.textContent = labelFor(file.name);
    card.append(image, label);
    return card;
  }

  if (!repo) return;
  var repoPath = repo.split('/').map(encodeURIComponent).join('/');
  var endpoint = 'https://api.github.com/repos/' + repoPath + '/contents/' + encodeURIComponent(folder);
  fetch(endpoint, { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (response) {
      if (!response.ok) throw new Error('Could not load the software logo folder');
      return response.json();
    })
    .then(function (files) {
      var images = files.filter(function (file) {
        return file.type === 'file' && imageExtensions.test(file.name) && file.download_url;
      }).sort(function (a, b) {
        var aIndex = preferredOrder.indexOf(a.name.toLowerCase());
        var bIndex = preferredOrder.indexOf(b.name.toLowerCase());
        if (aIndex < 0) aIndex = preferredOrder.length;
        if (bIndex < 0) bIndex = preferredOrder.length;
        return aIndex - bIndex || a.name.localeCompare(b.name);
      });
      if (images.length) grid.replaceChildren.apply(grid, images.map(makeLogo));
    })
    .catch(function () {
      // Keep the checked-in logo tiles visible when offline or API-limited.
    });
})();
