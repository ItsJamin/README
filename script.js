document.addEventListener("DOMContentLoaded", () => {
  const tags = [
    "Python",
    "Web Development",
    "Bootstrap",
    "JavaScript",
    "Flask",
    "PowerApps",
    "Data Science",
    "Pandas",
    "SQL",
    "Machine Learning",
    "Git",
    "TailwindCSS",
  ];

  const container = document.getElementById("tag-carousel");

  // duplicated for seamless loop
  tags.concat(tags).forEach(tag => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = tag;
    container.appendChild(span);
  });

  const scrollSpeed = 0.5;
  let paused = false;

  container.addEventListener("mouseenter", () => {
    paused = true;
  });

  container.addEventListener("mouseleave", () => {
    paused = false;
  });

  function animate() {
    if (!paused) {
      container.scrollLeft += scrollSpeed;

      // When scroll reaches halfway, reset to 0 (seamless loop)
      const maxScroll = container.scrollWidth / 2;
      if (container.scrollLeft >= maxScroll) {
        container.scrollLeft = 0;
      }
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
});
