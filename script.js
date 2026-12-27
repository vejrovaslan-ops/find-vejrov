
const SUBMISSION_EMAIL = "YOUR_EMAIL@gmail.com";

// Mobile menu
const menu = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menu.addEventListener("click", () => {
  nav.classList.toggle("open");
});

// Location interaction
const detail = document.getElementById("locationDetail");

document.querySelectorAll("[data-location]").forEach(button => {
  button.addEventListener("click", () => {
    const number = button.dataset.location;

    if (number === "01") {
      detail.innerHTML = `
        <strong>ЗАПИСЬ 01 / НАЙДЕНО</strong>
        <p>Первая точка отмечена в архиве.</p>
      `;
    } else {
      detail.innerHTML = `
        <strong>ЗАПИСЬ ${number} / НЕИЗВЕСТНО</strong>
        <p>Подтверждённой информации пока нет. Продолжай изучать архив.</p>
      `;
    }
  });
});

// Submission email
document.getElementById("submissionForm")
.addEventListener("submit", event => {
  event.preventDefault();

  const place = document.getElementById("place").value;
  const description = document.getElementById("description").value;
  const contact = document.getElementById("contact").value;

  if (SUBMISSION_EMAIL === "YOUR_EMAIL@gmail.com") {
    document.getElementById("formNote").textContent =
      "Сначала укажи настоящий адрес архива в script.js.";
    return;
  }

  const subject = encodeURIComponent(
    `VEJRÖV — НАХОДКА ${place}`
  );

  const body = encodeURIComponent(
    `МЕСТО: ${place}/10\n\n` +
    `ОПИСАНИЕ:\n${description}\n\n` +
    `КОНТАКТ: ${contact}\n\n` +
    `ФОТОГРАФИЮ ПРИКРЕПЛЮ ВРУЧНУЮ.`
  );

  window.location.href =
    `mailto:${SUBMISSION_EMAIL}?subject=${subject}&body=${body}`;

  document.getElementById("formNote").textContent =
    "Прикрепи фотографию и отправь письмо.";
});
