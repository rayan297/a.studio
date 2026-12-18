// ================================
// LANGUAGE SYSTEM
// ================================

const translations = {

    en: {
        navWorks: "Works",
        navServices: "Services",
        navPricing: "Pricing",
        navAbout: "About",
        navContact: "Contact",

        eyebrow: "INDEPENDENT 3D DESIGNER",
        heroTitle: "Creating ideas<br>in three dimensions.",
        heroDescription: "3D modeling, visualization and creative experiments.",
        heroButton: "Explore works ↗",

        worksTitle: "Selected works",

        servicesTitle: "Services",

        serviceModelTitle: "3D Modeling",
        serviceModelDescription: "Objects, products and individual models.",

        serviceVisualTitle: "Visualization",
        serviceVisualDescription: "Architectural and environmental scenes.",

        serviceAnimationTitle: "3D Animation",
        serviceAnimationDescription: "Motion, keyframe animation and experiments.",

        pricingTitle: "Simple pricing",

        basicTitle: "Basic",
        basicDescription: "Simple objects and models.",

        standardTitle: "Standard",
        standardDescription: "Detailed models and visualization.",

        advancedTitle: "Advanced",
        advancedDescription: "Complex scenes and custom projects.",

        aboutTitle: "About me",
        aboutDescription: "Independent 3D designer exploring modeling, visualization and animation.<br>I create unique 3D objects and scenes, experimenting with new techniques and visual solutions.",

        contactTitle: "Let's work together.",
        contactButton: "Get in touch ↗",

        footerText: "© 2026 a.studio. Personal 3D portfolio.<br>Whatsapp: +7 (707)345 32 43<br>Telegram: @Rayankzstudio<br>Email:zhylrayan@gmail.com"
    },

    ru: {
        navWorks: "Работы",
        navServices: "Услуги",
        navPricing: "Цены",
        navAbout: "Обо мне",
        navContact: "Контакты",

        eyebrow: "НЕЗАВИСИМЫЙ 3D-ДИЗАЙНЕР",
        heroTitle: "Создаю идеи<br>в трёх измерениях.",
        heroDescription: "3D-моделирование, визуализация и творческие эксперименты.",
        heroButton: "Смотреть работы ↗",

        worksTitle: "Избранные работы",

        servicesTitle: "Услуги",

        serviceModelTitle: "3D-моделирование",
        serviceModelDescription: "Объекты, изделия и отдельные модели.",

        serviceVisualTitle: "Визуализация",
        serviceVisualDescription: "Архитектурные сцены и окружающая среда.",

        serviceAnimationTitle: "3D-анимация",
        serviceAnimationDescription: "Движение, покадровая анимация и эксперименты.",

        pricingTitle: "Стоимость услуг",

        basicTitle: "Базовый",
        basicDescription: "Простые объекты и модели.",

        standardTitle: "Стандартный",
        standardDescription: "Детализированные модели и визуализация.",

        advancedTitle: "Продвинутый",
        advancedDescription: "Сложные сцены и индивидуальные проекты.",

        aboutTitle: "Обо мне",
        aboutDescription: "Независимый 3D-дизайнер, изучающий моделирование, визуализацию и анимацию.<br>Я создаю уникальные 3D-объекты и сцены, исследую новые техники и визуальные решения.",

        contactTitle: "Давайте работать вместе.",
        contactButton: "Связаться ↗",

        footerText: "© 2026 a.studio. Персональное 3D-портфолио.<br>Whatsapp: +7 (707)345 32 43<br>Telegram: @Rayankzstudio<br>Email:zhylrayan@gmail.com"
    }

};


// ================================
// PROJECTS
// ================================

const projects = [

    {
        title: {
            en: "Project 01",
            ru: "Проект 01"
        },

        category: {
            en: "3D Modeling",
            ru: "3D-моделирование"
        },

        description: {
            en: "A 3D modeling project.",
            ru: "Проект 3D-моделирования."
        },

        image: "images/project-01.png",
        type: "image",
        year: "2026"
    },

    {
        title: {
            en: "Project 02",
            ru: "Проект 02"
        },

        category: {
            en: "Visualization",
            ru: "Визуализация"
        },

        description: {
            en: "A 3D visualization project.",
            ru: "Проект 3D-визуализации."
        },

        image: "images/project-02.png",
        type: "image",
        year: "2026"
    },

    {
        title: {
            en: "Project 03",
            ru: "Проект 03"
        },

        category: {
            en: "Animation",
            ru: "Анимация"
        },

        description: {
            en: "A 3D animation project.",
            ru: "Проект 3D-анимации."
        },

        image: "images/project-03.mp4",
        type: "video",
        year: "2026"
    },
    
    <br>
    
    {
        title: {
            en: "Project 04",
            ru: "Проект 04"
        },

        category: {
            en: "Animation",
            ru: "Анимация"
        },

        description: {
            en: "A 3D animation project.",
            ru: "Проект 3D-анимации."
        },

        image: "images/project-04.mp4",
        type: "video",
        year: "2026"
    }

];


// ================================
// LANGUAGE SWITCHING
// ================================

function setLanguage(language) {

    if (!translations[language]) {
        language = "en";
    }

    document.documentElement.lang = language;

    // Translate page elements

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (translations[language][key]) {
            element.innerHTML = translations[language][key];
        }

    });

    // Update active language button

    document.querySelectorAll(".lang-btn").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.lang === language
        );

    });

    // Remember selected language

    localStorage.setItem("astudio-language", language);

    // Re-render projects

    renderProjects(language);

}


// ================================
// PROJECT RENDERING
// ================================

function renderProjects(language) {

    const projectsGrid = document.getElementById("projects-grid");

    if (!projectsGrid) return;

    projectsGrid.innerHTML = "";

    projects.forEach(project => {

        const card = document.createElement("article");
        card.className = "project-card";

        let media;

        if (project.type === "video") {

            media = document.createElement("video");

            media.src = project.image;
            media.autoplay = true;
            media.muted = true;
            media.loop = true;
            media.playsInline = true;

        } else {

            media = document.createElement("img");

            media.src = project.image;
            media.alt = project.title[language];
            media.loading = "lazy";

        }

        const info = document.createElement("div");
        info.className = "project-info";

        const title = document.createElement("h3");
        title.textContent = project.title[language];

        const category = document.createElement("p");
        category.textContent =
            `${project.category[language]} · ${project.year}`;

        const description = document.createElement("p");
        description.textContent = project.description[language];

        info.append(title, category, description);
        card.append(media, info);

        projectsGrid.appendChild(card);

    });

}


// ================================
// INITIALIZATION
// ================================

document.querySelectorAll(".lang-btn").forEach(button => {

    button.addEventListener("click", () => {

        setLanguage(button.dataset.lang);

    });

});


// Load saved language or English by default

const savedLanguage = localStorage.getItem("astudio-language");

setLanguage(savedLanguage || "en");
