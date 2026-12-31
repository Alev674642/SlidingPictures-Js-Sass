document.addEventListener("DOMContentLoaded", function (event) {
  const colonnes = document.querySelectorAll(".colonne");
  const panels = document.querySelector(".right-section");
  const smallScreen = window.matchMedia("(max-width: 1150px)");

  function activate(target) {
    colonnes.forEach((c) =>
      c.classList.toggle("active", smallScreen.matches || c === target)
    );
  }

  function handlePanel(event) {
    const colonne = event.target.closest(".colonne");
    if (colonne) activate(colonne);
  }
  ["mouseover", "focusin", "click"].forEach((type) =>
    panels.addEventListener(type, handlePanel)
  );
  panels.addEventListener("mouseleave", () => activate(colonnes[0]));

  function handleBreakpoint() {
    // panels are all open on small screens: nothing to focus
    colonnes.forEach((c) => (c.tabIndex = smallScreen.matches ? -1 : 0));
    activate(colonnes[0]);
  }
  smallScreen.addEventListener("change", handleBreakpoint);
  handleBreakpoint();

  //Second-art menu
  let secondPartMenuLi = document.querySelectorAll(".second-part .menu li");
  secondPartMenuLi.forEach((li) => {
    li.addEventListener("click", handleClickSecondPartMenu);
  });

  function handleClickSecondPartMenu(evt) {
    secondPartMenuLi.forEach((li) => li.classList.remove("active"));
    evt.currentTarget.classList.add("active");
  }

  //Responsive menu
  const menuButton = document.getElementById("button-menu-responsive");
  const miniMenu = document.getElementById("mini-menu-right");
  menuButton.addEventListener("click", () => {
    const isOpen = miniMenu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
});
