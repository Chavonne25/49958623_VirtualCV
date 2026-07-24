/* mobile menu*/

const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");

menuButton.addEventListener("click", () => {

    if (mobileMenu.style.display === "block") {

        mobileMenu.style.display = "none";

        menuButton.innerHTML = "☰";

    }
    else {

        mobileMenu.style.display = "block";

        menuButton.innerHTML = "✕";

    }

});


/*close menu when link is clicked */

document.querySelectorAll("#mobileMenu a").forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.style.display = "none";

        menuButton.innerHTML = "☰";

    });

});


/* smooth scrolling */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    });

});


/* active sidebar link*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".sidebar nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/*fade in animation*/

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

},
    {
        threshold: 0.2
    });

document.querySelectorAll(

    ".project-card, .skill-card, .contact-card, .hero"

).forEach(element => {

    element.classList.add("hidden");

    observer.observe(element);

});


/* shrink mobile header */

const mobileHeader = document.querySelector(".mobile-header");

window.addEventListener("scroll", () => {

    if (!mobileHeader) return;

    if (window.scrollY > 50) {

        mobileHeader.style.padding = "12px 20px";

        mobileHeader.style.boxShadow =
            "0 4px 12px rgba(0,0,0,.2)";

    }
    else {

        mobileHeader.style.padding = "20px";

        mobileHeader.style.boxShadow = "none";

    }

});


/* scroll to top button*/

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topButton";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.bottom = "30px";
topButton.style.right = "30px";
topButton.style.width = "50px";
topButton.style.height = "50px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#d94f30";
topButton.style.color = "white";
topButton.style.cursor = "pointer";
topButton.style.fontSize = "22px";
topButton.style.display = "none";
topButton.style.transition = ".3s";
topButton.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topButton.style.display = "block";

    }
    else {

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* button hover effect */

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-3px)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0)";

    });

});


/*page loaded*/

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});