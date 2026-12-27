document.addEventListener("DOMContentLoaded", () => {
  // Current year
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile navigation
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".navigation");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("active");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Archive search
  const searchInput = document.querySelector("#archive-search");
  const archiveItems = document.querySelectorAll(".archive-item");

  if (searchInput && archiveItems.length) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim().toLowerCase();

      archiveItems.forEach(item => {
        const content = item.textContent.toLowerCase();
        item.hidden = !content.includes(query);
      });
    });
  }

  // Submission form
  const form = document.querySelector("#submission-form");

  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const formData = new FormData(form);
      const name = formData.get("name") || "";
      const email = formData.get("email") || "";
      const place = formData.get("place") || "";
      const story = formData.get("story") || "";

      const subject = encodeURIComponent("VEJRÖV — New archive submission");
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nLocation: ${place}\n\nStory:\n${story}`
      );

      window.location.href =
        `mailto:vejrovaslan@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // Photo size validation
  const photoInput = document.querySelector("#photo");

  if (photoInput) {
    photoInput.addEventListener("change", () => {
      const file = photoInput.files[0];
      if (!file) return;

      const maxSize = 10 * 1024 * 1024;

      if (file.size > maxSize) {
        alert("Maximum photo size is 10 MB.");
        photoInput.value = "";
      }
    });
  }
});
