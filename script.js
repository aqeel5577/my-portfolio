
// All Projects Data
const projects = [
    {
        title: "Business Intelligence Dashboard",
        image: "project1.jpg",
        description: "A responsive Business Intelligence Dashboard that displays important business data, KPIs, charts, and analytics in an interactive interface.",
        liveDemo: "https://aqeel5577.github.io/BusinessIntelligenceDashboard/",
        github: "https://github.com/aqeel5577/BusinessIntelligenceDashboard"
    },
    {
        title: "Calculator App",
        image: "project2.jpg",
        description: "A simple and responsive Calculator App that performs basic mathematical operations with an easy-to-use interface.",
        liveDemo: "https://aqeel5577.github.io/calculater/",
        github: "https://github.com/aqeel5577/calculater.git"
    },
    {
        title: "Interactive SaaS Landing Page & Product Experience Platform",
        image: "project3.jpg",
        description: "An interactive SaaS landing page designed with a modern user interface to present product features and improve user experience.",
        liveDemo: "https://aqeel5577.github.io/internship-project-task3/",
        github: "https://github.com/aqeel5577/internship-project-task3.git"
    },
    {
        title: "Amazon Project",
        image: "project4.jpg",
        description: "An Amazon-inspired frontend project featuring an e-commerce layout and product presentation.",
        liveDemo: "https://aqeel5577.github.io/amazon-project/",
        github: "https://github.com/aqeel5577/amazon-project"
    },
    {
        title: "SaaS Product Landing Page & Customer Onboarding Portal",
        image: "project5.jpg",
        description: "A modern SaaS product landing page with a customer-focused interface and onboarding experience.",
        // liveDemo: "https://aqeel5577.github.io/internship-project/",
        github: "https://github.com/aqeel5577/internship-project"
    }
];

// Get HTML Elements
const modal = document.getElementById("projectModal");
const closeModal = document.getElementById("closeModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const liveDemo = document.getElementById("liveDemo");
const githubLink = document.getElementById("githubLink");

// Open Popup When Project Is Clicked
document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
        const projectIndex = Number(card.dataset.project);
        const project = projects[projectIndex];

        if (!project || !modal) return;

        modalImage.src = project.image;
        modalImage.alt = project.title;
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;
        liveDemo.href = project.liveDemo;
        githubLink.href = project.github;

        modal.style.display = "flex";
    });
});

// Close Popup
closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

// Close Popup When Clicking Outside
modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

// Close Popup With Escape Key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        modal.style.display = "none";
    }
});
