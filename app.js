/* =========================================
   MINDFUL LIVING
   Created by U. Lahari
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* ---------- MOBILE MENU ---------- */

    const mobileToggle = document.getElementById("mobile-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (mobileToggle && navMenu) {

        mobileToggle.addEventListener("click", function () {

            navMenu.classList.toggle("show");

        });

    }


    /* ---------- NAVIGATION ---------- */

    const navItems = document.querySelectorAll(".nav-item");

    navItems.forEach(function (item) {

        item.addEventListener("click", function () {

            navItems.forEach(function (nav) {
                nav.classList.remove("active");
            });

            item.classList.add("active");

            // Close mobile menu
            if (navMenu) {
                navMenu.classList.remove("show");
            }

        });

    });


    /* ---------- SEARCH ---------- */

    const searchToggle = document.getElementById("search-toggle");
    const searchBar = document.getElementById("search-bar");
    const searchClose = document.getElementById("search-close");
    const searchInput = document.getElementById("search-input");

    if (searchToggle && searchBar) {

        searchToggle.addEventListener("click", function () {

            searchBar.classList.toggle("show");

            if (searchBar.classList.contains("show")) {

                if (searchInput) {
                    searchInput.focus();
                }

            }

        });

    }


    /* ---------- CLOSE SEARCH ---------- */

    if (searchClose && searchBar) {

        searchClose.addEventListener("click", function () {

            searchBar.classList.remove("show");

            if (searchInput) {
                searchInput.value = "";
            }

            showAllArticles();

        });

    }


    /* ---------- SEARCH ARTICLES ---------- */

    const articles = document.querySelectorAll(".article-card");

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const searchText =
                searchInput.value.toLowerCase().trim();

            articles.forEach(function (article) {

                const articleText =
                    article.textContent.toLowerCase();

                if (
                    searchText === "" ||
                    articleText.includes(searchText)
                ) {

                    article.style.display = "block";

                } else {

                    article.style.display = "none";

                }

            });

        });

    }


    /* ---------- SHOW ALL ARTICLES ---------- */

    function showAllArticles() {

        articles.forEach(function (article) {

            article.style.display = "block";

        });

    }


    /* ---------- BOOKMARK BUTTON ---------- */

    const bookmarkButtons =
        document.querySelectorAll(".bookmark-btn");

    bookmarkButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            button.classList.toggle("bookmarked");

            if (button.classList.contains("bookmarked")) {

                button.textContent = "♥";

                showMessage(
                    "Article added to your bookmarks!"
                );

            } else {

                button.textContent = "♡";

                showMessage(
                    "Article removed from your bookmarks."
                );

            }

        });

    });


    /* ---------- TOAST MESSAGE ---------- */

    function showMessage(message) {

        let toast =
            document.querySelector(".toast");

        if (!toast) {

            toast = document.createElement("div");

            toast.className = "toast";

            document.body.appendChild(toast);

        }

        toast.textContent = message;

        toast.classList.add("show");

        setTimeout(function () {

            toast.classList.remove("show");

        }, 3000);

    }


    /* ---------- SMOOTH SCROLL ---------- */

    const links =
        document.querySelectorAll('a[href^="#"]');

    links.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId =
                link.getAttribute("href");

            if (
                !targetId ||
                targetId === "#"
            ) {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* ---------- ESCAPE KEY ---------- */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            if (searchBar) {
                searchBar.classList.remove("show");
            }

            if (navMenu) {
                navMenu.classList.remove("show");
            }

        }

    });


    /* ---------- WELCOME MESSAGE ---------- */

    console.log(
        "Welcome to Mindful Living by U. Lahari!"
    );

});