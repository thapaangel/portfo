function toggleMenu() {
  document.getElementById("menu").classList.toggle("show");
}

// Smooth scrolling
document.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', function(e) {
    if (this.hash !== "") {
      e.preventDefault();
      document.querySelector(this.hash).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});