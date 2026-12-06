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
    page: "projects/black-manager.html",
    title: "BLACK MANAGER",
    description: "Telegram-бот для управления игровыми сообществами: модерация, ранги и права администраторов, статистика активности, мини-игры и информация о серверах BLACK RUSSIA.",
    links: [{ label: "Открыть бота", url: "https://t.me/BlackManagerBRBot" }],
    features: [
      ["Модерация", "Предупреждения, муты и блокировки."],
      ["Управление", "Ранги и права администраторов."],
      ["Статистика", "Статистика сообщений и активности."],
      ["Инструменты", "Списки пользователей, упоминания участников и мини-игры."],
      ["BLACK RUSSIA", "Информация о серверах."]
    ]
  },
  "ads-world": {
    number: "PROJECT 02",
    page: "projects/ads-world.html",
    title: "ADS WORLD",
    description: "Рекламная платформа внутри Telegram: приём заявок, проверка администраторами и публикация одобренной рекламы в канале.",
    links: [
      { label: "Открыть бота", url: "https://t.me/AdsWorldAssistantBot" },
      { label: "Канал проекта", url: "https://t.me/adsworld_news" }
    ],
    features: [
      ["Заявки", "Приём рекламных заявок в Telegram."],
      ["Проверка", "Одобрение и отклонение заявок администраторами."],
      ["Публикация", "Ручная и автоматическая публикация в канале."],
      ["Статистика", "Административная статистика по заявкам."],
      ["Доступ", "Контроль прав и список разрешённых отправителей."]
    ]
  },
  "hadidja-courses": {
    number: "PROJECT 03",
    page: "projects/hadidja-courses.html",
    title: "HADIDJA COURSES",
    description: "Telegram-магазин онлайн-курсов с каталогом, категориями, поиском и оформлением заявок.",
    links: [{ label: "Открыть бота", url: "https://t.me/HadidjaCoursesBot" }],
    features: [
      ["Каталог", "Курсы по категориям с карточками и описаниями."],
      ["Поиск", "Быстрый поиск нужного курса."],
      ["Заявки", "Оформление заявок. Оплату подтверждает администратор."],
      ["Управление", "Добавление и редактирование курсов из админки."]
    ]
  },
  "safepoint": {
    number: "PROJECT 04",
    title: "SAFEPOINT",
    description: "Анализирует контекст сообщений, выявляет признаки угроз, травли, доксинга и шантажа. Учитывает контекст, чтобы отличать шутки от серьёзных угроз, и уведомляет администраторов. Инциденты сохраняются, доступна статистика.",
    links: [{ label: "Запросить доступ", url: "https://t.me/F_FBR_F" }],
    note: "Доступ по запросу",
    features: [
      ["Анализ контекста", "Учитывает контекст, а не отдельные грубые слова."],
      ["Выявление рисков", "Признаки угроз, травли, доксинга и шантажа."],
      ["Уведомления", "Администраторы получают сообщения об инцидентах."],
      ["Инциденты", "Сохранение случаев и статистика."]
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
    modalLink.style.display = "none";
    let actions = document.getElementById("modalActions");
    if (!actions) {
      actions = document.createElement("div");
      actions.id = "modalActions";
      actions.className = "modal-actions";
      modalLink.parentNode.insertBefore(actions, modalLink);
    }
    actions.replaceChildren();
    (project.links || []).forEach((item, index) => {
      const link = document.createElement("a");
      link.className = "button " + (index === 0 ? "primary" : "secondary");
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = item.label + " ↗";
      actions.appendChild(link);
    });
    if (project.note) {
      const note = document.createElement("span");
      note.className = "project-access";
      note.textContent = project.note;
      actions.appendChild(note);
    }
    if (project.page) {
      const details = document.createElement("a");
      details.className = "button secondary";
      details.href = project.page;
      details.textContent = "Подробнее о проекте ↗";
      actions.appendChild(details);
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
