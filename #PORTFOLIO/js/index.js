const cards = document.querySelectorAll(".hidden");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("show", entry.isIntersecting);
    });
  },
  {
    threshold: 0.3,
  }
);
cards.forEach((card) => {
  observer.observe(card);
});

// ? ////////////////////////////////////////////////////

const cards2 = document.querySelectorAll(".hidden2");
const observer2 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("show2", entry.isIntersecting);
    });
  },
  {
    threshold: 0.5,
  }
);
cards2.forEach((card) => {
  observer2.observe(card);
});

// ? ////////////////////////////////////////////////////

const cards3 = document.querySelectorAll(".hidden3");
const observer3 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("show3", entry.isIntersecting);
      // if (entry.isIntersecting) observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.5,
  }
);
cards3.forEach((card) => {
  observer3.observe(card);
});
// !------------------------------------------------------------|
// !------------------------------------------------------------|
