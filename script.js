// Crear corazones flotantes de fondo
function createFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    const heartCount = 20;

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 15 + 's';
        heart.style.animationDuration = (Math.random() * 10 + 10) + 's';

        // Variar el tamaño de los corazones
        const size = Math.random() * 20 + 10;
        heart.style.width = size + 'px';
        heart.style.height = size + 'px';

        container.appendChild(heart);
    }
}

// Observador de intersección para animaciones al hacer scroll
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observar todos los elementos con la clase animate-on-scroll
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// Modal de galería
function setupGalleryModal() {
    const modal = document.getElementById('photoModal');
    const modalImg = document.getElementById('modalImage');
    const closeBtn = document.querySelector('.modal-close');

    // Abrir modal al hacer clic en una imagen
    document.querySelectorAll('.gallery-image').forEach(image => {
        image.addEventListener('click', function () {
            const img = this.querySelector('img');
            modal.style.display = 'block';
            modalImg.src = img.src;
            document.body.style.overflow = 'hidden';
        });
    });

    // Cerrar modal
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Cerrar con tecla ESC
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
}

// Efecto parallax suave en el hero
function setupParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-content');

        if (hero) {
            const speed = 0.5;
            hero.style.transform = `translateY(${scrolled * speed}px)`;
            hero.style.opacity = 1 - (scrolled / 500);
        }
    });
}

// Efecto de hover en las tarjetas de razones
function setupCardEffects() {
    const cards = document.querySelectorAll('.reason-card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.background = 'linear-gradient(135deg, #fff 0%, #fff0f6 100%)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.background = '#ffffff';
        });
    });
}

// Animación de aparición progresiva para la galería
function setupGalleryAnimation() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
}

// Contador animado (opcional para estadísticas)
function animateNumbers(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = Math.round(target);
            clearInterval(timer);
        } else {
            element.textContent = Math.round(start);
        }
    }, 16);
}

// Efecto de cursor de corazón
function setupHeartCursor() {
    document.addEventListener('click', (e) => {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        heart.style.fontSize = '20px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.animation = 'floatUp 1s ease-out forwards';

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1000);
    });

    // Añadir animación CSS para el corazón flotante del click
    if (!document.getElementById('heartCursorStyle')) {
        const style = document.createElement('style');
        style.id = 'heartCursorStyle';
        style.textContent = `
            @keyframes floatUp {
                0% {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translateY(-100px) scale(0.5);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Cargar imágenes con efecto fade-in
function setupImageLoading() {
    const images = document.querySelectorAll('.gallery-image img');

    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease-in';

        if (img.complete) {
            img.style.opacity = '1';
        } else {
            img.addEventListener('load', function () {
                this.style.opacity = '1';
            });
        }
    });
}

// Función para añadir efecto de brillo en las tarjetas
function setupShineEffect() {
    const cards = document.querySelectorAll('.reason-card, .message-card, .timeline-content');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

// Smooth scroll para navegación
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Detectar si hay imágenes reales en assets/
function checkForRealImages() {
    const images = document.querySelectorAll('.gallery-image img');
    let realImagesCount = 0;

    images.forEach(img => {
        img.addEventListener('load', function () {
            if (!this.src.includes('placeholder')) {
                realImagesCount++;
            }
        });
    });

    // Si no hay imágenes reales, mostrar un mensaje útil en consola
    setTimeout(() => {
        if (realImagesCount === 0) {
            console.log('💝 Tip: Agrega tus fotos en la carpeta assets/ con los nombres photo1.jpg, photo2.jpg, etc.');
        }
    }, 1000);
}

// Función para crear confetti
function createConfetti() {
    const colors = ['#ff6b9d', '#ffc8dd', '#ffafcc', '#f67280', '#fa709a'];
    const confettiCount = 100;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 3500);
    }
}

// Función para manejar la respuesta de los botones
function setupQuestionButtons() {
    const yesButton = document.getElementById('yesButton');
    const noButton = document.getElementById('noButton');
    const responseMessage = document.getElementById('responseMessage');

    if (!yesButton || !noButton) return;

    let noClickCount = 0;
    const noMessages = [
        '¿Estás segura mi vida? 🥺',
        'Piénsalo bien compañerita... 💔',
        'Por favor mi amor, di que sí 🙏',
        '¿De verdad? Me rompes el corazón 😢',
        'Una última oportunidad mi vida... 💕',
        'Está bien, respeto tu decisión... pero te amo igual 💗'
    ];

    // Botón SI
    yesButton.addEventListener('click', function () {
        // Cambiar el mensaje
        responseMessage.textContent = '¡YAAAY! 🎉 ¡Eres mi San Valentín! Te amo tanto mi compañerita 💖';
        responseMessage.classList.add('show');

        // Crear confetti
        createConfetti();

        // Ocultar botones
        yesButton.style.display = 'none';
        noButton.style.display = 'none';

        // Cambiar el fondo del mensaje
        responseMessage.style.background = 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)';
        responseMessage.style.padding = '30px';
        responseMessage.style.borderRadius = '20px';
        responseMessage.style.color = '#fff';
        responseMessage.style.fontSize = '2.2rem';

        // Crear más corazones
        setTimeout(() => {
            createConfetti();
        }, 500);

        setTimeout(() => {
            createConfetti();
        }, 1000);

        console.log('💖 ¡Dijo que sí! ¡Es mi San Valentín! 💖');
    });

    // Botón NO (con efecto esquivo y mensajes)
    noButton.addEventListener('click', function (e) {
        e.preventDefault();

        if (noClickCount < noMessages.length) {
            responseMessage.textContent = noMessages[noClickCount];
            responseMessage.classList.add('show');
            noClickCount++;

            // Hacer el botón NO más pequeño cada vez
            const currentScale = 1 - (noClickCount * 0.1);
            if (currentScale > 0.3) {
                noButton.style.transform = `scale(${currentScale})`;
            }

            // Hacer el botón SI más grande cada vez
            const yesScale = 1 + (noClickCount * 0.15);
            yesButton.style.transform = `scale(${yesScale})`;

            // Mover el botón NO a una posición aleatoria en dispositivos grandes
            if (window.innerWidth > 768 && noClickCount < 4) {
                const container = noButton.parentElement;
                const containerRect = container.getBoundingClientRect();
                const buttonRect = noButton.getBoundingClientRect();

                const maxX = containerRect.width - buttonRect.width - 100;
                const maxY = 100;

                const randomX = Math.random() * maxX - (maxX / 2);
                const randomY = Math.random() * maxY - (maxY / 2);

                noButton.style.position = 'relative';
                noButton.style.left = randomX + 'px';
                noButton.style.top = randomY + 'px';
            }

            // Si llegó al último mensaje, ocultar el botón NO
            if (noClickCount >= noMessages.length) {
                setTimeout(() => {
                    noButton.style.opacity = '0';
                    setTimeout(() => {
                        noButton.style.display = 'none';
                        responseMessage.textContent = '¿Me das otra oportunidad mi vida? 🥺💕';
                    }, 500);
                }, 2000);
            }
        }
    });

    // Efecto de que el botón NO "huye" del cursor en hover
    noButton.addEventListener('mouseenter', function () {
        if (noClickCount >= 2 && window.innerWidth > 768) {
            const randomX = (Math.random() - 0.5) * 200;
            const randomY = (Math.random() - 0.5) * 100;

            noButton.style.position = 'relative';
            noButton.style.transition = 'all 0.3s ease';
            noButton.style.left = randomX + 'px';
            noButton.style.top = randomY + 'px';
        }
    });
}

// Inicializar todas las funciones cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    setupScrollAnimations();
    setupGalleryModal();
    setupParallax();
    setupCardEffects();
    setupGalleryAnimation();
    setupHeartCursor();
    setupImageLoading();
    setupShineEffect();
    setupSmoothScroll();
    checkForRealImages();
    setupQuestionButtons();

    console.log('❤️ Página de San Valentín cargada con amor ❤️');
});

// Añadir efecto de partículas al hacer scroll
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Detectar dirección del scroll
    if (scrollTop > lastScrollTop) {
        // Scroll hacia abajo
    } else {
        // Scroll hacia arriba
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, false);

// Prevenir errores de carga de imágenes
window.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG') {
        console.log('Imagen no encontrada:', e.target.src);
    }
}, true);
