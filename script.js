const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

const joinForm = document.querySelector("#join-form");

if (joinForm) {
  const formMessage = document.querySelector("#form-message");

  joinForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!joinForm.checkValidity()) {
      formMessage.textContent = "Please complete each field with valid information.";
      joinForm.reportValidity();
      return;
    }

    const name = joinForm.elements.name.value.trim();
    formMessage.textContent = `Thanks, ${name}! Your details have been received in this demo.`;
    joinForm.reset();
  });
}

const filterButtons = document.querySelectorAll(".filter-button");
const exploreCards = document.querySelectorAll(".explore-card");
const emptyMessage = document.querySelector("#empty-message");

if (filterButtons.length && exploreCards.length) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;
      let visibleCount = 0;

      filterButtons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });

      exploreCards.forEach((card) => {
        const shouldShow = selectedFilter === "all" || card.dataset.category === selectedFilter;
        card.hidden = !shouldShow;
        if (shouldShow) visibleCount += 1;
      });

      if (emptyMessage) emptyMessage.hidden = visibleCount > 0;
    });
  });
}
