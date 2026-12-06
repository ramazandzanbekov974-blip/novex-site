const menuToggle = document.getElementById('menuToggle');
const navigation = document.getElementById('navigation');

menuToggle.addEventListener('click', () => {
  navigation.classList.toggle('active');
  const isOpen = navigation.classList.contains('active');
  menuToggle.textContent = isOpen ? '✕' : '☰';
  menuToggle.classList.toggle('icon-change', isOpen);
});

document.querySelectorAll('#navigation a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('active');
    menuToggle.textContent = '☰';
    menuToggle.classList.remove('icon-change');
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.card, .project, .section-heading').forEach(element => {
  element.classList.add('reveal');
  observer.observe(element);
});

// PROJECT MODALS
const projectData = {
  "black-manager": {
    number: "PROJECT 01",
    title: "BLACK MANAGER",
    description: "Telegram-бот для управления игровым сообществом. Инструменты модерации, контроля участников и администрирования в одном месте.",
    link: "https://t.me/BlackManagerBRBot",
    features: [
      ["Модерация", "Предупреждения, муты и блокировки."],
      ["Управление", "Ранги и права доступа."],
      ["Статистика", "Статистика и активность участников."],
      ["Инструменты", "Упоминания и мини-игры."],
      ["BLACK RUSSIA", "Информация об онлайне игровых серверов."]
    ]
  },
  "ads-world": {
    number: "PROJECT 02",
    title: "ADS WORLD",
    description: "Telegram-проект для приёма рекламных заявок, их проверки администраторами и публикации одобренной рекламы.",
    link: "https://t.me/AdsWorldAssistantBot",
    features: [
      ["Заявки", "Приём рекламных предложений."],
      ["Модерация", "Одобрение и отклонение заявок."],
      ["Публикация", "Размещение одобренной рекламы в канале."],
      ["Статистика", "Учёт рекламных заявок."]
    ]
  },
  "hadidja-courses": {
    number: "PROJECT 03",
    title: "HADIDJA COURSES",
    description: "Telegram-магазин онлайн-курсов с каталогом, категориями, поиском и оформлением заказов.",
    link: "https://t.me/HadidjaCoursesBot",
    features: [
      ["Каталог", "Список доступных курсов."],
      ["Категории", "Удобная сортировка курсов."],
      ["Поиск", "Поиск нужного обучения."],
      ["Заказы", "Отправка заявок администраторам."]
    ]
  },
  "safepoint": {
    number: "PROJECT 04",
    title: "SAFEPOINT",
    description: "AI-модератор Telegram-сообществ. Помогает поддерживать порядок и защищать участников.",
    link: "",
    features: [
      ["AI-модерация", "Автоматический контроль сообщений в сообществе."],
      ["Защита", "Помощь администраторам в поддержании порядка."]
    ]
  }
};

const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

function closeProjectModal() {
  projectModal.classList.remove("active");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll(".project[data-project]").forEach(card => {
  card.addEventListener("click", event => {
    event.preventDefault();

    const project = projectData[card.dataset.project];
    if (!project) return;

    document.getElementById("modalEyebrow").textContent =
      "NOVEX / " + project.number;
    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalDescription").textContent =
      project.description;
    const modalLink = document.getElementById("modalLink");
    if (project.link) {
      modalLink.href = project.link;
      modalLink.style.display = "";
    } else {
      modalLink.removeAttribute("href");
      modalLink.style.display = "none";
    }

    const features = document.getElementById("modalFeatures");
    features.replaceChildren();

    project.features.forEach(([title, description]) => {
      const item = document.createElement("div");
      item.className = "modal-feature";

      const heading = document.createElement("strong");
      heading.textContent = title;

      const text = document.createElement("span");
      text.textContent = description;

      item.append(heading, text);
      features.appendChild(item);
    });

    projectModal.classList.add("active");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  });
});

modalClose.addEventListener("click", closeProjectModal);

projectModal.addEventListener("click", event => {
  if (event.target === projectModal) closeProjectModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeProjectModal();
});
