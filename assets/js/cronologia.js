(() => {
  const items = [...document.querySelectorAll("[data-timeline-item]")];
  if (!items.length) return;

  const buttons = [...document.querySelectorAll("[data-timeline-filter]")];
  const status = document.querySelector("[data-timeline-status]");
  const visibleCategories = new Set(buttons.map((button) => button.dataset.timelineFilter));
  let observer;

  const updateItems = () => {
    let visibleCount = 0;
    items.forEach((item) => {
      const visible = visibleCategories.has(item.dataset.category);
      item.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    if (status) status.textContent = `${visibleCount} hitos visibles.`;
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.timelineFilter;
      const isPressed = button.getAttribute("aria-pressed") === "true";
      button.setAttribute("aria-pressed", String(!isPressed));
      button.classList.toggle(button.dataset.activeClass, !isPressed);
      button.classList.toggle(button.dataset.outlineClass, isPressed);
      if (isPressed) visibleCategories.delete(category);
      else visibleCategories.add(category);
      updateItems();
      if (observer) {
        items.forEach((item) => {
          if (!item.hidden && !item.classList.contains("timeline-item--visible")) observer.observe(item);
        });
      }
    });
    button.disabled = false;
  });

  updateItems();

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) return;

  observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("timeline-item--visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  items.forEach((item) => {
    item.classList.add("timeline-item--reveal");
    if (!item.hidden) observer.observe(item);
  });
})();
