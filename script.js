// ===== Your projects: edit text here =====
// Screenshot for each card: images/<image>
const projects = [
  {"repo": "AI-Chatbot-with-RAG", "name": "AI Chatbot with RAG", "image": "chatbot.png", "text": "Ask questions about your own PDF, TXT and DOCX files. Answers come from retrieved passages with source citations and hallucination guards.", "tech": ["Python", "Streamlit", "LangChain", "FAISS", "LLM APIs"]},
  {"repo": "Blinkit-Sales-Analytics-Dashboard", "name": "Blinkit Sales Analytics Dashboard", "image": "blinkit.png", "text": "An interactive Power BI dashboard analyzing sales performance, outlet efficiency, customer ratings and product trends.", "tech": ["Power BI", "Power Query", "DAX", "Data Modeling"]},
  {"repo": "A-B-Testing-Framework-with-Statistical-Rigor", "name": "A/B Testing Framework", "image": "ab-testing.png", "text": "Evaluates an e-commerce checkout experiment on synthetic data using hypothesis tests, Bayesian analysis and power analysis.", "tech": ["Python", "NumPy", "SciPy", "Matplotlib"]},
  {"repo": "Project-Management-System", "name": "Project Management System", "image": "project-management.png", "text": "A web app with a dashboard for organizing projects, tasks and team members.", "tech": ["React", "Redux", "Tailwind CSS", "Vite"]},
  {"repo": "Sign-language-detection", "name": "Sign Language Detection", "image": "sign-language.png", "text": "A sign language classification model built and compared using IBM watsonx.ai AutoAI.", "tech": ["Python", "IBM watsonx.ai", "AutoAI"]},
  {"repo": "SpyAgent", "name": "SpyAgent", "image": "spyagent.png", "text": "A multithreaded system that extracts intelligence from log files with regex, then saves pickle data and a ZIP report.", "tech": ["Python", "Threading", "Regex", "Pickle", "ZIP"]},
  {"repo": "Employee-Asset-Management-System", "name": "Employee Asset Management System", "image": "employee-asset.png", "text": "A console-based Java application for employee records and asset allocation, using OOP and custom exceptions.", "tech": ["Java", "OOP", "Exception Handling"]}
];

document.getElementById("project-list").innerHTML = projects.map(p => {
  const url = "https://github.com/koruproluammu/" + p.repo;
  return `
  <article class="project reveal">
    <a class="shot" href="${url}" target="_blank" rel="noopener">
      <span>${p.name}</span>
      <img src="images/${p.image}" alt="${p.name} preview" onerror="this.remove()">
    </a>
    <div class="info">
      <p class="mono">Featured Project</p>
      <h4>${p.name}</h4>
      <p class="desc">${p.text}</p>
      <ul class="tags">${p.tech.map(t => `<li>${t}</li>`).join("")}</ul>
      <a class="btn small" href="${url}" target="_blank" rel="noopener">View Project</a>
    </div>
  </article>`;
}).join("");

// Fade sections in while scrolling
const observer = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("show"); observer.unobserve(e.target); }
}), { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Mobile menu
const nav = document.querySelector("nav");
document.querySelector(".menu-btn").onclick = () => nav.classList.toggle("open");
nav.onclick = () => nav.classList.remove("open");

// Contact form opens the visitor's email app
document.getElementById("contact-form").onsubmit = e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value;
  location.href = "mailto:amruthakoruprolu56@gmail.com?subject=" +
    encodeURIComponent("Portfolio message from " + v("name")) +
    "&body=" + encodeURIComponent(v("message") + "\n\nReply to: " + v("email"));
};
