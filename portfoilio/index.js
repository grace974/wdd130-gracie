
// PROJECT INFORMATION

const projectDetails = {

    movie: {
      title: "Choose My Movie Tracker",
  
      description:
        "A movie-tracking web app designed to make movie night easier. It brings together a watched list, a next-watch list, a calendar, and a random movie picker.",
  
      skills:
        "HTML · CSS · JavaScript · DOM updates · Local storage"
    },
  
    isle: {
      title: "Soul of the Isle",
  
      description:
        "A themed website about Irish music, with content focused on its history, instruments, and current artists. The design uses a consistent header, navigation, and responsive layout.",
  
      skills:
        "HTML · CSS · Responsive design · Content organization"
    },
  
    rafting: {
      title: "White Water Rafting",
  
      description:
        "A course website concept for outdoor river adventures, using visual hierarchy and page sections to introduce rafting destinations and trips.",
  
      skills:
        "HTML · CSS · Layout · Navigation"
    },
  
    book: {
      title: "Book Review Page",
  
      description:
        "A JavaScript practice project that uses an array of book data to build review content on the page, including book titles, descriptions, and cover images.",
  
      skills:
        "JavaScript · Arrays · Objects · DOM selection"
    }
  
  };
  
  
  // PROJECT POPUPS
  
  const modal = document.querySelector("#project-modal");
  
  const modalTitle = document.querySelector("#modal-title");
  
  const modalDescription =
    document.querySelector("#modal-description");
  
  const modalSkills =
    document.querySelector("#modal-skills");
  
  const modalKicker =
    document.querySelector("#modal-kicker");
  
  
  function openProject(projectId) {
  
    const project = projectDetails[projectId];
  
    if (!project) return;
  
    modalTitle.textContent = project.title;
  
    modalDescription.textContent = project.description;
  
    modalSkills.textContent = project.skills;
  
    modalKicker.textContent =
      `PROJECT DETAILS / ${projectId.toUpperCase()}`;
  
    modal.classList.add("open");
  
    modal.setAttribute("aria-hidden", "false");
  
    document.body.style.overflow = "hidden";
  
    modal.querySelector(".modal-close").focus();
  
  }
  
  
  function closeProject() {
  
    modal.classList.remove("open");
  
    modal.setAttribute("aria-hidden", "true");
  
    document.body.style.overflow = "";
  
  }
  
  
  // OPEN PROJECT BUTTONS
  
  document.querySelectorAll("[data-open]").forEach(button => {
  
    button.addEventListener("click", () => {
  
      openProject(button.dataset.open);
  
    });
  
  });
  
  
  // CLOSE PROJECT POPUPS
  
  modal.querySelectorAll("[data-close]").forEach(element => {
  
    element.addEventListener("click", closeProject);
  
  });
  
  
  // CLOSE WITH ESCAPE KEY
  
  document.addEventListener("keydown", event => {
  
    if (
      event.key === "Escape" &&
      modal.classList.contains("open")
    ) {
  
      closeProject();
  
    }
  
  });
  
  
  // PROJECT FILTERS
  
  document.querySelectorAll(".filter-btn").forEach(button => {
  
    button.addEventListener("click", () => {
  
      document.querySelectorAll(".filter-btn").forEach(item => {
  
        item.classList.remove("active");
  
      });
  
      button.classList.add("active");
  
      const filter = button.dataset.filter;
  
      document.querySelectorAll(".project-card").forEach(card => {
  
        const categories = card.dataset.category.split(" ");
  
        card.classList.toggle(
          "hidden",
          filter !== "all" && !categories.includes(filter)
        );
  
      });
  
    });
  
  });
  
  
  // MOBILE NAVIGATION
  
  const menuToggle = document.querySelector(".menu-toggle");
  
  const navLinks = document.querySelector(".nav-links");
  
  
  menuToggle.addEventListener("click", () => {
  
    const isOpen = navLinks.classList.toggle("open");
  
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  
  });
  
  
  // CLOSE MOBILE MENU AFTER CLICKING A LINK
  
  navLinks.querySelectorAll("a").forEach(link => {
  
    link.addEventListener("click", () => {
  
      navLinks.classList.remove("open");
  
      menuToggle.setAttribute("aria-expanded", "false");
  
      menuToggle.setAttribute("aria-label", "Open navigation");
  
    });
  
  });
  