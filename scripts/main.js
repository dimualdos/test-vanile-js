class CatalogApp {
  constructor() {
    this.products = PRODUCTS_DATA;
    this.filteredProducts = [...this.products];
    this.currentCategory = "all";
    this.searchQuery = "";
    this.init();
  }

  init() {
    this.renderCategories();
    this.renderProducts();
    this.bindEvents();
  }



  bindEvents() {
    const searchInput = document.getElementById("searchInput");
    const categoriesContainer = document.querySelector(".categories");

    searchInput.addEventListener("input", (e) => {
      this.searchQuery = e.target.value.toLowerCase();
      this.filterProducts();
    });

    categoriesContainer.addEventListener("click", (e) => {
      if (e.target.classList.contains("categories__item")) {
        this.setActiveCategory(e.target);
        this.currentCategory = e.target.dataset.category;
        this.filterProducts();
      }
    });
  }

  renderCategories() {
    const container = document.querySelector(".categories");
    container.innerHTML = "";

    Object.entries(CATEGORIES).forEach(([key, value]) => {
      const count =
        key === "all"
          ? this.products.length
          : this.products.filter((p) => p.category === key).length;

      const button = document.createElement("button");
      button.className = `categories__item ${
        key === "all" ? "categories__item_active" : ""
      }`;

      button.dataset.category = key;
      button.innerHTML = `${value} <span class="categories__item__count">${count}</span>`;
      container.appendChild(button);
    });
  }

  setActiveCategory(activeButton) {
    document.querySelectorAll(".categories__item").forEach((btn) => {
      btn.classList.remove("categories__item_active");
    });
    document.querySelectorAll(".categories__item__count").forEach((count) => {
      count.classList.remove("categories__item__count_active");
    });

    const countElement = activeButton.querySelector(".categories__item__count");
    if (countElement) {
      countElement.classList.add("categories__item__count_active");
    }
    activeButton.classList.add("categories__item_active");
  }

  filterProducts() {
    this.filteredProducts = this.products.filter((product) => {
      const matchesCategory =
        this.currentCategory === "all" ||
        product.category === this.currentCategory;
      const matchesSearch = product.title
        .toLowerCase()
        .includes(this.searchQuery);
      return matchesCategory && matchesSearch;
    });

    this.renderProducts();
  }

  renderProducts() {
    const container = document.getElementById("cardsContainer");

    if (this.filteredProducts.length === 0) {
      container.innerHTML = '<div class="cards__empty">No results</div>';
      return;
    }

    container.innerHTML = this.filteredProducts
      .map(
        (product) => `
            <article class="card">
                <div class="card__image-wrapper">
                    <img src="${product.image}" alt="${
          product.title
        }" class="card__image">
                    
                </div>
                <div class="card__content">
                <div class="card__category" style="background-color: ${
                  CATEGORY_COLORS[product.category]
                }">
                        ${CATEGORIES[product.category]}
                    </div>
                    <h3 class="card__title">${product.title}</h3>
                    <div class="card__price">${
                      product.price
                    } <span class="card__separator">|</span> <span class="card__by">${
          product.by
        }</span></div>
                </div>
            </article>
        `
      )
      .join("");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new CatalogApp();
});
