/* =========================================================
   CHISHTIYA ACADEMY — APPLICATION JAVASCRIPT
   All page content, navigation and interactions live here.
   OpenRouter AI Assistant connected through Node.js backend.
   ========================================================= */

"use strict";

// =========================================================
// 1. WEBSITE IMAGES
// =========================================================

const photos = {
    hero: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1800&q=85",
    coding: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
    ai: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
    data: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    design: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=80",
    cyber: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80",
    students: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1000&q=80",
    classroom: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80",
    laptop: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80",
    team: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=80"
};


// =========================================================
// 2. COURSES
// =========================================================

const courses = [
    {
        name: "Web Development",
        level: "Beginner to Advanced",
        icon: "💻",
        image: photos.coding,
        desc: "Learn HTML, CSS, JavaScript and modern website development."
    },
    {
        name: "Artificial Intelligence",
        level: "Foundation",
        icon: "🤖",
        image: photos.ai,
        desc: "Explore AI concepts, responsible AI tools and practical applications."
    },
    {
        name: "Python Programming",
        level: "Beginner Friendly",
        icon: "🐍",
        image: photos.coding,
        desc: "Build programming logic, automate tasks and create small applications."
    },
    {
        name: "Data Science",
        level: "Intermediate",
        icon: "📊",
        image: photos.data,
        desc: "Discover data analysis, visualisation and the fundamentals of data science."
    },
    {
        name: "Graphic Design",
        level: "Creative Skills",
        icon: "🎨",
        image: photos.design,
        desc: "Develop visual communication, layouts, branding and design skills."
    },
    {
        name: "Cybersecurity Basics",
        level: "Foundation",
        icon: "🔐",
        image: photos.cyber,
        desc: "Understand digital safety, secure practices and cybersecurity fundamentals."
    },
    {
        name: "Software Engineering",
        level: "Career Path",
        icon: "⚙️",
        image: photos.team,
        desc: "Learn problem solving, software planning, testing and development workflows."
    },
    {
        name: "Digital Skills",
        level: "All Levels",
        icon: "🌐",
        image: photos.laptop,
        desc: "Build computer literacy, productivity and essential digital skills."
    },
    {
        name: "Database Fundamentals",
        level: "Beginner",
        icon: "🗄️",
        image: photos.data,
        desc: "Understand databases, data organisation and introductory SQL."
    }
];


// =========================================================
// 3. MAIN ELEMENTS
// =========================================================

const app = document.getElementById("app");
const toast = document.getElementById("toast");

let toastTimer;


// =========================================================
// 4. COURSE CARDS
// =========================================================

function courseCards(items = courses) {

    return `
        <div class="grid">

            ${items.map(course => `

                <article class="card">

                    <img
                        src="${course.image}"
                        alt="${course.name}"
                        loading="lazy"
                    >

                    <div class="card-body">

                        <span class="tag">
                            ${course.level}
                        </span>

                        <h3>
                            ${course.icon} ${course.name}
                        </h3>

                        <p>
                            ${course.desc}
                        </p>

                        <a
                            class="btn btn-outline"
                            href="#admissions"
                            data-page="admissions"
                            data-course="${course.name}"
                        >
                            Enquire Now ↗
                        </a>

                    </div>

                </article>

            `).join("")}

        </div>
    `;
}


// =========================================================
// 5. PAGE BANNER
// =========================================================

function pageBanner(label, title, description) {

    return `
        <section class="page-banner">

            <div class="container">

                <span class="eyebrow">
                    ${label}
                </span>

                <h1 class="page-title">
                    ${title}
                </h1>

                <p>
                    ${description}
                </p>

            </div>

        </section>
    `;
}


// =========================================================
// 6. CALL TO ACTION
// =========================================================

function callToAction(
    title,
    description,
    button = "Start Your Journey"
) {

    return `
        <div class="callout">

            <div>

                <h2>${title}</h2>

                <p>${description}</p>

            </div>

            <a
                class="btn btn-gold"
                href="#admissions"
                data-page="admissions"
            >
                ${button} →
            </a>

        </div>
    `;
}


// =========================================================
// 7. WEBSITE PAGES
// =========================================================

const pages = {

    // HOME PAGE

    home: () => `

        <section class="hero">

            <div class="container hero-content">

                <span class="eyebrow">
                    ✦ YOUR FUTURE STARTS WITH KNOWLEDGE
                </span>

                <h1>
                    Learn Today.<br>
                    <span class="gradient-text">
                        Engineer Tomorrow.
                    </span>
                </h1>

                <p>
                    Welcome to Chishtiya Academy — a learning destination
                    for programming, software engineering, artificial
                    intelligence and modern digital skills.
                    Learn step by step and turn your ideas into practical projects.
                </p>

                <div class="hero-actions">

                    <a
                        href="#courses"
                        data-page="courses"
                        class="btn btn-gold"
                    >
                        Explore Courses →
                    </a>

                    <a
                        href="#about"
                        data-page="about"
                        class="btn btn-outline"
                    >
                        Discover Our Academy
                    </a>

                </div>

                <div class="trust-row">

                    <div>
                        <strong data-counter="9">9+</strong>
                        <span>Learning Programs</span>
                    </div>

                    <div>
                        <strong>100%</strong>
                        <span>Focus on Learning</span>
                    </div>

                    <div>
                        <strong>Global</strong>
                        <span>Online Learning Vision</span>
                    </div>

                </div>

            </div>

        </section>


        <section class="section">

            <div class="container">

                <div class="section-head">

                    <span class="eyebrow">
                        OUR LEARNING PATHS
                    </span>

                    <h2>
                        Skills for the
                        <span class="gradient-text">
                            Digital Future
                        </span>
                    </h2>

                    <p>
                        Build your foundation, practise your skills
                        and develop projects.
                    </p>

                </div>

                ${courseCards(courses.slice(0, 3))}

                <div class="center-action">

                    <a
                        class="btn btn-gold"
                        href="#courses"
                        data-page="courses"
                    >
                        View All Courses →
                    </a>

                </div>

            </div>

        </section>


        <section class="section alt">

            <div class="container">

                <div class="section-head">

                    <span class="eyebrow">
                        WHY CHOOSE US
                    </span>

                    <h2>
                        More Than Just
                        <span class="gradient-text">Lessons</span>
                    </h2>

                </div>

                <div class="grid">

                    <div class="card feature">
                        <div class="icon">🎯</div>
                        <h3>Structured Learning</h3>
                        <p>
                            Move from basic concepts to more challenging topics.
                        </p>
                    </div>

                    <div class="card feature">
                        <div class="icon">🧑‍💻</div>
                        <h3>Practical Projects</h3>
                        <p>
                            Build websites and practise programming.
                        </p>
                    </div>

                    <div class="card feature">
                        <div class="icon">🌍</div>
                        <h3>Online Learning</h3>
                        <p>
                            Learn digital skills from different locations.
                        </p>
                    </div>

                </div>

            </div>

        </section>


        <section class="section">

            <div class="container">

                ${callToAction(
                    "Ready to begin your learning journey?",
                    "Choose a course and contact Chishtiya Academy.",
                    "Apply Now"
                )}

            </div>

        </section>

    `,


    // ABOUT PAGE

    about: () => `

        ${pageBanner(
            "OUR STORY",
            "About Chishtiya Academy",
            "A technology-focused learning academy built around curiosity and practical knowledge."
        )}

        <section class="section">

            <div class="container two-col">

                <div>

                    <span class="eyebrow">WHO WE ARE</span>

                    <h2 class="page-title">
                        Knowledge That Builds
                        <span class="gradient-text">
                            Possibilities
                        </span>
                    </h2>

                    <p class="intro">
                        Chishtiya Academy is an academy concept focused
                        on helping learners develop modern computer
                        and technology skills.
                    </p>

                    <ul class="check-list">

                        <li>Beginner-friendly computer courses</li>
                        <li>Project-based learning</li>
                        <li>Creative thinking</li>
                        <li>Technical skills</li>

                    </ul>

                    <p class="notice">
                        Founder profile: Hafiz M. Ahmed Raza Aneel Chishtiy Aneel Siddique.
                    </p>

                </div>

                <img
                    src="${photos.team}"
                    alt="Team collaborating on technology projects"
                    loading="lazy"
                >

            </div>

        </section>


        <section class="section alt">

            <div class="container">

                <div class="grid">

                    <div class="card feature">
                        <div class="icon">🎯</div>
                        <h3>Our Mission</h3>
                        <p>
                            Make technology education approachable.
                        </p>
                    </div>

                    <div class="card feature">
                        <div class="icon">🔭</div>
                        <h3>Our Vision</h3>
                        <p>
                            Build a learning community.
                        </p>
                    </div>

                    <div class="card feature">
                        <div class="icon">🤝</div>
                        <h3>Our Values</h3>
                        <p>
                            Respect, creativity and consistent practice.
                        </p>
                    </div>

                </div>

            </div>

        </section>

    `,


    // COURSES PAGE

    courses: () => `

        ${pageBanner(
            "LEARN & CREATE",
            "Explore Our Courses",
            "Explore technology and creative learning paths."
        )}

        <section class="section">

            <div class="container">

                <div class="search-panel">

                    <label for="courseSearch">
                        Find your course
                    </label>

                    <input
                        id="courseSearch"
                        type="search"
                        placeholder="Search web development, AI, Python..."
                    >

                    <p id="courseCount" class="notice">
                        Showing all programs
                    </p>

                </div>

                <div id="courseGrid">
                    ${courseCards(courses)}
                </div>

                <p
                    id="noCourses"
                    class="notice empty-state"
                    hidden
                >
                    No matching courses.
                </p>

            </div>

        </section>

    `,


    // SERVICES PAGE

    services: () => `

        ${pageBanner(
            "WHAT WE OFFER",
            "Our Professional Services",
            "Supportive learning experiences to help students build digital skills."
        )}

        <section class="section">

            <div class="container">

                <div class="grid">

                    <article class="card">
                        <img src="${photos.classroom}" alt="Group learning">
                        <div class="card-body">
                            <h3>🎓 Technology Training</h3>
                            <p>Structured lessons in programming and computer fundamentals.</p>
                        </div>
                    </article>

                    <article class="card">
                        <img src="${photos.coding}" alt="Website development">
                        <div class="card-body">
                            <h3>💻 Project Practice</h3>
                            <p>Guided exercises for building websites.</p>
                        </div>
                    </article>

                    <article class="card">
                        <img src="${photos.laptop}" alt="Online learning">
                        <div class="card-body">
                            <h3>🌐 Online Learning Support</h3>
                            <p>Remote learning options and digital resources where offered.</p>
                        </div>
                    </article>

                </div>

            </div>

        </section>

    `,


    // GLOBAL PAGE

    global: () => `

        ${pageBanner(
            "LEARN WITHOUT BORDERS",
            "Global Learning",
            "Technology can connect learners across countries."
        )}

        <section class="section">

            <div class="container two-col">

                <img src="${photos.laptop}" alt="Online learning">

                <div>

                    <span class="eyebrow">
                        LEARN FROM ANYWHERE
                    </span>

                    <h2 class="page-title">
                        Your Classroom Can Be
                        <span class="gradient-text">Online</span>
                    </h2>

                    <p class="intro">
                        Chishtiya Academy aims to make suitable courses
                        accessible through digital learning options.
                    </p>

                    <ul class="check-list">
                        <li>Learn programming online</li>
                        <li>Practise digital concepts</li>
                        <li>Build personal projects</li>
                        <li>Ask about class availability</li>
                    </ul>

                </div>

            </div>

        </section>

    `,


    // ADMISSIONS PAGE

    admissions: () => `

        ${pageBanner(
            "YOUR NEXT CHAPTER",
            "Admissions & Enrolment",
            "Send an enquiry to discuss the program that suits your goals."
        )}

        <section class="section">

            <div class="container">

                <div class="form-panel">

                    <div class="section-head">

                        <span class="eyebrow">
                            STUDENT ENQUIRY
                        </span>

                        <h2>Start Your Application</h2>

                    </div>

                    <form id="admissionForm">

                        <div class="form-grid">

                            <div>
                                <label for="studentName">Full Name *</label>
                                <input id="studentName" name="studentName" required maxlength="100">
                            </div>

                            <div>
                                <label for="studentEmail">Email Address *</label>
                                <input id="studentEmail" name="studentEmail" type="email" required maxlength="150">
                            </div>

                            <div>
                                <label for="studentCountry">Country / Region</label>
                                <input id="studentCountry" name="studentCountry" maxlength="100">
                            </div>

                            <div>

                                <label for="studentCourse">
                                    Choose a Course *
                                </label>

                                <select id="studentCourse" name="studentCourse" required>

                                    <option value="">Select a course</option>

                                    ${courses.map(course => `
                                        <option value="${course.name}">
                                            ${course.name}
                                        </option>
                                    `).join("")}

                                </select>

                            </div>

                        </div>

                        <div>
                            <label for="studentMessage">Your Goals / Questions</label>
                            <textarea id="studentMessage" name="studentMessage" maxlength="1500"></textarea>
                        </div>

                        <button class="btn btn-gold" type="submit">
                            Submit Enquiry →
                        </button>

                        <p class="form-message" id="admissionMessage" role="status"></p>

                    </form>

                </div>

            </div>

        </section>

    `,


    // CONTACT PAGE

    contact: () => `

        ${pageBanner(
            "WE ARE HERE TO HELP",
            "Contact Chishtiya Academy",
            "Have questions about courses or learning options?"
        )}

        <section class="section">

            <div class="container two-col">

                <div>

                    <h2 class="page-title">
                        Let's Connect
                    </h2>

                    <div class="card feature contact-card">

                        <h3>📍 Academy Location</h3>

                        <p>Aptech North Karachi</p>

                        <a
                            class="btn btn-outline"
                            href="https://www.google.com/maps/search/?api=1&query=Aptech+North+Karachi"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Open Google Maps ↗
                        </a>

                    </div>

                    <div class="card feature contact-card">

                        <h3>📞 Contact Number</h3>

                        <p>
                            <a href="tel:+923136159909">
                                03136159909
                            </a>
                        </p>

                        <a
                            class="btn btn-gold"
                            href="https://wa.me/923136159909"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            WhatsApp Now ↗
                        </a>

                    </div>

                </div>


                <div class="form-panel">

                    <h2 class="form-title">
                        Send a Message
                    </h2>

                    <form id="contactForm">

                        <div>
                            <label for="contactName">Your Name *</label>
                            <input id="contactName" name="name" required maxlength="100">
                        </div>

                        <div>
                            <label for="contactEmail">Your Email *</label>
                            <input id="contactEmail" name="email" type="email" required maxlength="150">
                        </div>

                        <div>
                            <label for="contactSubject">Subject *</label>
                            <input id="contactSubject" name="subject" required maxlength="150">
                        </div>

                        <div>
                            <label for="contactText">Message *</label>
                            <textarea id="contactText" name="message" required maxlength="2000"></textarea>
                        </div>

                        <button class="btn btn-gold" type="submit">
                            Prepare Message →
                        </button>

                        <p class="form-message" id="contactMessage" role="status"></p>

                    </form>

                </div>

            </div>

        </section>

    `
};


// =========================================================
// 8. TOAST NOTIFICATION
// =========================================================

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    toast.style.display = "block";

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

        toast.style.display = "none";

    }, 3200);

}


// =========================================================
// 9. PAGE RENDERING
// =========================================================

function renderPage(page, shouldScroll = true) {

    const validPage = Object.hasOwn(pages, page) ? page : "home";

    app.innerHTML = pages[validPage]();

    document.querySelectorAll("[data-page]").forEach(link => {

        link.classList.toggle(
            "active",
            link.dataset.page === validPage
        );

    });

    document.getElementById("navLinks").classList.remove("show");

    document.getElementById("menuBtn").setAttribute(
        "aria-expanded",
        "false"
    );

    if (shouldScroll) {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    observeRevealElements();

    animateCounters();

}


// =========================================================
// 10. NAVIGATION
// =========================================================

function navigate(page, courseName = "") {

    history.pushState(
        { page },
        "",
        `#${page}`
    );

    renderPage(page);

    if (courseName) {

        const select = document.getElementById("studentCourse");

        if (select) {
            select.value = courseName;
        }

    }

}


document.addEventListener("click", event => {

    const pageLink = event.target.closest("[data-page]");

    if (pageLink) {

        event.preventDefault();

        navigate(
            pageLink.dataset.page,
            pageLink.dataset.course || ""
        );

        return;

    }

    const faqButton = event.target.closest(".faq-question");

    if (faqButton) {

        const item = faqButton.closest(".faq-item");

        const isOpen = item.classList.toggle("open");

        faqButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    }

});


// Mobile navigation

document.getElementById("menuBtn").addEventListener("click", () => {

    const links = document.getElementById("navLinks");

    const isOpen = links.classList.toggle("show");

    document.getElementById("menuBtn").setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// Browser back and forward

window.addEventListener("popstate", () => {

    renderPage(
        location.hash.slice(1) || "home",
        false
    );

});


// =========================================================
// 11. COURSE SEARCH
// =========================================================

document.addEventListener("input", event => {

    if (event.target.id !== "courseSearch") return;

    const query = event.target.value.trim().toLowerCase();

    const filtered = courses.filter(course => {

        return `${course.name} ${course.level} ${course.desc}`
            .toLowerCase()
            .includes(query);

    });

    document.getElementById("courseGrid").innerHTML =
        courseCards(filtered);

    document.getElementById("courseCount").textContent =
        `Showing ${filtered.length} of ${courses.length} programs`;

    document.getElementById("noCourses").hidden =
        filtered.length > 0;

});


// =========================================================
// 12. ADMISSION AND CONTACT FORMS
// =========================================================

document.addEventListener("submit", event => {

    const form = event.target;

    if (form.id === "admissionForm") {

        event.preventDefault();

        if (!form.reportValidity()) return;

        document.getElementById("admissionMessage").textContent =
            "Thank you! Your demo enquiry is ready.";

        showToast("Application form checked successfully.");

        form.reset();

    }


    if (form.id === "contactForm") {

        event.preventDefault();

        if (!form.reportValidity()) return;

        const values = new FormData(form);

        const message = [

            `Name: ${values.get("name")}`,

            `Email: ${values.get("email")}`,

            `Subject: ${values.get("subject")}`,

            `Message: ${values.get("message")}`

        ].join("\n");


        document.getElementById("contactMessage").textContent =
            "Your message has been prepared in demo mode.";

        if (navigator.clipboard?.writeText) {

            navigator.clipboard.writeText(message).then(

                () => showToast("Message copied successfully."),

                () => showToast("Unable to copy message.")

            );

        }

        form.reset();

    }

});


// =========================================================
// 13. DARK AND LIGHT MODE
// =========================================================

const themeButton = document.getElementById("themeBtn");

themeButton.addEventListener("click", () => {

    const lightMode = document.body.classList.toggle("light-mode");

    themeButton.textContent =
        lightMode ? "🌙 Dark Mode" : "☀ Light Mode";

    themeButton.setAttribute(
        "aria-pressed",
        String(lightMode)
    );

    showToast(
        lightMode ? "Light mode enabled!" : "Dark mode enabled!"
    );

});


// =========================================================
// 14. SCROLL PROGRESS AND BACK TO TOP
// =========================================================

const progressBar = document.getElementById("scrollProgress");

const topButton = document.getElementById("backToTop");


function updateScrollUI() {

    const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollable > 0
        ? (window.scrollY / scrollable) * 100
        : 0;

    progressBar.style.width = `${progress}%`;

    topButton.classList.toggle(
        "visible",
        window.scrollY > 300
    );

}


window.addEventListener(
    "scroll",
    updateScrollUI,
    { passive: true }
);

window.addEventListener("resize", updateScrollUI);


topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =========================================================
// 15. LIVE CLOCK
// =========================================================

function updateClock() {

    document.getElementById("liveClock").textContent =
        `YOUR LOCAL TIME • ${new Date().toLocaleTimeString()}`;

}

updateClock();

setInterval(updateClock, 1000);

document.getElementById("year").textContent =
    new Date().getFullYear();


// =========================================================
// 16. REVEAL ANIMATIONS
// =========================================================

let revealObserver;


function observeRevealElements() {

    if (!("IntersectionObserver" in window)) {

        document.querySelectorAll(
            "#app .card,#app .section-head,#app .two-col,#app .callout"
        ).forEach(element => {

            element.classList.add("reveal");

        });

        return;

    }


    if (!revealObserver) {

        revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("reveal");

                        observer.unobserve(entry.target);

                    }

                });

            },
            { threshold: 0.12 }
        );

    }


    document.querySelectorAll(
        "#app .card,#app .section-head,#app .two-col,#app .callout"
    ).forEach(element => {

        if (!element.dataset.revealReady) {

            element.dataset.revealReady = "true";

            revealObserver.observe(element);

        }

    });

}


// =========================================================
// 17. ANIMATED COUNTERS
// =========================================================

function animateCounters() {

    document.querySelectorAll("[data-counter]").forEach(counter => {

        if (counter.dataset.counted) return;

        counter.dataset.counted = "true";

        const target = Number(counter.dataset.counter);

        const start = performance.now();

        const duration = 1100;


        function step(now) {

            const progress = Math.min(
                (now - start) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 3);

            counter.textContent =
                `${Math.floor(target * eased)}+`;

            if (progress < 1) {

                requestAnimationFrame(step);

            }

        }

        requestAnimationFrame(step);

    });

}


// =========================================================
// 18. KEYBOARD SHORTCUT
// =========================================================

document.addEventListener("keydown", event => {

    if (event.altKey && event.key === "Home") {

        event.preventDefault();

        navigate("home");

        showToast("Welcome to Chishtiya Academy!");

    }

});


// =========================================================
// 19. OPENROUTER AI ASSISTANT
// =========================================================

(function setupAssistant() {

    const button = document.getElementById("robotButton");

    const chat = document.getElementById("robotChat");

    const close = document.getElementById("robotClose");

    const form = document.getElementById("robotForm");

    const input = document.getElementById("robotInput");

    const messages = document.getElementById("robotMessages");

    const note = document.getElementById("robotNote");

    const send = document.getElementById("robotSend");


    // Check that all required HTML elements exist

    if (
        !button ||
        !chat ||
        !close ||
        !form ||
        !input ||
        !messages ||
        !note ||
        !send
    ) {

        console.error("AI Assistant HTML elements are missing.");

        return;

    }


    // Store conversation history

    let conversation = [];


    // Open chat

    button.addEventListener("click", () => {

        chat.classList.toggle("open");

        if (chat.classList.contains("open")) {

            input.focus();

        }

    });


    // Close chat

    close.addEventListener("click", () => {

        chat.classList.remove("open");

    });


    // Display messages

    function addMessage(message, type) {

        const bubble = document.createElement("div");

        bubble.className =
            `robot-message ${type === "user" ? "robot-user" : "robot-bot"}`;

        // Safe text output

        bubble.textContent = message;

        messages.appendChild(bubble);

        messages.scrollTop = messages.scrollHeight;

    }


    // Loading state

    function setLoading(loading) {

        send.disabled = loading;

        input.disabled = loading;

        send.textContent = loading ? "..." : "➤";

        note.textContent = loading
            ? "AI is thinking..."
            : "Powered by OpenRouter";

    }


    // Submit message

    form.addEventListener("submit", async event => {

        event.preventDefault();

        const question = input.value.trim();

        if (!question || send.disabled) return;


        // Show user message

        addMessage(question, "user");


        // Save user message

        conversation.push({

            role: "user",

            content: question

        });


        input.value = "";

        setLoading(true);


        try {

            // Send conversation to backend

            const response = await fetch("/api/chat", {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    messages: conversation.slice(-12)

                })

            });


            const data = await response.json().catch(() => ({}));


            // Check server response

            if (!response.ok) {

                throw new Error(
                    data.error || `Server error: ${response.status}`
                );

            }


            if (
                typeof data.reply !== "string" ||
                !data.reply.trim()
            ) {

                throw new Error(
                    "The AI returned an empty response."
                );

            }


            // Save assistant response

            conversation.push({

                role: "assistant",

                content: data.reply

            });


            // Keep conversation limited

            conversation = conversation.slice(-12);


            // Display AI response

            addMessage(data.reply, "bot");


            note.textContent = "AI Assistant Online ✓";


        } catch (error) {

            // Remove failed user request from conversation

            conversation.pop();


            // Display actual error

            addMessage(

                error.message ||
                "Unable to connect to the AI assistant.",

                "bot"

            );


            note.textContent =
                "Connection Error · Check your server";

            console.error("AI Assistant Error:", error);

        } finally {

            setLoading(false);

            input.focus();

        }

    });

})();


// =========================================================
// 20. CONSOLE BRANDING
// =========================================================

console.log(
    "%c CHISHTIYA ACADEMY ",
    "background:#111d35;color:#f7d477;font-size:20px;font-weight:bold;padding:12px;"
);

console.log(
    "%c Learn. Build. Innovate. ",
    "color:#55c7ff;font-size:14px;font-weight:bold;"
);


// =========================================================
// 21. INITIAL WEBSITE RENDER
// =========================================================

renderPage(
    location.hash.slice(1) || "home",
    false
);

updateScrollUI();
