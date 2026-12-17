const search = document.querySelector('#additive-query');
const status = document.querySelector('.additive-status');
const normalize = text => text.toLowerCase().replace(/[\s-]/g, '');
const entries = [...document.querySelectorAll('#additive-results > li')].map(element => ({
  element,
  searchText: normalize(`${element.querySelector('summary').textContent} ${element.dataset.aliases ?? ''}`),
}));

function filterAdditives() {
  const query = normalize(search.value);
  let matches = 0;
  for (const { element, searchText } of entries) {
    const visible = searchText.includes(query);
    element.hidden = !visible;
    if (visible) matches++;
  }

  status.textContent = matches === 0
    ? 'No matches in this sample. Try the full library in Ingred.'
    : `${matches} sample ${matches === 1 ? 'additive' : 'additives'}`;
}

search.closest('.additive-search').hidden = false;
search.addEventListener('input', filterAdditives);
filterAdditives();
