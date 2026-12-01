// Shared sidebar script — loaded on every page.
// Marks the sidebar link for the current page with aria-current="page".
// styles.css uses that attribute to highlight the link, and screen readers
// announce it as the current page.

// The current page, including any query string, e.g. "/library.html?type=question".
// Comparing the query string too is what tells Questions and Discoveries apart,
// since both use library.html.
let currentPage = window.location.pathname + window.location.search;

// "/" and "/index.html" are the same page (the Dashboard)
if (currentPage === "/index.html") {
  currentPage = "/";
}

const navLinks = document.querySelectorAll(".nav-list a");

navLinks.forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.setAttribute("aria-current", "page");
  }
});
