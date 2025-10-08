const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

const links = navLinks.querySelectorAll('a');
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('show');
    });
});

document.addEventListener('click', (event) => {
    const isClickInsideMenu = navLinks.contains(event.target);
    const isClickOnHamburger = hamburger.contains(event.target);

    if (!isClickInsideMenu && !isClickOnHamburger) {
        navLinks.classList.remove('show');
    }
});

const images = document.querySelectorAll('.right-images img');
let current = 0;

function nextImage() {
    images[current].classList.remove('active');
    current = (current + 1) % images.length;
    images[current].classList.add('active');
}

setInterval(nextImage, 3000);

if(images.length > 0) {
    images[0].classList.add('active');
}

const welcomeIcon = document.querySelector('.welcome-icon');
const welcomeOverlay = document.querySelector('.welcome-overlay');

if (welcomeIcon && welcomeOverlay) {
    function showWelcome() {
        welcomeOverlay.classList.add('show');
    }

    function hideWelcome() {
        welcomeOverlay.classList.remove('show');
    }

    welcomeIcon.addEventListener('mouseenter', showWelcome);
    welcomeIcon.addEventListener('mouseleave', () => {
        setTimeout(() => {
            if (!welcomeOverlay.matches(':hover')) hideWelcome();
        }, 50);
    });

    welcomeOverlay.addEventListener('mouseenter', showWelcome);
    welcomeOverlay.addEventListener('mouseleave', hideWelcome);
}

let lastScrollTop = 0;
const infoBar = document.getElementById("info-bar");

window.addEventListener("scroll", function () {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop) {
        infoBar.style.transform = "translateY(-100%)";
    } else {
        infoBar.style.transform = "translateY(0)";
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

document.querySelectorAll('.image-group').forEach(group => {
    const btn = group.querySelector('.shopMoreBtn');
    const extra = group.querySelector('.extra');

    if(btn && extra){
        btn.addEventListener('click', () => {
            extra.classList.toggle('hidden');
            btn.textContent = extra.classList.contains('hidden') ? 'Shop More' : 'minimize /shop less';
        });
    }
});

const searchInput = document.getElementById("productSearch");

if (searchInput) {
    searchInput.addEventListener("keyup", () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const sections = document.querySelectorAll(".image-section");

        sections.forEach(section => {
            const products = section.querySelectorAll(".product-card");
            let matchFound = false;

            products.forEach(card => {
                const title = card.querySelector("h3").textContent.toLowerCase();
                if (title.includes(searchTerm) || searchTerm === "") {
                    card.style.display = "block";
                    matchFound = true;
                } else {
                    card.style.display = "none";
                }
            });

            if (matchFound || searchTerm === "") {
                section.style.display = "block";
            } else {
                section.style.display = "none";
            }
        });
    });
}

document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("productSearch");
  const sections = document.querySelectorAll(".image-section");

  if (!searchInput) return;

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim();

    sections.forEach(section => {
      const heading = section.querySelector("h2").textContent.toLowerCase();
      const products = section.querySelectorAll(".product-card");

      let sectionMatch = heading.includes(query);
      let productMatch = false;

      products.forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        if (name.includes(query)) {
          card.style.display = "block";
          productMatch = true;
        } else {
          card.style.display = "none";
        }
      });

      if (sectionMatch || productMatch || query === "") {
        section.style.display = "block";
        if (query === "") {
          products.forEach(card => (card.style.display = "block"));
        }
      } else {
        section.style.display = "none";
      }
    });
  });
});
