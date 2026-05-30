(function () {
  const data = window.FORGED_SITE_DATA || { heroSlides: [], products: [] };

  const heroImage = document.querySelector("#hero-image");
  const heroCaption = document.querySelector("#hero-caption");
  const heroDescription = document.querySelector("#hero-description");
  const tabsContainer = document.querySelector("#category-tabs");
  const productsGrid = document.querySelector("#products-grid");
  const year = document.querySelector("#year");

  const categories = ["Все", ...new Set(data.products.map((product) => product.category))];
  let activeCategory = "Все";
  let activeSlide = 0;

  function formatProductCount(count) {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;

    if (lastDigit === 1 && lastTwoDigits !== 11) {
      return `${count} товар`;
    }

    if ([2, 3, 4].includes(lastDigit) && ![12, 13, 14].includes(lastTwoDigits)) {
      return `${count} товара`;
    }

    return `${count} товаров`;
  }

  function applyHeroSlide(slide) {
    heroImage.src = slide.image;
    heroImage.alt = slide.alt;
    heroCaption.textContent = slide.title;
    heroDescription.textContent = slide.description;
  }

  function setHeroSlide(index, withTransition = true) {
    if (!data.heroSlides.length) {
      return;
    }

    const slide = data.heroSlides[index];
    if (!withTransition) {
      applyHeroSlide(slide);
      return;
    }

    heroImage.classList.add("is-changing");

    window.setTimeout(() => {
      applyHeroSlide(slide);
      heroImage.classList.remove("is-changing");
    }, 350);
  }

  function startHeroSlider() {
    setHeroSlide(activeSlide, false);

    if (data.heroSlides.length < 2) {
      return;
    }

    window.setInterval(() => {
      activeSlide = (activeSlide + 1) % data.heroSlides.length;
      setHeroSlide(activeSlide);
    }, 5000);
  }

  function createTab(category) {
    const button = document.createElement("button");
    const count =
      category === "Все"
        ? data.products.length
        : data.products.filter((product) => product.category === category).length;

    button.type = "button";
    button.className = "category-tab";
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(category === activeCategory));
    button.textContent = `${category} · ${formatProductCount(count)}`;

    button.addEventListener("click", () => {
      activeCategory = category;
      renderTabs();
      renderProducts();
    });

    return button;
  }

  function renderTabs() {
    tabsContainer.replaceChildren(...categories.map(createTab));
  }

  function createCharacteristicRow(characteristic) {
    const item = document.createElement("li");
    const name = document.createElement("span");
    const value = document.createElement("strong");

    name.textContent = characteristic.name;
    value.textContent = characteristic.value;

    item.append(name, value);
    return item;
  }

  function createProductCard(product) {
    const card = document.createElement("article");
    const imageWrap = document.createElement("div");
    const image = document.createElement("img");
    const content = document.createElement("div");
    const category = document.createElement("span");
    const title = document.createElement("h3");
    const description = document.createElement("p");
    const characteristics = document.createElement("ul");
    const footer = document.createElement("div");
    const price = document.createElement("strong");
    const action = document.createElement("a");

    card.className = "product-card";
    imageWrap.className = "product-card__image";
    content.className = "product-card__content";
    category.className = "product-card__category";
    characteristics.className = "product-card__characteristics";
    footer.className = "product-card__footer";
    price.className = "product-card__price";
    action.className = "product-card__action";

    image.src = product.image;
    image.alt = product.alt;
    image.loading = "lazy";

    category.textContent = product.category;
    title.textContent = product.name;
    description.textContent = product.shortDescription;
    price.textContent = product.price;
    action.href = "#contacts";
    action.textContent = "Заказать расчет";
    action.setAttribute("aria-label", `Заказать расчет: ${product.name}`);

    characteristics.replaceChildren(
      ...product.characteristics.map(createCharacteristicRow)
    );
    footer.append(price, action);
    imageWrap.append(image);
    content.append(category, title, description, characteristics, footer);
    card.append(imageWrap, content);

    return card;
  }

  function renderProducts() {
    const visibleProducts =
      activeCategory === "Все"
        ? data.products
        : data.products.filter((product) => product.category === activeCategory);

    productsGrid.replaceChildren(...visibleProducts.map(createProductCard));
  }

  year.textContent = new Date().getFullYear();
  startHeroSlider();
  renderTabs();
  renderProducts();
})();
