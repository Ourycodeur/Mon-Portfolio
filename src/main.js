import "./style.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import profileUrl from "../assets/profile.jpeg";

gsap.registerPlugin(ScrollTrigger);

const cvUrl = "/cv/Mamadou_Oury_Balde_Stage_IA.pdf";

const aboutCards = [
  {
    title: "Formation scientifique",
    text: "Licence 3 Maths Informatique a l'UGANC, avec un socle en logique, probabilites, programmation et modelisation."
  },
  {
    title: "Projets ML deployes",
    text: "APIs FastAPI, interfaces Streamlit ou Gradio, tests Pytest et demos Hugging Face Spaces."
  },
  {
    title: "Vision orientee metier",
    text: "Des solutions pensees pour la decision : scoring, recommandation, prediction et vulgarisation des resultats."
  }
];

const skills = [
  {
    category: "Data Science & ML",
    level: "Intermediaire",
    items: ["Python", "Pandas", "NumPy", "Scikit-learn", "LightGBM", "Modelisation supervisee", "Evaluation de modeles"]
  },
  {
    category: "Deploiement & MLOps",
    level: "Debutant +",
    items: ["FastAPI", "Streamlit", "Gradio", "Hugging Face Spaces", "Docker", "Git / GitHub", "Pytest", "CI en progression"]
  },
  {
    category: "IA generative & RAG",
    level: "En progression",
    items: ["LangChain", "FAISS", "RAG", "LLM", "Mistral AI", "Ragas", "Recherche vectorielle"]
  },
  {
    category: "Data Engineering & Backend",
    level: "Intermediaire",
    items: ["SQL", "SQLAlchemy", "PostgreSQL", "Conception de bases de donnees", "Django backend", "Linux"]
  }
];

const timeline = [
  {
    period: "Aujourd'hui",
    title: "Licence 3 Maths Informatique - UGANC",
    text: "Formation scientifique a l'Universite Gamal Abdel Nasser de Conakry."
  },
  {
    period: "Parcours en cours",
    title: "Data Scientist Machine Learning - OpenClassrooms",
    text: "Projets professionnalisants autour du ML, du deploiement, du RAG et de la conduite de projet data."
  },
  {
    period: "Aout 2025 - Septembre 2025",
    title: "Stage IA - Orange Guinee",
    text: "Support IT, infrastructures, diagnostic materiel et logiciel, gestion de parc, relation utilisateur, travail en equipe et communication claire."
  },
  {
    period: "Formations complementaires",
    title: "Udemy, Shafe Haven Solving",
    text: "Probabilites et statistiques, Data Science, Machine Learning, Data Analyse, SQL, conception de bases de donnees et developpement Python."
  }
];

const projects = [
  {
    title: "Scoring credit bancaire",
    label: "Projet principal",
    image: "/images/projects/credit-scoring.svg",
    description:
      "Solution de scoring credit permettant d'estimer le risque associe a une demande de credit et d'appuyer une decision d'accord ou de refus.",
    details:
      "Le depot contient un modele LightGBM serialize, une API FastAPI, une interface Streamlit, une base SQLAlchemy, des tests Pytest, Docker et des scripts de monitoring ou optimisation. Le seuil de classification visible dans le code est 0,52.",
    stack: ["Machine Learning supervise", "LightGBM", "FastAPI", "Streamlit", "SQLAlchemy", "Docker", "Pytest"],
    links: [
      { label: "Voir le code", href: "https://github.com/Ourycodeur/Credit_Home" },
      { label: "Voir la demo", href: "https://huggingface.co/spaces/MOB2408/Credit_model" },
      { label: "Voir le rapport", href: "/reports/rapport-conduite-projet-data-ml.md" }
    ]
  },
  {
    title: "Deploiement ML / Attrition RH",
    label: "Deploiement",
    image: "/images/projects/ml-deploy.svg",
    description:
      "POC de deploiement d'un modele Machine Learning pour predire le risque de depart d'un employe et exposer le resultat via API et interface demo.",
    details:
      "Le README mentionne FastAPI, Uvicorn, Pandas, NumPy, Scikit-learn, SQLAlchemy, PostgreSQL, Gradio, Jupyter Notebook, des endpoints /prediction et /health, ainsi que des tests unitaires et fonctionnels.",
    stack: ["FastAPI", "PostgreSQL", "Scikit-learn", "Gradio", "Pytest", "Git / GitHub"],
    links: [
      { label: "Voir le code", href: "https://github.com/Ourycodeur/ML_Deploiement" },
      { label: "Voir la demo", href: "https://huggingface.co/spaces/MOB2408/Deploy" }
    ]
  },
  {
    title: "RAG / Recommandation d'evenements",
    label: "IA generative",
    image: "/images/projects/rag.svg",
    description:
      "Systeme Retrieval-Augmented Generation pour recommander des evenements culturels a partir d'une base indexee dans FAISS.",
    details:
      "Le projet combine recherche semantique, contexte documentaire, generation avec Mistral, API FastAPI, interface Streamlit, Docker, tests Pytest et evaluation RAG avec Ragas.",
    stack: ["RAG", "FAISS", "LangChain", "Mistral AI", "Ragas", "FastAPI", "Streamlit", "Docker"],
    links: [{ label: "Voir le code", href: "https://github.com/Ourycodeur/RAG" }]
  },
  {
    title: "Smart-Agri",
    label: "Data appliquee",
    image: "/images/projects/smart-agri.svg",
    description:
      "Application d'aide a la decision agricole pour predire des rendements et recommander les cultures les plus performantes selon les conditions d'une parcelle.",
    details:
      "Le code inspecte montre une API FastAPI, une interface Streamlit, un modele Random Forest, des entrees comme pays, annee, pluie, temperature et pesticides, ainsi qu'un mode prediction et un mode recommandation.",
    stack: ["Random Forest", "FastAPI", "Streamlit", "Pandas", "Plotly", "Pytest", "Docker"],
    links: [{ label: "Voir le code", href: "https://github.com/Ourycodeur/Smart-Agri" }]
  }
];

const projectSteps = [
  "Analyse du contexte et du besoin metier",
  "Audit de la solution data existante ou proposee",
  "Identification de la solution technique cible",
  "Appui strategique et aide a la decision",
  "Suivi du projet : delais, couts, livrables, performance"
];

const softSkills = [
  "Esprit d'analyse",
  "Curiosite",
  "Apprentissage continu",
  "Communication",
  "Vulgarisation",
  "Travail en equipe",
  "Autonomie",
  "Adaptabilite",
  "Initiative",
  "Rigueur"
];

const improvements = [
  "Approfondir le MLOps et le monitoring post-deploiement.",
  "Ameliorer l'interpretabilite des modeles.",
  "Renforcer l'evaluation des modeles en conditions reelles.",
  "Ameliorer la qualite des documentations techniques.",
  "Progresser sur l'anglais technique.",
  "Continuer a pratiquer les architectures RAG et le deploiement cloud."
];

function renderAboutCards() {
  const container = document.querySelector("#about-cards");
  container.innerHTML = aboutCards
    .map(
      (card) => `
        <article class="mini-card">
          <h3>${card.title}</h3>
          <p>${card.text}</p>
        </article>
      `
    )
    .join("");
}

function renderSkills() {
  const container = document.querySelector("#skills-grid");
  container.innerHTML = skills
    .map(
      (group) => `
        <article class="skill-card">
          <div class="skill-card-header">
            <h3>${group.category}</h3>
            <span>${group.level}</span>
          </div>
          <div class="tag-cloud">
            ${group.items.map((item) => `<span>${item}</span>`).join("")}
          </div>
        </article>
      `
    )
    .join("");
}

function renderTimeline() {
  const container = document.querySelector("#timeline");
  container.innerHTML = timeline
    .map(
      (item) => `
        <article class="timeline-item">
          <span>${item.period}</span>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </article>
      `
    )
    .join("");
}

function renderProjects() {
  const container = document.querySelector("#projects-grid");
  container.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card">
          <img src="${project.image}" alt="Illustration du projet ${project.title}" loading="lazy" />
          <div class="project-card-body">
            <span class="project-label">${project.label}</span>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <p class="project-detail">${project.details}</p>
            <div class="tag-cloud">
              ${project.stack.map((item) => `<span>${item}</span>`).join("")}
            </div>
            <div class="project-links">
              ${project.links
                .map(
                  (link) =>
                    `<a href="${link.href}" target="${link.href.startsWith("http") ? "_blank" : "_self"}" rel="noreferrer">${link.label}</a>`
                )
                .join("")}
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function renderSteps() {
  const container = document.querySelector("#project-steps");
  container.innerHTML = projectSteps
    .map(
      (step, index) => `
        <article class="step-card">
          <span>${String(index + 1).padStart(2, "0")}</span>
          <h3>${step}</h3>
        </article>
      `
    )
    .join("");
}

function renderSoftSkills() {
  document.querySelector("#soft-skills-list").innerHTML = softSkills.map((skill) => `<span>${skill}</span>`).join("");
  document.querySelector("#improvement-list").innerHTML = improvements.map((item) => `<li>${item}</li>`).join("");
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector("[data-menu]");
  const links = menu.querySelectorAll("a");

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    menu.classList.toggle("is-open", !isOpen);
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
    });
  });
}

function setupBackToTop() {
  const button = document.querySelector(".back-to-top");
  window.addEventListener("scroll", () => {
    button.classList.toggle("is-visible", window.scrollY > 620);
  });
  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function setupAnimations() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  gsap.from(".hero-copy > *", {
    opacity: 0,
    y: 26,
    duration: 0.8,
    stagger: 0.08,
    ease: "power3.out"
  });

  gsap.from(".profile-shell", {
    opacity: 0,
    y: 34,
    scale: 0.96,
    duration: 0.9,
    delay: 0.15,
    ease: "power3.out"
  });

  gsap.utils.toArray(".reveal-section").forEach((section) => {
    gsap.from(section.querySelectorAll(".section-heading, .panel, .mini-card, .skill-card, .timeline-item, .project-card, .step-card, .contact-panel, .report-band"), {
      opacity: 0,
      y: 28,
      duration: 0.65,
      stagger: 0.06,
      ease: "power2.out",
      scrollTrigger: {
        trigger: section,
        start: "top 76%"
      }
    });
  });
}

function init() {
  document.querySelector("#profile-image").src = profileUrl;
  document.querySelectorAll(`a[href="${cvUrl}"]`).forEach((link) => link.setAttribute("href", cvUrl));

  renderAboutCards();
  renderSkills();
  renderTimeline();
  renderProjects();
  renderSteps();
  renderSoftSkills();
  setupNavigation();
  setupBackToTop();
  setupAnimations();
}

init();
