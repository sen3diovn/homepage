const filterButtons = [...document.querySelectorAll('[data-filter]')];
const productCards = [...document.querySelectorAll('.shop-product')];
const searchInput = document.querySelector('[data-product-search]');

if (filterButtons.length && productCards.length && searchInput) {
  let selectedCategory = 'all';

  function filterProducts() {
    const searchTerm = searchInput.value.trim().toLocaleLowerCase();

    productCards.forEach((card) => {
      const matchesCategory = selectedCategory === 'all' || card.dataset.category === selectedCategory;
      const matchesName = card.querySelector('h3').textContent.toLocaleLowerCase().includes(searchTerm);
      card.hidden = !matchesCategory || !matchesName;
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      selectedCategory = button.dataset.filter;
      filterButtons.forEach((option) => {
        option.setAttribute('aria-pressed', String(option === button));
      });
      filterProducts();
    });
  });

  searchInput.addEventListener('input', filterProducts);
  document.querySelectorAll('[data-language-choice]').forEach((button) => {
    button.addEventListener('click', filterProducts);
  });
}
