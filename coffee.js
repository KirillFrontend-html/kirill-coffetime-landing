// Menu toggle
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => nav.classList.toggle("active"));

// Modal
const modal = document.getElementById("modal");
const orderBtn = document.getElementById("orderBtn");
const closeModal = document.getElementById("closeModal");
orderBtn.onclick = () => modal.style.display="flex";
closeModal.onclick = () => modal.style.display="none";
window.onclick = e => { if(e.target===modal) modal.style.display="none"; };

// Form
const form = document.getElementById("contactForm");
form.addEventListener("submit", e => { e.preventDefault(); alert("Message sent successfully!"); });

// Scroll reveal
const revealEls = document.querySelectorAll(".reveal, .hero-content, .hero-image, .contact-left, .contact-right");
const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.85;
  revealEls.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if(top < triggerBottom){
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }
  });
};
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Hero stagger animation
window.addEventListener("load", ()=>{
  const heroContent = document.querySelector(".hero-content");
  const heroImage = document.querySelector(".hero-image img");
  setTimeout(()=>{ heroContent.style.opacity=1; heroContent.style.transform="translateY(0)"; }, 500);
  setTimeout(()=>{ heroImage.style.opacity=1; heroImage.style.transform="translateY(0)"; }, 1000);
});