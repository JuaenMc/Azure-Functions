// Atualiza link ativo ao rolar ou clicar
document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('section');
  
    // Função para destacar link conforme seção visível
    function setActiveLink() {
      let currentSection = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (pageYOffset >= sectionTop) {
          currentSection = section.getAttribute('id');
        }
      });
  
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === currentSection) {
          link.classList.add('active');
        }
      });
    }
  
    // Escuta rolagem
    window.addEventListener('scroll', setActiveLink);
  
    // Escuta cliques nos links
    navLinks.forEach(link => {
      link.addEventListener('click', function (e) {
        navLinks.forEach(a => a.classList.remove('active'));
        this.classList.add('active');
      });
    });
  
    // Inicializa ao carregar
    setActiveLink();
  });