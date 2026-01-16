window.addEventListener('beforeunload', () => {
  window.scrollTo(0, 0);
});


const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function () {
    if (this.window.scrollY > 50) {
        navbar.classList.add('shadow-lg');
        navbar.classList.remove("bg-transparent");
    } else {
        navbar.classList.remove('shadow-lg');
        navbar.classList.add("bg-transparent");
    }
})

const menuIcon = document.querySelector('.ri-menu-fill');
const smNavbar = document.querySelector('.sm-navbar');
const closeIcon = document.querySelector('.ri-close-fill');
const menuBtn = document.querySelector('.menu-btn');

menuBtn.addEventListener('click', () => {
    smNavbar.classList.toggle('hidden');
    smNavbar.classList.toggle('flex');
    menuIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
});



// menuIcon.addEventListener('click', () => {
//     smNavbar.classList.toggle('hidden');
//    smNavbar.classList.toggle('flex');

// });

const mainBtn = document.querySelector('.main button');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.remove("opacity-0", "translate-y-12"); // initial hidden state
            entry.target.classList.add("opacity-100", "translate-y-0");    // visible state
        }
    });
}, { threshold: 0.5 });

observer.observe(mainBtn);

const slideLeft = document.querySelector('.slide-left');

const observerLeftImg = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.remove("opacity-0", "-translate-x-12"); // initial hidden state
            entry.target.classList.add("opacity-100", "translate-x-0");    // visible state
        }
    });
}, { threshold: 0.5 });

observerLeftImg.observe(slideLeft);

const slideRight = document.querySelector('.slide-right');

const observerRightImg = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.remove("opacity-0", "translate-x-12"); // initial hidden state
            entry.target.classList.add("opacity-100", "translate-x-0");    // visible state
        }
    });
}, { threshold: 0.5 });

observerRightImg.observe(slideRight);


document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('.service-card');

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0', 'translate-y-12');
        entry.target.classList.add('opacity-100', 'translate-y-0');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
});

document.addEventListener("DOMContentLoaded", () => {

    const menuLinks = document.querySelectorAll(".menu");   // menu buttons (Starters, Dishes…)
    const menus = document.querySelectorAll(".menuItems");  // all menu sections

    // Hide all except the first
    menus.forEach((menu, index) => {
        if (index !== 0) menu.classList.add("hidden");
    });

    // Intersection Observer for animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove("opacity-0", "translate-y-12");
                entry.target.classList.add("opacity-100", "translate-y-0");
            }
        });
    }, { threshold: 0.1 });

    // Observe all menus
    menus.forEach(menu => observer.observe(menu));

    // Click event for each menu button
    menuLinks.forEach((link, index) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();

            // If the clicked menu is already active, do nothing
            if (link.classList.contains("activeMenu")) return;

            // remove green from all
            menuLinks.forEach(item => item.classList.remove("activeMenu"));

            // add green to the clicked one
            link.classList.add("activeMenu");

            // hide all menus
            menus.forEach(menu => menu.classList.add("hidden"));

            // show the selected one
            const selectedMenu = menus[index];
            selectedMenu.classList.remove("hidden");

            // Reset animation
            selectedMenu.classList.remove("opacity-100", "translate-y-0");
            selectedMenu.classList.add("opacity-0", "translate-y-12");

            requestAnimationFrame(() => {
                selectedMenu.classList.remove("opacity-0", "translate-y-12");
                selectedMenu.classList.add("opacity-100", "translate-y-0");
            });

            // Scroll to menu section
            document.querySelector("#menuSect").scrollIntoView({ behavior: "smooth" });
        });

    });

});


const scrollLinks = document.querySelectorAll('a[href^="#"]');

scrollLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("href");
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: "smooth" });
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter");

  if (!counters.length) return;

  // get the section that wraps the counters
  const section = counters[0].closest("section");

  const animateCounter = (counter) => {
    const target = Number(counter.dataset.target);

    const span = counter.querySelector("span");
    const label = span.outerHTML;

    let current = 0;
    const increment = Math.ceil(target / 50); // 🔥 fast

    const update = () => {
      current += increment;

      if (current < target) {
        counter.innerHTML = `${Math.floor(current / 1000)}K ${label}`;
        requestAnimationFrame(update);
      } else {
        counter.innerHTML = `${Math.floor(target / 1000)}K ${label}`;
      }
    };

    update();
  };

  const observerCount = new IntersectionObserver(
    (entries, obs) => {
      if (entries[0].isIntersecting) {
        counters.forEach(counter => animateCounter(counter)); // ALL AT ONCE
        obs.disconnect();
      }
    },
    { threshold: 0.3 }
  );

  observerCount.observe(section);
});


document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.service-card');

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0', 'translate-y-12');
        entry.target.classList.add('opacity-100', 'translate-y-0');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 }); // lower threshold

  cards.forEach(card => observer.observe(card));
});

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.team-card');

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0', '-translate-x-12');
        entry.target.classList.add('opacity-100', '-translate-x-0');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 }); // lower threshold

  cards.forEach(card => observer.observe(card));
});

 const animateScroll = document.querySelectorAll('.animate-scroll');
    const scrollObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove("opacity-0", "translate-y-12");
                entry.target.classList.add("opacity-100", "translate-y-0");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    animateScroll.forEach(el => scrollObserver.observe(el));


