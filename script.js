
const SUBMISSION_EMAIL = "vejrovaslan@gmail.com";

// Cloudinary settings
const CLOUD_NAME = "ВСТАВЬ_CLOUD_NAME";
const UPLOAD_PRESET = "vejrov_discoveries";

// Mobile menu
const menu = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menu?.addEventListener("click", () => {
  nav.classList.toggle("open");
});

// Location archive
const detail = document.getElementById("locationDetail");

document.querySelectorAll("[data-location]").forEach(button => {
  button.addEventListener("click", () => {
    const number = button.dataset.location;

    detail.innerHTML = number === "01"
      ? "<strong>ЗАПИСЬ 01 / НАЙДЕНО</strong><p>Первая точка отмечена в архиве.</p>"
      : `<strong>ЗАПИСЬ ${number} / НЕИЗВЕСТНО</strong><p>Подтверждённой информации пока нет.</p>`;
  });
});

// Photo submission
const form = document.getElementById("submissionForm");

form?.addEventListener("submit", async event => {
  event.preventDefault();

  const photo = document.getElementById("photo").files[0];
  const place = document.getElementById("place").value;
  const description = document.getElementById("description").value;
  const contact = document.getElementById("contact").value;
  const status = document.getElementById("uploadStatus");

  if (!photo) {
    status.textContent = "ПРИКРЕПИ ФОТОГРАФИЮ.";
    return;
  }

  if (photo.size > 10 * 1024 * 1024) {
    status.textContent = "МАКСИМАЛЬНЫЙ РАЗМЕР ФОТО — 10 МБ.";
    return;
  }

  status.textContent = "ЗАГРУЖАЕМ ФОТОГРАФИЮ...";

  try {
    const data = new FormData();
    data.append("file", photo);
    data.append("upload_preset", UPLOAD_PRESET);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
      { method: "POST", body: data }
    );

    if (!response.ok) throw new Error("Upload failed");

    const result = await response.json();

    const subject = encodeURIComponent(
      `VEJRÖV — НАХОДКА ${place}`
    );

    const body = encodeURIComponent(
      `МЕСТО: ${place}/10\n\n` +
      `ОПИСАНИЕ:\n${description}\n\n` +
      `КОНТАКТ: ${contact || "Не указан"}\n\n` +
      `ФОТОГРАФИЯ:\n${result.secure_url}`
    );

    status.textContent = "ФОТО ЗАГРУЖЕНО. ОТКРЫВАЕМ ПОЧТУ...";

    window.location.href =
      `mailto:${SUBMISSION_EMAIL}?subject=${subject}&body=${body}`;

  } catch (error) {
    console.error(error);
    status.textContent = "ОШИБКА ЗАГРУЗКИ. ПОПРОБУЙ ЕЩЁ РАЗ.";
  }
});
