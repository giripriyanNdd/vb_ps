// Fetch HTML filenames directly from the public GitHub repository.
const repository = 'giripriyanNdd/vb_ps';
const branch = 'main';
const directory = 'pages';

async function loadPages() {
  const list = document.getElementById('page-list');
  const status = document.getElementById('status');
  status.textContent = 'Loading pages…';

  try {
    const endpoint = `https://api.github.com/repos/${repository}/contents/${directory}?ref=${encodeURIComponent(branch)}`;
    const response = await fetch(endpoint, {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!response.ok) {
      throw new Error(`GitHub returned HTTP ${response.status}`);
    }
    const entries = await response.json();
    if (!Array.isArray(entries)) throw new Error('Expected a folder listing.');

    const pages = entries.filter(entry => entry.type === 'file' && /\.html?$/i.test(entry.name))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    const items = document.createDocumentFragment();
    for (const page of pages) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = `./${directory}/${encodeURIComponent(page.name)}`;
      link.textContent = page.name;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      item.appendChild(link);
      items.appendChild(item);
    }
    list.replaceChildren(items);
    status.textContent = pages.length ? '' : 'No HTML files found in the pages folder.';
  } catch (error) {
    status.textContent = 'Unable to load pages from GitHub. Ensure the repository is public and the pages folder is pushed to main. GitHub API limits or a network error may also prevent loading.';
    console.error(error);
  }
}

loadPages();
