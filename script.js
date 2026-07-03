// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', () => {
    
    // --- Funcionalidade 1: Menu Responsivo ---
    const btnMobile = document.getElementById('btn-mobile');
    const menu = document.getElementById('menu');

    if (btnMobile && menu) {
        btnMobile.addEventListener('click', toggleMenu);
        btnMobile.addEventListener('touchstart', toggleMenu);
    }

    function toggleMenu(event) {
        if (event.type === 'touchstart') {
            event.preventDefault(); // Evita o duplo clique (click e touch) no mobile
        }
        menu.classList.toggle('active');
        const active = menu.classList.contains('active');
        
        // Acessibilidade
        btnMobile.setAttribute('aria-expanded', active);
        if (active) {
            btnMobile.setAttribute('aria-label', 'Fechar Menu');
        } else {
            btnMobile.setAttribute('aria-label', 'Abrir Menu');
        }
    }

    // --- Funcionalidade 2: Scroll Suave para links internos ---
    // Seleciona links apenas na página inicial (onde os IDs existem)
    const isIndex = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');
    
    if (isIndex) {
        const menuLinks = document.querySelectorAll('#menu a[href^="#"]');

        menuLinks.forEach(link => {
            link.addEventListener('click', function (e) {
                e.preventDefault(); 
                
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const cabecalhoAltura = document.querySelector('.cabecalho').offsetHeight;
                    const offsetTop = targetSection.getBoundingClientRect().top + window.scrollY - cabecalhoAltura;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });

                    if (menu.classList.contains('active')) {
                        menu.classList.remove('active');
                        btnMobile.setAttribute('aria-expanded', 'false');
                        btnMobile.setAttribute('aria-label', 'Abrir Menu');
                    }
                }
            });
        });
    }

    // --- Funcionalidade 3: Botão "Voltar ao topo" ---
    const btnTopo = document.getElementById('btn-topo');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            btnTopo.style.display = 'block';
        } else {
            btnTopo.style.display = 'none';
        }
    });

    if (btnTopo) {
        btnTopo.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
