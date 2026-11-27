'use strict';

//Opening or closing side bar

const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }

const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

sidebarBtn.addEventListener("click", function() {elementToggleFunc(sidebar); })

// Portfolio filter by technology

const filterItems = document.querySelectorAll('[data-filter-item]');

// Variable para filtrado por tecnología
let activeTechFilter = 'all';

// Aplicar filtro de tecnología
function applyFilters() {
    for(let i = 0; i < filterItems.length; i++) {
        const itemTech = filterItems[i].dataset.tech ? filterItems[i].dataset.tech.toLowerCase() : '';
        
        // Verificar filtro de tecnología
        const techMatch = activeTechFilter === 'all' || 
                         itemTech.includes(activeTechFilter.toLowerCase());
        
        // Mostrar solo si el filtro coincide
        if (techMatch) {
            filterItems[i].classList.add('active');
        } else {
            filterItems[i].classList.remove('active');
        }
    }
}

// Filtros de categoría removidos - ahora solo se usa filtro por tecnología

// Enabling Contact Form

const form = document.querySelector('[data-form]');
const formInputs = document.querySelectorAll('[data-form-input]');
const formBtn = document.querySelector('[data-form-btn]');

for(let i = 0; i < formInputs.length; i++) {
    formInputs[i].addEventListener('input', function () {
        if(form.checkValidity()) {
            formBtn.removeAttribute('disabled');
        } else { 
            formBtn.setAttribute('disabled', '');
        }
    })
}

// Enabling Page Navigation 

const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

for(let i = 0; i < navigationLinks.length; i++) {
    navigationLinks[i].addEventListener('click', function() {
        
        for(let i = 0; i < pages.length; i++) {
            if(this.innerHTML.toLowerCase() == pages[i].dataset.page) {
                pages[i].classList.add('active');
                navigationLinks[i].classList.add('active');
                window.scrollTo(0, 0);
            } else {
                pages[i].classList.remove('active');
                navigationLinks[i]. classList.remove('active');
            }
        }
    });
}

// Project Modal Functionality

const modal = document.querySelector('[data-modal]');
const modalOverlay = document.querySelector('[data-modal-overlay]');
const modalCloseBtn = document.querySelector('[data-modal-close]');
const modalTitle = document.querySelector('[data-modal-title]');
const modalCategory = document.querySelector('[data-modal-category]');
const modalDescription = document.querySelector('[data-modal-description]');
const modalTechContainer = document.querySelector('[data-modal-tech]');
const galleryContainer = document.querySelector('[data-gallery-container]');
const prevBtn = document.querySelector('[data-gallery-prev]');
const nextBtn = document.querySelector('[data-gallery-next]');

let currentImageIndex = 0;
let projectImages = [];

// Abrir modal al hacer click en un proyecto
const projectModalLinks = document.querySelectorAll('[data-project-modal]');

projectModalLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Obtener datos del proyecto
        const title = this.dataset.projectTitle;
        const category = this.dataset.projectCategory;
        const description = this.dataset.projectDescription;
        const images = JSON.parse(this.dataset.projectImages);
        const tech = this.dataset.projectTech;
        
        // Actualizar contenido del modal
        modalTitle.textContent = title;
        modalCategory.textContent = category;
        modalDescription.textContent = description;
        projectImages = images;
        currentImageIndex = 0;
        
        // Mostrar tecnologías
        if (tech) {
            const techArray = tech.split(', ');
            modalTechContainer.innerHTML = '';
            techArray.forEach(techName => {
                const tag = document.createElement('span');
                tag.className = 'tech-tag';
                tag.innerHTML = `<ion-icon name="code-slash-outline"></ion-icon>${techName}`;
                modalTechContainer.appendChild(tag);
            });
        }
        
        // Cargar imágenes en la galería
        loadGalleryImages();
        updateGalleryButtons();
        
        // Mostrar modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Cerrar modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

modalCloseBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

// Cerrar con tecla ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// Cargar imágenes en la galería
function loadGalleryImages() {
    galleryContainer.innerHTML = '';
    projectImages.forEach((imgSrc, index) => {
        const img = document.createElement('img');
        img.src = imgSrc;
        img.alt = `Imagen del proyecto ${index + 1}`;
        img.loading = 'lazy';
        galleryContainer.appendChild(img);
    });
    updateGalleryPosition();
}

// Navegar a la imagen anterior
prevBtn.addEventListener('click', function() {
    if (currentImageIndex > 0) {
        currentImageIndex--;
        updateGalleryPosition();
        updateGalleryButtons();
    }
});

// Navegar a la siguiente imagen
nextBtn.addEventListener('click', function() {
    if (currentImageIndex < projectImages.length - 1) {
        currentImageIndex++;
        updateGalleryPosition();
        updateGalleryButtons();
    }
});

// Actualizar posición de la galería
function updateGalleryPosition() {
    const offset = -currentImageIndex * 100;
    galleryContainer.style.transform = `translateX(${offset}%)`;
}

// Actualizar visibilidad de botones de navegación
function updateGalleryButtons() {
    if (projectImages.length <= 1) {
        prevBtn.classList.add('hidden');
        nextBtn.classList.add('hidden');
    } else {
        prevBtn.classList.toggle('hidden', currentImageIndex === 0);
        nextBtn.classList.toggle('hidden', currentImageIndex === projectImages.length - 1);
    }
}

// Technology Filter Functionality
const techFilterBtns = document.querySelectorAll('[data-tech-filter]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let flightRun = 0;

// Vuela un clon del icono del filtro hasta cada card que usa esa tecnologia.
function flyIconToCards(button, cards, run) {
    if (reduceMotion.matches || window.innerWidth < 768) return;

    const icon = button.querySelector('ion-icon');
    if (!icon || !cards.length) return;

    const from = icon.getBoundingClientRect();

    cards.forEach(function(card, i) {
        const figure = card.querySelector('.project-img');
        if (!figure) return;
        const target = figure.getBoundingClientRect();

        const clone = icon.cloneNode(true);
        clone.className = 'tech-flight';
        clone.style.left = from.left + 'px';
        clone.style.top = from.top + 'px';
        clone.style.width = from.width + 'px';
        clone.style.height = from.height + 'px';
        document.body.appendChild(clone);

        const dx = target.right - 26 - from.left;
        const dy = target.top + 26 - from.top;

        const anim = clone.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: 'translate(' + dx * .5 + 'px, ' + (dy * .35 - 40) + 'px) scale(1.25)', opacity: 1, offset: .55 },
            { transform: 'translate(' + dx + 'px, ' + dy + 'px) scale(.9)', opacity: 1 },
            { transform: 'translate(' + dx + 'px, ' + dy + 'px) scale(.4)', opacity: 0 }
        ], {
            duration: 620,
            delay: i * 130,
            easing: 'cubic-bezier(.3, .7, .2, 1)',
            fill: 'both'
        });

        anim.finished.then(function() {
            clone.remove();
            if (run !== flightRun) return;
            card.classList.add('tech-hit');
            setTimeout(function() { card.classList.remove('tech-hit'); }, 450);
        }).catch(function() { clone.remove(); });
    });
}

// Filtrado por tecnología
techFilterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        // Remover clase active de todos los botones
        techFilterBtns.forEach(b => b.classList.remove('active'));
        
        // Agregar clase active al botón clickeado
        this.classList.add('active');
        
        // Obtener tecnología seleccionada
        activeTechFilter = this.dataset.techFilter;

        // Cancela vuelos y arranques pendientes de un clic anterior
        flightRun++;
        document.querySelectorAll('.tech-flight').forEach(el => el.remove());

        // Aplicar filtros
        applyFilters();

        if (activeTechFilter === 'all') return;

        const run = flightRun;
        // Las cards entran con scaleUp (.25s): medir despues para apuntar al rect final
        setTimeout(function() {
            if (run !== flightRun) return;
            const cards = [...filterItems].filter(el =>
                el.classList.contains('active') &&
                (el.dataset.tech || '').toLowerCase().includes(activeTechFilter.toLowerCase()));

            flyIconToCards(btn, cards.slice(0, 6), run);
        }, 300);
    });
});

//formulario de contacto

const btn = document.getElementById('boton');

document.getElementById('form')
.addEventListener('submit', function(event) {
event.preventDefault();

btn.value = 'Enviando...';

const serviceID = 'default_service';
const templateID = 'template_rcdb2ut';

emailjs.sendForm(serviceID, templateID, this)
.then(() => {
btn.value = 'Enviar mensaje →';
alert('Enviado!');
}, (err) => {
btn.value = 'Enviar mensaje →';
alert(JSON.stringify(err));
});
});