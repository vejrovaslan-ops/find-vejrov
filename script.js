/* VEJRÖV — STREETWEAR STOREFRONT */

document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) =>
    [...root.querySelectorAll(selector)];

  // YEAR
  $$("[data-year], #year").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // MOBILE MENU
  const menu = $(".menu-toggle");
  const nav = $(".navigation, .nav-menu");

  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("active");
      menu.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("menu-open", open);
    });
  }

  // CLOSE MENU AFTER NAVIGATION
  $$("a", nav || document).forEach(link => {
    link.addEventListener("click", () => {
      nav?.classList.remove("active");
      menu?.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    });
  });

  // PRODUCT IMAGE GALLERY
  $$(".product-gallery").forEach(gallery => {
    const main = $(".main-product-image", gallery);
    const thumbnails = $$(".product-thumbnail", gallery);

    thumbnails.forEach(thumb => {
      thumb.addEventListener("click", () => {
        if (!main) return;

        const image = $("img", thumb);
        if (image) main.src = image.src;

        thumbnails.forEach(t => t.classList.remove("selected"));
        thumb.classList.add("selected");
      });
    });
  });

  // SIZE SELECTION
  $$(".size-selector").forEach(selector => {
    $$(".size-option", selector).forEach(button => {
      button.addEventListener("click", () => {
        $$(".size-option", selector).forEach(item => {
          item.classList.remove("selected");
          item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("selected");
        button.setAttribute("aria-pressed", "true");
      });
    });
  });

  // SHOPPING CART
  let cart = JSON.parse(localStorage.getItem("vejrov-cart") || "[]");

  const saveCart = () => {
    localStorage.setItem("vejrov-cart", JSON.stringify(cart));
    updateCart();
  };

  function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    $$("[data-cart-count], .cart-count").forEach(el => {
      el.textContent = count;
    });

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    $$("[data-cart-total]").forEach(el => {
      el.textContent = `$${total.toFixed(2)}`;
    });

    const container = $("[data-cart-items]");
    if (!container) return;

    container.replaceChildren();

    cart.forEach((item, index) => {
      const row = document.createElement("div");
      row.className = "cart-item";

      const name = document.createElement("span");
      name.textContent = `${item.name} / ${item.size}`;

      const quantity = document.createElement("span");
      quantity.textContent = `× ${item.quantity}`;

      const price = document.createElement("span");
      price.textContent = `$${(item.price * item.quantity).toFixed(2)}`;

      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "REMOVE";
      remove.addEventListener("click", () => {
        cart.splice(index, 1);
        saveCart();
      });

      row.append(name, quantity, price, remove);
      container.append(row);
    });
  }

  // ADD TO CART
  $$("[data-add-to-cart], .add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
      const product = button.closest("[data-product]") ||
                      button.closest(".product-card");

      const name =
        product?.dataset.name ||
        product?.querySelector(".product-name, h2, h3")?.textContent?.trim();

      const price = Number(
        product?.dataset.price ||
        product?.querySelector("[data-price]")?.dataset.price
      );

      const size = $(".size-option.selected", product)?.textContent.trim();

      if (!name || !Number.isFinite(price) || price <= 0) {
        alert("Product information is incomplete.");
        return;
      }

      if (!size) {
        alert("SELECT YOUR SIZE.");
        return;
      }

      const existing = cart.find(
        item => item.name === name && item.size === size
      );

      if (existing) {
        existing.quantity++;
      } else {
        cart.push({ name, price, size, quantity: 1 });
      }

      saveCart();

      button.textContent = "ADDED";
      setTimeout(() => {
        button.textContent = "ADD TO CART";
      }, 1200);
    });
  });

  // CART INITIALIZATION
  updateCart();

  // DROP COUNTDOWN
  const countdown = $("[data-countdown]");
  if (countdown) {
    const target = new Date(countdown.dataset.countdown).getTime();

    const tick = () => {
      const remaining = target - Date.now();

      if (!Number.isFinite(target) || remaining <= 0) {
        countdown.textContent = "AVAILABLE NOW";
        return;
      }

      const days = Math.floor(remaining / 86400000);
      const hours = Math.floor((remaining / 3600000) % 24);
      const minutes = Math.floor((remaining / 60000) % 60);
      const seconds = Math.floor((remaining / 1000) % 60);

      countdown.textContent =
        `${days}D ${hours}H ${minutes}M ${seconds}S`;
    };

    tick();
    setInterval(tick, 1000);
  }

  // REVEAL ANIMATIONS
  const revealItems = $$(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // NEWSLETTER
  const newsletter = $("#newsletter-form");

  newsletter?.addEventListener("submit", event => {
    event.preventDefault();

    const email = $("#newsletter-email", newsletter)?.value.trim();

    if (!email) return;

    const subject = encodeURIComponent("VEJRÖV — Newsletter subscription");
    const body = encodeURIComponent(`Subscribe this email: ${email}`);

    window.location.href =
      `mailto:vejrovaslan@gmail.com?subject=${subject}&body=${body}`;
  });

  // HEADER SCROLL EFFECT
  const header = $("header");

  window.addEventListener("scroll", () => {
    header?.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });
});
