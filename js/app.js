// ========================================
// MOBILE MENU
// ========================================

const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");

if (menuButton && mobileMenu) {

    menuButton.addEventListener("click", () => {

        mobileMenu.classList.toggle("hidden");

    });

}


// ========================================
// MOBILE MENU AUTO CLOSE
// ========================================

document.querySelectorAll("#mobileMenu a")
    .forEach(link => {

        link.addEventListener("click", () => {

            mobileMenu.classList.add("hidden");

        });

    });


// ========================================
// SCROLL REVEAL
// ========================================

const revealElements =
    document.querySelectorAll(".reveal");

const observer =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(element => {

    observer.observe(element);

});


// ========================================
// PROJECT MODAL
// ========================================

const modal =
    document.getElementById("projectModal");

const modalTitle =
    document.getElementById("modalTitle");

const modalDescription =
    document.getElementById("modalDescription");

const modalTags =
    document.getElementById("modalTags");


function openProject(title, description, tags = []) {

    modalTitle.textContent = title;

    modalDescription.textContent =
        description;

    if (modalTags) {
        modalTags.innerHTML = "";
        tags.forEach(tag => {
            const span = document.createElement("span");
            span.className = "tech-tag";
            span.textContent = tag;
            modalTags.appendChild(span);
        });
    }

    modal.classList.remove(
        "modal-hidden"
    );

    modal.classList.add(
        "modal-visible"
    );

}


function closeProject() {

    modal.classList.remove(
        "modal-visible"
    );

    modal.classList.add(
        "modal-hidden"
    );

}


// ========================================
// CLOSE MODAL OUTSIDE
// ========================================

if (modal) {

    modal.addEventListener("click", event => {

        if (event.target === modal) {

            closeProject();

        }

    });

}


// ========================================
// ESC KEY
// ========================================

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            closeProject();

        }

    }
);


// ========================================
// ACTIVE NAV
// ========================================

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(".nav-link");


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 180;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            current =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove(
            "text-blue-400"
        );

        if (
            link.getAttribute("href") ===
            `#${current}`
        ) {

            link.classList.add(
                "text-blue-400"
            );

        }

    });

});


// ========================================
// CONTACT FORM SUBMIT
// ========================================

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // ခလုတ်ကို Loading ပုံစံပြောင်းခြင်း
        submitBtn.innerText = 'Sending...';
        submitBtn.disabled = true;

        const formData = new FormData(contactForm);
        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: json
            });

            const result = await response.json();

            formStatus.classList.remove('hidden');
            if (response.status === 200) {
                formStatus.innerText = 'Thank you! Your message has been sent successfully.';
                formStatus.className = 'text-center text-sm mt-4 text-emerald-400 font-medium';
                contactForm.reset(); // စာပို့ပြီးရင် အကွက်တွေ ပြန်ရှင်းပစ်မယ်
            } else {
                formStatus.innerText = result.message || 'Something went wrong. Please try again.';
                formStatus.className = 'text-center text-sm mt-4 text-rose-400 font-medium';
            }
        } catch (error) {
            formStatus.classList.remove('hidden');
            formStatus.innerText = 'Network error. Please message me directly on Telegram.';
            formStatus.className = 'text-center text-sm mt-4 text-rose-400 font-medium';
        } finally {
            submitBtn.innerText = 'Send Message';
            submitBtn.disabled = false;
        }
    });
}