document.addEventListener("DOMContentLoaded", () => {
  const products = [
    {
      id: 1,
      name: "Classic Crewneck T-Shirt",
      price: 25.0,
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1980&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Slim-Fit Denim Jeans",
      price: 60.0,
      image:
        "https://focusclothing.pk/cdn/shop/files/16b_2b42e1a9-ff13-4985-8987-253b22e7a5e8.jpg?v=1752321313",
    },
    {
      id: 3,
      name: "Linen Button-Up Shirt",
      price: 45.0,
      image: "https://m.media-amazon.com/images/I/61+RoX74cKL._AC_SL1500_.jpg",
    },
    {
      id: 4,
      name: "Polo Shirt",
      price: 35.0,
      image:
        "https://www.schoffelcountry.com/cdn/shop/files/schoffel-mens-st-ives-jersey-polo-shirt-20-3111-8891-navy-model-02.jpg?v=1738676664&width=950",
    },
  ];

  let cart = [];

  const productGrid = document.querySelector(".product-grid");
  const cartSidebar = document.querySelector(".cart-sidebar");
  const cartIcon = document.querySelector(".cart-icon");
  const closeCartBtn = document.querySelector(".close-cart");
  const cartItemsContainer = document.querySelector(".cart-items");
  const cartTotal = document.querySelector(".cart-total");
  const cartCount = document.querySelector(".cart-count");

  const renderProducts = () => {
    productGrid.innerHTML = "";
    products.forEach((product) => {
      const card = document.createElement("div");
      card.classList.add("product-card");
      card.innerHTML = `
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-info">
          <h3>${product.name}</h3>
          <p>$${product.price.toFixed(2)}</p>
          <button class="add-to-cart-btn" data-id="${
            product.id
          }">Add to Cart</button>
        </div>
      `;
      productGrid.appendChild(card);
    });
  };

  const renderCart = () => {
    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
      cartTotal.textContent = "0.00";
      cartCount.textContent = "0";
      return;
    }

    cart.forEach((item) => {
      const cartItem = document.createElement("div");
      cartItem.classList.add("cart-item");
      cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>$${item.price.toFixed(2)}</p>
          <div class="quantity-controls">
            <button class="decrease" data-id="${item.id}">-</button>
            <span class="quantity">${item.quantity}</span>
            <button class="increase" data-id="${item.id}">+</button>
          </div>
          <button class="remove-item" data-id="${item.id}">Remove</button>
        </div>
      `;
      cartItemsContainer.appendChild(cartItem);
    });

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartTotal.textContent = total.toFixed(2);
    cartCount.textContent = count;
  };

  const addToCart = (productId) => {
    const product = products.find((p) => p.id === productId);
    const existing = cart.find((item) => item.id === productId);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    renderCart();
    cartSidebar.classList.add("open");
  };

  const removeFromCart = (productId) => {
    cart = cart.filter((item) => item.id !== productId);
    renderCart();
  };

  const updateQuantity = (productId, action) => {
    const item = cart.find((i) => i.id === productId);
    if (!item) return;

    if (action === "increase") item.quantity++;
    if (action === "decrease") item.quantity--;

    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      renderCart();
    }
  };

  cartIcon.addEventListener("click", () => cartSidebar.classList.add("open"));
  closeCartBtn.addEventListener("click", () =>
    cartSidebar.classList.remove("open")
  );

  document.body.addEventListener("click", (e) => {
    if (e.target.classList.contains("add-to-cart-btn")) {
      const id = parseInt(e.target.dataset.id);
      addToCart(id);
    }

    if (e.target.classList.contains("remove-item")) {
      const id = parseInt(e.target.dataset.id);
      removeFromCart(id);
    }

    if (e.target.classList.contains("increase")) {
      const id = parseInt(e.target.dataset.id);
      updateQuantity(id, "increase");
    }

    if (e.target.classList.contains("decrease")) {
      const id = parseInt(e.target.dataset.id);
      updateQuantity(id, "decrease");
    }
  });

  renderProducts();
  renderCart();
});
