document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".menuBtn");
  const menuIcon = document.querySelector(".menuBtn i");
  const navLinks = document.querySelector(".navLinks");
  const links = document.querySelectorAll(".navLinks a");

  if (!menuBtn || !navLinks) return;

  // Toggle menu (open / close)
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
      menuIcon.classList.remove("fa-bars");
      menuIcon.classList.add("fa-xmark");
    } else {
      menuIcon.classList.remove("fa-xmark");
      menuIcon.classList.add("fa-bars");
    }
  });

  // Close the menu when clicking on any link
  links.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
      menuIcon.classList.remove("fa-xmark");
      menuIcon.classList.add("fa-bars");
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (
      navLinks.classList.contains("show") &&
      !navLinks.contains(e.target) &&
      !menuBtn.contains(e.target)
    ) {
      navLinks.classList.remove("show");
      menuIcon.classList.remove("fa-xmark");
      menuIcon.classList.add("fa-bars");
    }
  });
});



// Course Page

document.addEventListener("DOMContentLoaded", () => {
  const checkboxes = document.querySelectorAll(
    ".categoriesSec input[type='checkbox']"
  );

  const sections = document.querySelectorAll(".coursesPage .courseSection");

  function filterSections() {
    const selected = Array.from(checkboxes)
      .filter(cb => cb.checked)
      .map(cb => cb.value);

    sections.forEach(section => {
      const cat = section.getAttribute("data-category");

      if (selected.length === 0) {
        section.style.display = "block";
      } else {
        section.style.display = selected.includes(cat) ? "block" : "none";
      }
    });
  }

  checkboxes.forEach(cb => cb.addEventListener("change", filterSections));

  filterSections();
});

document.addEventListener("DOMContentLoaded", () => {
  const courses = document.querySelectorAll(".course[data-link]");

  courses.forEach(course => {
    course.style.cursor = "pointer";

    course.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;

      const link = course.getAttribute("data-link");
      if (link) {
        window.location.href = link;
      }
    });
  });
});

