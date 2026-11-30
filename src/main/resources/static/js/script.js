document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. ACTIVE NAVIGATION LINK
    // =====================================

    const currentPage = window.location.pathname;

    document.querySelectorAll(".nav-links a").forEach(function (link) {
        const linkPage = new URL(link.href).pathname;

        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });


    // =====================================
    // 2. EXPLORE PAGE - SEARCH AND FILTER
    // =====================================

    const searchInput = document.getElementById("skillSearch");
    const filterButtons = document.querySelectorAll("[data-filter]");
    const skillCards = document.querySelectorAll(".skill-card");
    const noResults = document.getElementById("noResults");

    let selectedCategory = "all";

    function filterSkills() {

        if (!searchInput || skillCards.length === 0) {
            return;
        }

        const searchText = searchInput.value.toLowerCase().trim();
        let visibleCount = 0;

        skillCards.forEach(function (card) {

            const cardText = card.textContent.toLowerCase();
            const cardCategory = card.dataset.category;

            const matchesSearch = cardText.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                cardCategory === selectedCategory;

            if (matchesSearch && matchesCategory) {
                card.hidden = false;
                visibleCount++;
            } else {
                card.hidden = true;
            }
        });

        if (noResults) {
            noResults.hidden = visibleCount !== 0;
        }
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterSkills);
    }

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedCategory = button.dataset.filter;

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            filterSkills();
        });
    });


    // =====================================
    // 3. REGISTER PAGE - PASSWORD MATCHING
    // =====================================

    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const password = document.getElementById("password");
            const confirmPassword = document.getElementById("confirmPassword");
            const message = document.getElementById("registerMessage");

            if (!password || !confirmPassword || !message) {
                return;
            }

            if (password.value !== confirmPassword.value) {

                message.textContent = "Passwords do not match.";
                message.style.color = "red";

                return;
            }

            message.textContent =
                "Registration form completed successfully! Backend connection is required to create your account.";

            message.style.color = "green";

            registerForm.reset();
        });
    }


    // =====================================
    // 4. LOGIN PAGE - DEMO SUBMISSION
    // =====================================

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const message = document.getElementById("loginMessage");

            if (!message) {
                return;
            }

            message.textContent =
                "Login form submitted! Actual login requires backend authentication.";

            message.style.color = "green";

            loginForm.reset();
        });
    }


    // =====================================
    // 5. TEACH PAGE - FORM SUBMISSION
    // =====================================

    const teachForm = document.getElementById("teachForm");

    if (teachForm) {

        teachForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const message = document.getElementById("teachMessage");

            if (!message) {
                return;
            }

            message.textContent =
                "Your teaching details have been entered! Backend connection is required to save your skill.";

            message.style.color = "green";

            teachForm.reset();
        });
    }


    // =====================================
    // 6. LEARN PAGE - FORM SUBMISSION
    // =====================================

    const learnForm = document.getElementById("learnForm");

    if (learnForm) {

        learnForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const message = document.getElementById("learnMessage");

            if (!message) {
                return;
            }

            message.textContent =
                "Your learning request has been entered! Backend connection is required to save your request.";

            message.style.color = "green";

            learnForm.reset();
        });
    }

});document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. ACTIVE NAVIGATION LINK
    // =====================================

    const currentPage = window.location.pathname;

    document.querySelectorAll(".nav-links a").forEach(function (link) {
        const linkPage = new URL(link.href).pathname;

        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });


    // =====================================
    // 2. EXPLORE PAGE - SEARCH AND FILTER
    // =====================================

    const searchInput = document.getElementById("skillSearch");
    const filterButtons = document.querySelectorAll("[data-filter]");
    const skillCards = document.querySelectorAll(".skill-card");
    const noResults = document.getElementById("noResults");

    let selectedCategory = "all";

    function filterSkills() {

        if (!searchInput || skillCards.length === 0) {
            return;
        }

        const searchText = searchInput.value.toLowerCase().trim();
        let visibleCount = 0;

        skillCards.forEach(function (card) {

            const cardText = card.textContent.toLowerCase();
            const cardCategory = card.dataset.category;

            const matchesSearch = cardText.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                cardCategory === selectedCategory;

            if (matchesSearch && matchesCategory) {
                card.hidden = false;
                visibleCount++;
            } else {
                card.hidden = true;
            }
        });

        if (noResults) {
            noResults.hidden = visibleCount !== 0;
        }
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterSkills);
    }

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedCategory = button.dataset.filter;

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            filterSkills();
        });
    });


    // =====================================
    // 3. REGISTER PAGE - PASSWORD MATCHING
    // =====================================

    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const password = document.getElementById("password");
            const confirmPassword = document.getElementById("confirmPassword");
            const message = document.getElementById("registerMessage");

            if (!password || !confirmPassword || !message) {
                return;
            }

            if (password.value !== confirmPassword.value) {

                message.textContent = "Passwords do not match.";
                message.style.color = "red";

                return;
            }

            message.textContent =
                "Registration form completed successfully! Backend connection is required to create your account.";

            message.style.color = "green";

            registerForm.reset();
        });
    }


    // =====================================
    // 4. LOGIN PAGE - DEMO SUBMISSION
    // =====================================

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const message = document.getElementById("loginMessage");

            if (!message) {
                return;
            }

            message.textContent =
                "Login form submitted! Actual login requires backend authentication.";

            message.style.color = "green";

            loginForm.reset();
        });
    }


    // =====================================
    // 5. TEACH PAGE - FORM SUBMISSION
    // =====================================

    const teachForm = document.getElementById("teachForm");

    if (teachForm) {

        teachForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const message = document.getElementById("teachMessage");

            if (!message) {
                return;
            }

            message.textContent =
                "Your teaching details have been entered! Backend connection is required to save your skill.";

            message.style.color = "green";

            teachForm.reset();
        });
    }


    // =====================================
    // 6. LEARN PAGE - FORM SUBMISSION
    // =====================================

    const learnForm = document.getElementById("learnForm");

    if (learnForm) {

        learnForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const message = document.getElementById("learnMessage");

            if (!message) {
                return;
            }

            message.textContent =
                "Your learning request has been entered! Backend connection is required to save your request.";

            message.style.color = "green";

            learnForm.reset();
        });
    }

});