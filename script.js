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
  const nextSteps = {
    devices: "Choose an everyday medical device and ask: what does it measure, and who uses that information?",
    imaging: "Find out how ultrasound creates an image. What role do sound waves play?",
    tissue: "Look into biomaterials and ask what an implant needs to do inside the body.",
    data: "Think of one question health data could help answer, and one thing the data might leave out.",
    unsure: "Browse the topics on the Explore page and open a question that catches your attention."
  };
  joinForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const topic = joinForm.elements.interest.value;
    if (!topic) { formMessage.textContent = "Choose a topic to see a starting idea."; joinForm.elements.interest.focus(); return; }
    formMessage.textContent = nextSteps[topic];
  });
}

const filterButtons = document.querySelectorAll(".filter-button");
const exploreCards = document.querySelectorAll(".explore-card");
const emptyMessage = document.querySelector("#empty-message");
const filterStatus = document.querySelector("#filter-status");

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
      if (filterStatus) filterStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "topic" : "topics"}${selectedFilter === "all" ? "" : ` in ${button.textContent.trim()}`}.`;
    });
  });
}

const promptCopy = {
  "Medical imaging": "Why might a clinician choose ultrasound instead of an X-ray?",
  "Tissue engineering": "What would a material need to do to support tissue repair?",
  "Medical devices": "Who will use this device, and what could make it easier or harder to use?",
  "Biomedical data": "What could a health dataset help us notice, and what might it leave out?",
  "Biomechanics": "How does the force on a joint change when someone walks up stairs?",
  "Biomaterials": "How might the body respond to a material used in an implant?"
};
document.querySelectorAll(".explore-card").forEach((card) => {
  const question = promptCopy[card.querySelector("h3")?.textContent.trim()];
  if (!question) return;
  const details = document.createElement("details"); details.className = "learning-prompt";
  const summary = document.createElement("summary"); summary.textContent = "Open a question to think about";
  const prompt = document.createElement("p"); prompt.textContent = question;
  details.append(summary, prompt); card.querySelector(".explore-card-body")?.append(details);
});
