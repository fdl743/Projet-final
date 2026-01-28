// Fonction pour afficher les projets
function viewProject(projectId) {
    const projectNames = {
        1: "Mini-jeu interactif JavaScript",
        2: "Portfolio dynamique",
        3: "Application météo"
    };
    
    alert(`Ouverture du projet : ${projectNames[projectId]}\n\nCe projet serait normalement affiché dans une nouvelle page ou une modale.`);
    
    // Pour une version plus avancée, vous pourriez utiliser :
    // window.open(`project-${projectId}.html`, '_blank');
}

// Gestion du formulaire de contact
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('firstname').value;
    const lastName = document.getElementById('lastname').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Validation simple
    if (!firstName || !lastName || !email || !message) {
        alert('Veuillez remplir tous les champs du formulaire.');
        return;
    }
    
    if (!email.includes('@')) {
        alert('Veuillez entrer une adresse email valide.');
        return;
    }
    
    // Simulation d'envoi
    alert(`Merci ${firstName} ${lastName} !\nVotre message a été envoyé avec succès.\nJe vous répondrai à l'adresse : ${email}`);
    
    // Réinitialisation du formulaire
    this.reset();
});

// Animation des barres de compétences au scroll
document.addEventListener('DOMContentLoaded', function() {
    // Navigation fluide
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Animation des compétences
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.width = entry.target.getAttribute('data-width');
            }
        });
    }, observerOptions);
    
    // Ajouter les attributs data-width
    document.querySelectorAll('.skill-level').forEach(skill => {
        const width = skill.style.width;
        skill.setAttribute('data-width', width);
        skill.style.width = '0%';
        
        observer.observe(skill);
    });
    
    // Effet de survol amélioré pour les cartes de projet
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    /* === JAVASCRIPT MINIMAL === */
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Fermer le menu en cliquant sur un lien
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        menuBtn.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Fermer le menu avec la touche Échap
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        menuBtn.classList.remove('active');
        navLinks.classList.remove('active');
    }
});
});