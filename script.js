document.addEventListener('DOMContentLoaded', function () {
    // --- Datos de las Viñas ---
    const vineyards = [
        {
            id: 1,
            name: "Viña El Ensueño",
            valley: "maipo",
            coords: [-33.6874, -70.5733],
            services: ["tour", "degustacion"],
            features: { organic: true, familyFriendly: true, petFriendly: false },
            image: "imagenes/viña-ensueño.jpg",
            description: "Pequeña viña familiar con más de 100 años de tradición, especializada en Cabernet Sauvignon de alta gama.",
            details: {
                history: "Fundada en 1920 por inmigrantes italianos, nuestra viña ha pasado de generación en generación, manteniendo las técnicas artesanales que nos caracterizan. Cada botella es un tributo a nuestro abuelo, Giovanni.",
                wines: "Cabernet Sauvignon Reserva, Carménère Gran Reserva, Ensamblaje 'Sueño del Fundador'.",
                tour: { title: "Tour Tradición Familiar", price: "CLP $25,000 p/p", schedule: "Lunes a Sábado. 10:00, 12:00, 15:00 hrs.", includes: "Recorrido por viñedos y bodega, degustación de 3 vinos premium, tabla de quesos locales.", languages: "Español, Inglés." },
                accessibility: "Acceso parcial para sillas de ruedas. Se recomienda contactar para más detalles.",
                gettingThere: "Se recomienda vehículo particular. A 30 min del centro de Pirque. Estacionamiento disponible.",
                images: [ "imagenes/viña-ensueño.jpg"],
                testimonials: [ { author: "Ana C.", text: "¡Una experiencia increíble! El tour fue muy personal y el vino, espectacular. Se nota la pasión de la familia." }, { author: "Robert Smith", text: "The best small winery tour I've done in Chile. The Carmenere was unforgettable. Highly recommended." } ]
            }
        },
        {
            id: 2,
            name: "Viña Luna Clara",
            valley: "casablanca",
            coords: [-33.3185, -71.4239],
            services: ["tour", "degustacion", "restaurante"],
            features: { organic: false, familyFriendly: true, petFriendly: true },
            image: "imagenes/viña-luna-clara.jpg",
            description: "Especialistas en vinos de clima frío. Disfruta de nuestros frescos Sauvignon Blanc y Pinot Noir con vista al valle.",
            details: {
                history: "Nacimos en 2005 con el sueño de producir vinos que expresaran la frescura del Valle de Casablanca. Nuestra filosofía es la mínima intervención, dejando que la uva hable por sí misma.",
                wines: "Sauvignon Blanc, Pinot Noir, Chardonnay sin madera.",
                tour: { title: "Experiencia Costera", price: "CLP $30,000 p/p", schedule: "Martes a Domingo. 11:00, 13:00 hrs.", includes: "Recorrido, degustación de 4 vinos, maridaje con productos del mar en nuestro restaurante.", languages: "Español, Inglés, Portugués." },
                accessibility: "Totalmente accesible para sillas de ruedas.",
                gettingThere: "Fácil acceso desde Ruta 68. Amplio estacionamiento.",
                images: [ "imagenes/viña-luna-clara.jpg" ],
                testimonials: [ { author: "Mariana V.", text: "El restaurante es de primer nivel y el maridaje perfecto. El Sauvignon Blanc es el mejor que he probado." }, { author: "Ben Carter", text: "A must-visit in Casablanca. The views are stunning and the staff is incredibly friendly. And our dog loved it!" } ]
            }
        },
        {
            id: 3,
            name: "Viña Alyan",
            valley: "maipo",
            coords: [-33.7295, -70.5985],
            services: ["tour", "degustacion", "alojamiento"],
            features: { organic: false, familyFriendly: false, petFriendly: false },
            image: "imagenes/viña-alyan.jpg",
            description: "Una experiencia enológica y de relajo al atardecer, famosa por sus tours familiares y su impresionante puesta de sol.",
            details: {
                history: "Alyan Sunset es una viña familiar creada por dos primos que decidieron dejarlo todo para cumplir su sueño. Ofrecen una experiencia única y personalizada.",
                wines: "Cabernet Sauvignon, Carménère, Syrah, Sauvignon Blanc.",
                tour: { title: "Tour Puesta de Sol", price: "CLP $40,000 p/p", schedule: "Solo con reserva, tours al atardecer.", includes: "Recorrido, degustación ilimitada de vinos, gran tabla de quesos y carnes, y la mejor vista del atardecer.", languages: "Español, Inglés." },
                accessibility: "Limitada. Contactar previamente.",
                gettingThere: "Ubicada en Pirque, se recomienda llegar en vehículo particular o transfer.",
                images: ["imagenes/viña-alyan.jpg"],
                testimonials: [{author: "Javier R.", text: "El mejor tour de vinos que he hecho. No es una degustación, es una fiesta con amigos. Totalmente recomendado."}, {author: "Emily White", text: "The sunset tour is simply magical. The hosts are wonderful and the wine is delicious. A true hidden gem."}]
            }
        },
        {
            id: 4,
            name: "Viña Pérez Cruz",
            valley: "maipo",
            coords: [-33.7912, -70.6125],
            services: ["tour", "degustacion"],
            features: { organic: true, familyFriendly: true, petFriendly: false },
            image: "imagenes/viña-perez-cruz.jpg",
            description: "Bodega de arquitectura única y vinos de alta gama enfocados en expresar el terroir del Maipo Alto.",
            details: {
                history: "Viña Pérez Cruz es un proyecto familiar especializado en tintos del Maipo Alto. Su bodega, construida con madera nativa, ha ganado premios de arquitectura.",
                wines: "Cabernet Sauvignon Reserva, Carménère, Syrah, Cot (Malbec).",
                tour: { title: "Tour Arquitectura y Vino", price: "CLP $35,000 p/p", schedule: "Lunes a Domingo, varios horarios.", includes: "Recorrido por la bodega, viñedos, y degustación de 4 vinos de la línea Reserva.", languages: "Español, Inglés." },
                accessibility: "Totalmente accesible.",
                gettingThere: "En Huelquén, Paine. Fácil acceso desde la Ruta 5 Sur.",
                images: ["imagenes/viña-perez-cruz.jpg"],
                testimonials: [{author: "Carlos G.", text: "La arquitectura de la bodega te deja sin palabras. Los vinos están a la altura, de una calidad excepcional."}, {author: "Sarah Johnson", text: "A beautiful winery with a focus on sustainability. The tasting was very professional and the wines were superb."}]
            }
        },
        {
            id: 5,
            name: "Viña Odfjell",
            valley: "maipo",
            coords: [-33.5684, -70.8351],
            services: ["tour", "degustacion"],
            features: { organic: true, petFriendly: false, familyFriendly: false },
            image: "imagenes/viña-odfjell.jpg",
            description: "Una viña pionera en la agricultura orgánica y biodinámica en Chile, con una bodega gravitacional única y caballos fiordos noruegos.",
            details: {
                history: "La historia comienza con el armador noruego Dan Odfjell, quien se enamoró del valle. La viña es un reflejo de su pasión por la naturaleza y la sustentabilidad.",
                wines: "Carignan, Syrah, Carménère, Cabernet Franc.",
                tour: { title: "Tour Fiordos y Vinos", price: "CLP $38,000 p/p", schedule: "Martes a Sábado.", includes: "Recorrido por viñedos orgánicos, bodega gravitacional, encuentro con los caballos fiordos y degustación de 5 vinos.", languages: "Español, Inglés." },
                accessibility: "Accesible.",
                gettingThere: "Ubicada en Padre Hurtado, a minutos de Santiago.",
                images: ["imagenes/viña-odfjell.jpg"],
                testimonials: [{author: "Francisca A.", text: "Un tour diferente y fascinante. Aprender sobre biodinámica y ver los caballos fiordos fue increíble. ¡Y los vinos son extraordinarios!"}, {author: "David Chen", text: "Truly unique. The commitment to organic and biodynamic principles is inspiring. The Carignan is a must-try."}]
            }
        },
        {
            id: 6,
            name: "Viña Laurent",
            valley: "maipo",
            coords: [-33.5011, -70.7852],
            services: ["degustacion"],
            features: { organic: false, petFriendly: true, familyFriendly: false },
            image: "imagenes/viña-laurent.jpg",
            description: "La viña de autor más pequeña de Chile. Degustaciones privadas y personalizadas con el propio enólogo.",
            details: {
                history: "Damien Laurent es un enólogo francés que produce vinos a escala humana. Su filosofía es la mínima intervención para obtener la máxima expresión del terroir.",
                wines: "Cabernet Sauvignon, Carménère, Petit Verdot.",
                tour: { title: "Degustación con el Enólogo", price: "CLP $50,000 p/p", schedule: "Solo con reserva directa.", includes: "Degustación privada de todo el portafolio, incluyendo vinos en proceso, dirigida por Damien Laurent.", languages: "Español, Inglés, Francés." },
                accessibility: "No accesible para sillas de ruedas.",
                gettingThere: "En el corazón de Maipú. Se recomienda coordinar el acceso al reservar.",
                images: ["imagenes/viña-laurent.jpg"],
                testimonials: [{author: "Andrea M.", text: "No es un tour, es una clase magistral con un apasionado del vino. La mejor experiencia para quienes quieren aprender de verdad."}, {author: "Peter L.", text: "An unforgettable, intimate experience. Talking to the winemaker himself is a privilege. The wines are pure elegance."}]
            }
        },
        {
            id: 7,
            name: "Viña Miraflores",
            valley: "maipo",
            coords: [-33.7547, -70.9792],
            services: ["tour", "degustacion", "restaurante"],
            features: { organic: false, familyFriendly: true, petFriendly: true },
            image: "imagenes/viña-miraflores.jpg",
            description: "Una casona patrimonial del siglo XIX y un parque centenario son el escenario para vinos tradicionales y gastronomía local.",
            details: {
                history: "La Casona Miraflores es un monumento histórico. La viña busca rescatar la tradición vitivinícola de la zona de Talagante, ofreciendo un viaje en el tiempo.",
                wines: "País, Moscatel, Cabernet Sauvignon.",
                tour: { title: "Tour Histórico y Gastronómico", price: "CLP $32,000 p/p", schedule: "Fines de semana y festivos.", includes: "Recorrido por la casona y parque, degustación de 3 vinos y almuerzo campestre en el restaurante.", languages: "Español." },
                accessibility: "Parcialmente accesible. Casona con escalones.",
                gettingThere: "Ubicada en Talagante. Amplio estacionamiento.",
                images: ["imagenes/viña-miraflores.jpg"],
                testimonials: [{author: "Familia Rojas", text: "Un paseo precioso para hacer en familia. Los niños felices en el parque y nosotros disfrutando del vino y la comida."}, {author: "Isabel S.", text: "Un lugar con mucha historia y encanto. El vino País es una grata sorpresa. Muy auténtico todo."}]
            }
        },
        {
            id: 8,
            name: "William Fevre Chile",
            valley: "maipo",
            coords: [-33.7668, -70.5701],
            services: ["tour", "degustacion"],
            features: { organic: true, familyFriendly: false, petFriendly: false },
            image: "imagenes/viña-william-fevre.jpg",
            description: "La expresión del terroir de Maipo Alto a través de la experiencia de una prestigiosa casa de Chablis, Francia.",
            details: {
                history: "William Fevre, reconocido productor de Chablis, eligió los suelos de Maipo Alto para desarrollar vinos de alta gama con un sello de elegancia y mineralidad.",
                wines: "Chardonnay, Cabernet Sauvignon, Pinot Noir.",
                tour: { title: "Degustación de Terroir", price: "CLP $45,000 p/p", schedule: "Lunes a Viernes, con reserva.", includes: "Recorrido técnico, visita a viñedos experimentales y degustación comparativa de vinos de diferentes parcelas.", languages: "Español, Inglés, Francés." },
                accessibility: "Accesible.",
                gettingThere: "En San Juan de Pirque, acceso por camino privado.",
                images: ["imagenes/viña-william-fevre.jpg"],
                testimonials: [{author: "Eduardo F.", text: "Para los amantes del vino que buscan complejidad y elegancia. Un tour muy educativo y vinos de clase mundial."}, {author: "Katherine D.", text: "A fantastic technical tour. You can really understand the concept of terroir here. The Chardonnay is world-class."}]
            }
        }
    ];

    const valleyNames = {
        maipo: 'Valle del Maipo',
        casablanca: 'Valle de Casablanca',
        colchagua: 'Valle de Colchagua'
    };
    const serviceNames = {
        tour: 'Tour guiado',
        degustacion: 'Degustación',
        restaurante: 'Restaurante',
        alojamiento: 'Alojamiento'
    };
    const featureKeys = {
        'pet-friendly': 'petFriendly',
        organic: 'organic',
        'family-friendly': 'familyFriendly'
    };

    const catalog = document.getElementById('vineyard-catalog');
    const vineyardList = document.getElementById('vineyard-list');
    const searchInput = document.getElementById('searchInput');
    const valleyFilter = document.getElementById('valleyFilter');
    const serviceFilter = document.getElementById('serviceFilter');
    const languageFilter = document.getElementById('languageFilter');
    const featureFilter = document.getElementById('featureFilter');
    const selects = [valleyFilter, serviceFilter, languageFilter, featureFilter];
    const resultCount = document.getElementById('result-count');
    const noResults = document.getElementById('no-results');
    const modal = document.getElementById('vineyard-modal');
    const modalContent = document.getElementById('modal-content');
    const menuButton = document.getElementById('mobile-menu-button');
    const navigation = document.getElementById('site-nav');
    const mapElement = document.getElementById('main-map');
    const mapStatus = document.getElementById('map-status');
    const missionMaps = document.getElementById('mission-maps');
    const defaultCenter = { lat: -33.6, lng: -70.9 };
    const defaultZoom = 8;
    let map;

    function searchKey(value) {
        return value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('es-CL').trim();
    }

    function findVineyards() {
        const name = searchKey(searchInput.value);
        const [valley, service, language, feature] = selects.map(select => select.value);

        return vineyards.filter(vineyard =>
            searchKey(vineyard.name).includes(name) &&
            (valley === 'all' || vineyard.valley === valley) &&
            (service === 'all' || vineyard.services.includes(service)) &&
            (language === 'all' || (vineyard.details.tour?.languages || '')
                .toLocaleLowerCase('es-CL').split(/[,\.]/).map(value => value.trim()).includes(language)) &&
            (feature === 'all' || vineyard.features[featureKeys[feature]])
        );
    }

    function directionsLink(vineyard, label, className = '') {
        const url = new URL('https://www.google.com/maps/dir/');
        url.searchParams.set('api', '1');
        url.searchParams.set('destination', vineyard.coords.join(','));

        const link = document.createElement('a');
        link.href = url.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = className;
        link.textContent = label;
        link.setAttribute('aria-label', `${label} para ${vineyard.name} (se abre en una pestaña nueva)`);
        return link;
    }

    function detailsButton(vineyard, className) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = className;
        button.textContent = 'Ver ficha';
        button.setAttribute('aria-label', `Ver ficha de ${vineyard.name}`);
        button.addEventListener('click', () => openModal(vineyard));
        return button;
    }

    function hideBrokenImage(image) {
        image.addEventListener('error', () => { image.hidden = true; }, { once: true });
    }

    function renderVineyards(results) {
        resultCount.textContent = results.length === 1 ? '1 viña encontrada' : `${results.length} viñas encontradas`;
        noResults.hidden = results.length !== 0;

        const cards = results.map(vineyard => {
            const card = document.createElement('article');
            card.className = 'vineyard-card';
            const services = vineyard.services.map(service => `<li>${serviceNames[service]}</li>`).join('');
            card.innerHTML = `
                <img src="${vineyard.image}" alt="" loading="lazy" decoding="async">
                <div class="card-body">
                    <p class="card-valley">${valleyNames[vineyard.valley]}</p>
                    <h3>${vineyard.name}</h3>
                    <p>${vineyard.description}</p>
                    <ul class="tags" aria-label="Servicios">${services}</ul>
                </div>
                <div class="card-actions"></div>
            `;
            hideBrokenImage(card.querySelector('img'));
            card.querySelector('.card-actions').append(
                detailsButton(vineyard, 'button'),
                directionsLink(vineyard, 'Cómo llegar', 'button button-outline')
            );
            return card;
        });
        vineyardList.replaceChildren(...cards);
    }

    function openModal(vineyard) {
        const { details } = vineyard;
        const testimonials = details.testimonials.map(testimonial => `
            <blockquote>
                <p>«${testimonial.text}»</p>
                <footer>${testimonial.author}</footer>
            </blockquote>
        `).join('');
        modalContent.innerHTML = `
            <img class="dialog-image" src="${details.images[0]}" alt="Vista de ${vineyard.name}">
            <div class="dialog-body">
                <div>
                    <p class="card-valley">${valleyNames[vineyard.valley]}</p>
                    <h2 id="vineyard-title">${vineyard.name}</h2>
                </div>
                <section>
                    <h3>Historia y vinos</h3>
                    <p>${details.history}</p>
                    <p><strong>Vinos</strong> · ${details.wines}</p>
                </section>
                ${details.tour ? `
                    <section>
                        <h3>${details.tour.title}</h3>
                        <p>${details.tour.price} · ${details.tour.schedule}</p>
                        <p><strong>Idiomas</strong> · ${details.tour.languages}</p>
                        <p>${details.tour.includes}</p>
                    </section>
                ` : ''}
                <section>
                    <h3>Planifica la visita</h3>
                    <p><strong>Accesibilidad</strong> · ${details.accessibility}</p>
                    <p>${details.gettingThere}</p>
                </section>
                <section>
                    <h3>Testimonios de visitantes</h3>
                    ${testimonials}
                </section>
            </div>
        `;
        hideBrokenImage(modalContent.querySelector('img'));
        modalContent.querySelector('.dialog-body').append(directionsLink(vineyard, 'Abrir en Google Maps', 'button'));
        modal.showModal();
        modal.scrollTop = 0;
    }

    function showMapError() {
        map = undefined;
        mapElement.hidden = true;
        missionMaps.hidden = true;
        mapStatus.textContent = 'El mapa interactivo no está disponible. Usa «Cómo llegar» en cada ficha para abrir la ruta en Google Maps.';
        mapStatus.hidden = false;
    }

    function mapPosition([lat, lng]) {
        return { lat, lng };
    }

    function addMapMarker(instance, { coords, name }, { reference = false, clickable = false } = {}) {
        const marker = new google.maps.marker.AdvancedMarkerElement({
            map: instance,
            position: mapPosition(coords),
            title: name,
            gmpClickable: clickable,
            anchorTop: '-50%'
        });
        const pin = document.createElement('div');
        pin.className = reference ? 'map-pin map-pin-reference' : 'map-pin';
        pin.setAttribute('aria-hidden', 'true');
        pin.append(document.createElement('span'));
        marker.append(pin);
        return marker;
    }

    function updateMap(results) {
        if (!map) return;

        const { instance, infoWindow, markers } = map;
        infoWindow.close();
        markers.forEach(marker => { marker.map = null; });
        const bounds = new google.maps.LatLngBounds();

        map.markers = results.map(vineyard => {
            const marker = addMapMarker(instance, vineyard, { clickable: true });
            bounds.extend(mapPosition(vineyard.coords));
            marker.addEventListener('gmp-click', () => {
                const popup = document.createElement('div');
                popup.className = 'map-popup';
                const title = document.createElement('strong');
                title.textContent = vineyard.name;
                popup.append(title, detailsButton(vineyard, 'button button-outline'), directionsLink(vineyard, 'Cómo llegar'));
                infoWindow.setOptions({ content: popup, ariaLabel: vineyard.name });
                infoWindow.open({ map: instance, anchor: marker });
            });
            return marker;
        });

        if (results.length > 1) {
            instance.fitBounds(bounds, 36);
        } else if (results.length === 1) {
            instance.setCenter(mapPosition(results[0].coords));
            instance.setZoom(12);
        } else {
            instance.setCenter(defaultCenter);
            instance.setZoom(defaultZoom);
        }
    }

    function initMissionMaps(options) {
        const references = [
            { name: 'Santiago', coords: [-33.4372, -70.6506] },
            { name: 'Rancagua', coords: [-34.1708, -70.7444] }
        ];
        missionMaps.hidden = false;

        for (const id of ['map-current', 'map-solution']) {
            const preview = new google.maps.Map(document.getElementById(id), {
                ...options,
                maxZoom: 8,
                gestureHandling: 'none',
                keyboardShortcuts: false
            });
            const bounds = new google.maps.LatLngBounds();
            for (const reference of references) {
                addMapMarker(preview, reference, { reference: true });
                bounds.extend(mapPosition(reference.coords));
            }
            if (id === 'map-solution') {
                for (const vineyard of vineyards) {
                    addMapMarker(preview, vineyard);
                    bounds.extend(mapPosition(vineyard.coords));
                }
            }
            preview.fitBounds(bounds, 24);
        }
    }

    function initMaps() {
        const key = document.querySelector('meta[name="google-maps-api-key"]').content.trim();
        if (!key) {
            showMapError();
            return;
        }

        const mapId = document.querySelector('meta[name="google-maps-map-id"]').content.trim() || 'DEMO_MAP_ID';
        const script = document.createElement('script');
        const url = new URL('https://maps.googleapis.com/maps/api/js');
        url.search = new URLSearchParams({
            key, loading: 'async', callback: 'initVineyardMaps', libraries: 'marker', language: 'es', region: 'CL', v: 'weekly'
        });
        let authenticationFailed = false;
        window.gm_authFailure = () => {
            authenticationFailed = true;
            showMapError();
        };
        window.initVineyardMaps = () => {
            delete window.initVineyardMaps;
            if (authenticationFailed) return;

            try {
                const options = { mapId, center: defaultCenter, zoom: defaultZoom, disableDefaultUI: true };
                mapElement.hidden = false;
                map = {
                    instance: new google.maps.Map(mapElement, { ...options, gestureHandling: 'cooperative', zoomControl: true }),
                    infoWindow: new google.maps.InfoWindow({ maxWidth: 260 }),
                    markers: []
                };
                updateMap(findVineyards());
                initMissionMaps(options);
                if (!authenticationFailed) mapStatus.hidden = true;
            } catch (error) {
                showMapError();
                console.error(error);
            }
        };
        script.src = url.href;
        script.async = true;
        script.addEventListener('error', () => {
            delete window.initVineyardMaps;
            showMapError();
        }, { once: true });
        mapStatus.textContent = 'Cargando Google Maps…';
        document.head.append(script);
    }

    function filterAndRender() {
        const results = findVineyards();
        renderVineyards(results);
        updateMap(results);
    }

    function closeMenu() {
        menuButton.setAttribute('aria-expanded', 'false');
    }

    menuButton.hidden = false;
    menuButton.addEventListener('click', () => {
        menuButton.setAttribute('aria-expanded', String(menuButton.getAttribute('aria-expanded') === 'false'));
    });
    navigation.addEventListener('click', event => {
        if (event.target.closest('a')) closeMenu();
    });
    document.querySelector('.site-header').addEventListener('keydown', event => {
        if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
            closeMenu();
            menuButton.focus();
        }
    });

    modal.addEventListener('click', event => {
        if (event.target === modal) modal.close();
    });
    searchInput.addEventListener('input', filterAndRender);
    selects.forEach(select => select.addEventListener('change', filterAndRender));
    document.getElementById('reset-filters').addEventListener('click', () => {
        searchInput.value = '';
        selects.forEach(select => { select.value = 'all'; });
        filterAndRender();
        searchInput.focus();
    });

    catalog.hidden = false;
    filterAndRender();

    initMaps();
});
