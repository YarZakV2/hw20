const API_KEY = '53909819-b01462d33c043846a081a3388';
const BASE_URL = 'https://pixabay.com/api/';

const form = document.getElementById('search-form');
const gallery = document.getElementById('gallery');
const loadMoreBtn = document.getElementById('load-more');

let query = '';
let page = 1;
const perPage = 12;


async function fetchImages(searchQuery, pageNumber) {
  try {
    const url = `${BASE_URL}?image_type=photo&orientation=horizontal&q=${encodeURIComponent(
      searchQuery
    )}&page=${pageNumber}&per_page=${perPage}&key=${API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('HTTP error');
    }

    const data = await response.json();
    return data.hits;
  } catch (error) {
    console.error('Fetch error:', error);
    return [];
  }
}


function renderImages(images) {
  const markup = images
    .map(
      img => `
      <li>
        <div class="photo-card">
          <img src="${img.webformatURL}" alt="${img.tags}" />

          <div class="stats">
            <p class="stats-item">
              <i class="material-icons">thumb_up</i>${img.likes}
            </p>
            <p class="stats-item">
              <i class="material-icons">visibility</i>${img.views}
            </p>
            <p class="stats-item">
              <i class="material-icons">comment</i>${img.comments}
            </p>
            <p class="stats-item">
              <i class="material-icons">cloud_download</i>${img.downloads}
            </p>
          </div>
        </div>
      </li>
    `
    )
    .join('');

  gallery.insertAdjacentHTML('beforeend', markup);
}


form.addEventListener('submit', async e => {
  e.preventDefault();

  query = e.target.elements.query.value.trim();
  if (!query) return;

  page = 1;
  gallery.innerHTML = '';
  loadMoreBtn.classList.add('hidden');

  const images = await fetchImages(query, page);

  if (images.length > 0) {
    renderImages(images);
    loadMoreBtn.classList.remove('hidden');
  }
});


loadMoreBtn.addEventListener('click', async () => {
  page += 1;

  const images = await fetchImages(query, page);
  renderImages(images);

  const lastCard = gallery.lastElementChild;
  lastCard.scrollIntoView({
    behavior: 'smooth',
    block: 'end',
  });
});
