const menu = document.querySelector(".menu-toggle");
const navigation = document.getElementById("navigation");
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("open", open);
});

// Existing league links from the homepage still highlight the corresponding league.
const league = new URLSearchParams(window.location.search).get("league");
document.getElementById("league-" + league)?.classList.add("is-selected");

// The sample form has no named fields and only runs on the GitHub Pages preview.
const parkingPreview = document.querySelector("[data-parking-preview]");
const isGitHubPreview = window.location.hostname === "joranvandromme-personal.github.io"
  && window.location.pathname.startsWith("/RoundFestBelgium/");
if (parkingPreview && isGitHubPreview) {
  document.querySelector("[data-parking-status]").hidden = true;
  parkingPreview.hidden = false;
}
