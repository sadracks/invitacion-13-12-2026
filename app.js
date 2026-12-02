document.addEventListener("DOMContentLoaded", () => {
    const cuerpo = document.getElementById('cuerpo-principal');
    const topBar = document.getElementById('top-bar');
    const secciones = document.querySelectorAll('.pantalla-seccion');
    const indicadores = document.querySelectorAll('.indicador');
    const btnModoPrueba = document.getElementById('btn-modo-prueba');
    const btnAudio = document.getElementById('btn-audio');
    const audioFondo = document.getElementById('audio-fondo');
    const iconoTransicion = document.getElementById('icono-transicion');
    const preloader = document.getElementById('preloader');
    const contenidoPrincipal = document.getElementById('contenido-principal');

    let preloaderLiberado = false;
    let reproduciendoAudio = false;

    function liberarPreloader() {
        if (preloaderLiberado) return;
        preloaderLiberado = true;

        if (contenidoPrincipal) {
            contenidoPrincipal.classList.remove('oculto');
        }

        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.classList.add('oculto');
                preloader.style.display = 'none';
            }, 600);
        }

        try { iniciarLuceros(); } catch (e) { console.error(e); }
        try { iniciarMariposas(); } catch (e) { console.error(e); }
        try { iniciarDigitacionInicial(); } catch (e) { console.error(e); }
        try { iniciarCarrusel3D(); } catch (e) { console.error(e); }
        try { iniciarContadorRegresivo(); } catch (e) { console.error(e); }
        try { actualizarFondoConScroll(); } catch (e) { console.error(e); }
    }

    const svgSol = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4.5"></circle>
            <line x1="12" y1="2.5" x2="12" y2="5.2"></line>
            <line x1="12" y1="18.8" x2="12" y2="21.5"></line>
            <line x1="2.5" y1="12" x2="5.2" y2="12"></line>
            <line x1="18.8" y1="12" x2="21.5" y2="12"></line>
            <line x1="5.28" y1="5.28" x2="7.2" y2="7.2"></line>
            <line x1="16.8" y1="16.8" x2="18.72" y2="18.72"></line>
            <line x1="18.72" y1="5.28" x2="16.8" y2="7.2"></line>
            <line x1="7.2" y1="16.8" x2="5.28" y2="18.72"></line>
        </svg>
    `;

    const svgLuna = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.2 14.8A8.2 8.2 0 0 1 9.2 3.8a8.4 8.4 0 1 0 11 11z"></path>
        </svg>
    `;

    const svgAudioOn = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
        </svg>
    `;

    const svgAudioOff = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <line x1="23" y1="9" x2="17" y2="15"></line>
            <line x1="17" y1="9" x2="23" y2="15"></line>
        </svg>
    `;

    function sincronizarIconosTema(esNoche) {
        if (btnModoPrueba) {
            btnModoPrueba.innerHTML = esNoche ? svgLuna : svgSol;
        }
        if (iconoTransicion) {
            iconoTransicion.innerHTML = esNoche ? svgLuna : svgSol;
        }
    }

    function actualizarIconoAudio() {
        if (btnAudio) {
            btnAudio.innerHTML = reproduciendoAudio ? svgAudioOn : svgAudioOff;
        }
    }

    actualizarIconoAudio();

    if (audioFondo) {
        audioFondo.volume = 0.45;
    }

    async function alternarAudio() {
        if (!audioFondo) return;
        try {
            if (reproduciendoAudio) {
                audioFondo.pause();
                reproduciendoAudio = false;
            } else {
                await audioFondo.play();
                reproduciendoAudio = true;
            }
        } catch (e) {
            reproduciendoAudio = false;
        }
        actualizarIconoAudio();
    }

    if (btnAudio) {
        btnAudio.addEventListener('click', (e) => {
            e.stopPropagation();
            alternarAudio();
        });
    }

    function activarAudioEnPrimerGesto() {
        if (!audioFondo || reproduciendoAudio) return;
        audioFondo.play().then(() => {
            reproduciendoAudio = true;
            actualizarIconoAudio();
        }).catch(() => {});
        document.removeEventListener('pointerdown', activarAudioEnPrimerGesto);
    }

    document.addEventListener('pointerdown', activarAudioEnPrimerGesto, { passive: true });

    // ================= FONDO SVG INTERACTIVO CON SCROLL =================
    const hiloDestino = document.getElementById('svg-hilo-destino');
    const svgAstro = document.getElementById('svg-astro');
    const svgAstroNucleo = document.getElementById('svg-astro-nucleo');
    const svgNubeIzq = document.getElementById('svg-nube-izq');
    const svgNubeDer = document.getElementById('svg-nube-der');
    const svgColinas = document.getElementById('svg-colinas');
    const svgBrote1 = document.getElementById('svg-brote-1');
    const svgBrote2 = document.getElementById('svg-brote-2');
    const svgDestellos = document.getElementById('svg-destellos');
    const svgEstrellasNoche = document.getElementById('svg-estrellas-noche');

    const stopCielo1 = document.getElementById('stop-cielo-1');
    const stopCielo2 = document.getElementById('stop-cielo-2');
    const stopCielo3 = document.getElementById('stop-cielo-3');
    const stopColina1 = document.getElementById('stop-colina-1');
    const stopColina2 = document.getElementById('stop-colina-2');
    const svgColinaFrente = document.getElementById('svg-colina-frente');

    let longitudHilo = 0;
    if (hiloDestino && typeof hiloDestino.getTotalLength === 'function') {
        try {
            longitudHilo = hiloDestino.getTotalLength();
            hiloDestino.style.strokeDasharray = longitudHilo;
            hiloDestino.style.strokeDashoffset = longitudHilo;
        } catch (e) {
            longitudHilo = 0;
        }
    }

    function actualizarPaletaSvgTema() {
        if (!stopCielo1 || !cuerpo) return;
        const esOscuro = cuerpo.classList.contains('tema-oscuro');

        if (esOscuro) {
            stopCielo1.setAttribute('stop-color', '#141e2b');
            if (stopCielo2) stopCielo2.setAttribute('stop-color', '#1a2433');
            if (stopCielo3) stopCielo3.setAttribute('stop-color', '#261e24');
            if (stopColina1) stopColina1.setAttribute('stop-color', '#1f3329');
            if (stopColina2) stopColina2.setAttribute('stop-color', '#16241d');
            if (svgColinaFrente) svgColinaFrente.setAttribute('fill', '#2b211b');
            if (svgAstroNucleo) svgAstroNucleo.setAttribute('fill', '#f4f1de');
            if (svgNubeIzq) svgNubeIzq.setAttribute('opacity', '0.12');
            if (svgNubeDer) svgNubeDer.setAttribute('opacity', '0.10');
            if (svgEstrellasNoche) svgEstrellasNoche.setAttribute('opacity', '0.85');
        } else {
            stopCielo1.setAttribute('stop-color', '#e3f4fc');
            if (stopCielo2) stopCielo2.setAttribute('stop-color', '#fdfbf7');
            if (stopCielo3) stopCielo3.setAttribute('stop-color', '#f7ebe1');
            if (stopColina1) stopColina1.setAttribute('stop-color', '#dcecd5');
            if (stopColina2) stopColina2.setAttribute('stop-color', '#c3dec0');
            if (svgColinaFrente) svgColinaFrente.setAttribute('fill', '#e8d5c4');
            if (svgAstroNucleo) svgAstroNucleo.setAttribute('fill', '#FFE680');
            if (svgNubeIzq) svgNubeIzq.setAttribute('opacity', '0.55');
            if (svgNubeDer) svgNubeDer.setAttribute('opacity', '0.48');
            if (svgEstrellasNoche) svgEstrellasNoche.setAttribute('opacity', '0');
        }
    }

    function actualizarFondoConScroll() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progreso = Math.min(1, Math.max(0, scrollTop / maxScroll));

        if (hiloDestino && longitudHilo > 0) {
            hiloDestino.style.strokeDashoffset = longitudHilo * (1 - progreso);
        }

        if (svgAstro) {
            const astroX = 1160 - progreso * 240;
            const astroY = 145 + Math.sin(progreso * Math.PI) * -22 + progreso * 105;
            const escalaAstro = 0.78 + progreso * 0.1;
            svgAstro.setAttribute('transform', `translate(${astroX}, ${astroY}) scale(${escalaAstro})`);
        }

        if (svgNubeIzq) {
            svgNubeIzq.setAttribute('transform', `translate(${-progreso * 75}, ${progreso * 20})`);
        }
        if (svgNubeDer) {
            svgNubeDer.setAttribute('transform', `translate(${progreso * 75}, ${progreso * 16})`);
        }

        if (svgColinas) {
            const colinaY = 185 - progreso * 75;
            svgColinas.setAttribute('transform', `translate(0, ${colinaY})`);
        }

        if (svgBrote1) {
            const escala1 = Math.min(0.9, Math.max(0, ((progreso - 0.15) / 0.2) * 0.9));
            svgBrote1.setAttribute('transform', `translate(565, 235) scale(${escala1})`);
            svgBrote1.setAttribute('opacity', escala1 * 0.85);
        }
        if (svgBrote2) {
            const escala2 = Math.min(0.9, Math.max(0, ((progreso - 0.45) / 0.2) * 0.9));
            svgBrote2.setAttribute('transform', `translate(875, 515) scale(${escala2})`);
            svgBrote2.setAttribute('opacity', escala2 * 0.85);
        }

        if (svgDestellos && cuerpo) {
            const esOscuro = cuerpo.classList.contains('tema-oscuro');
            const baseOpacidad = esOscuro ? 0.35 : 0.12;
            svgDestellos.setAttribute('opacity', Math.min(0.75, baseOpacidad + progreso * 0.25));
        }
    }

    function obtenerSeccionActual() {
        let mejorSeccion = secciones[0];
        let mayorVisibilidad = -1;
        const altoVentana = window.innerHeight || 800;

        secciones.forEach(sec => {
            const rect = sec.getBoundingClientRect();
            const visibleTop = Math.max(0, rect.top);
            const visibleBottom = Math.min(altoVentana, rect.bottom);
            const visibilidad = Math.max(0, visibleBottom - visibleTop);

            if (visibilidad > mayorVisibilidad) {
                mayorVisibilidad = visibilidad;
                mejorSeccion = sec;
            }
        });

        return mejorSeccion;
    }

    function actualizarColorBarraSeccionActual() {
        const seccionActual = obtenerSeccionActual();
        if (!seccionActual || !topBar || !cuerpo) return;

        const esOscuro = cuerpo.classList.contains('tema-oscuro');
        const colorDinamico = seccionActual.getAttribute(esOscuro ? 'data-color-noche' : 'data-color-dia');
        if (colorDinamico) {
            topBar.style.backgroundColor = colorDinamico;
        }
    }

    // ================= DETECCIÓN DE HORA Y TEMA (CLARO / OSCURO) =================
    function configurarTemaAutomatico() {
        const ahora = new Date();
        const totalMinutos = ahora.getHours() * 60 + ahora.getMinutes();
        const esNoche = totalMinutos >= 1080 || totalMinutos <= 360;

        const cortina = document.getElementById('cortina-transicion');
        sincronizarIconosTema(esNoche);

        if (esNoche) {
            cuerpo.classList.remove('tema-claro');
            cuerpo.classList.add('tema-oscuro');
        } else {
            cuerpo.classList.remove('tema-oscuro');
            cuerpo.classList.add('tema-claro');
        }

        actualizarPaletaSvgTema();
        actualizarFondoConScroll();
        actualizarColorBarraSeccionActual();

        if (cortina) {
            cortina.style.display = 'flex';
            cortina.classList.remove('subir', 'bajar');
            cortina.classList.add(esNoche ? 'subir' : 'bajar');

            setTimeout(() => {
                cortina.style.display = 'none';
                actualizarColorBarraSeccionActual();
            }, 1200);
        }
    }

    try {
        configurarTemaAutomatico();
    } catch (e) {
        console.error(e);
    }

    // ================= BOTÓN DE PRUEBA (CAMBIO DE TEMA MANUAL) =================
    if (btnModoPrueba) {
        btnModoPrueba.addEventListener('click', () => {
            const cortina = document.getElementById('cortina-transicion');
            const esOscuroActual = cuerpo.classList.contains('tema-oscuro');
            const siguienteEsNoche = !esOscuroActual;

            sincronizarIconosTema(siguienteEsNoche);

            if (siguienteEsNoche) {
                cuerpo.classList.remove('tema-claro');
                cuerpo.classList.add('tema-oscuro');
            } else {
                cuerpo.classList.remove('tema-oscuro');
                cuerpo.classList.add('tema-claro');
            }

            actualizarPaletaSvgTema();
            actualizarFondoConScroll();
            actualizarColorBarraSeccionActual();

            if (cortina) {
                cortina.style.display = 'flex';
                cortina.classList.remove('subir', 'bajar');
                cortina.classList.add(siguienteEsNoche ? 'subir' : 'bajar');

                setTimeout(() => {
                    cortina.style.display = 'none';
                    actualizarColorBarraSeccionActual();
                }, 1200);
            }
        });
    }

    // ================= NAVEGACIÓN DESDE LA BARRA SUPERIOR =================
    indicadores.forEach((ind, idx) => {
        ind.addEventListener('click', () => {
            const destino = secciones[idx];
            if (destino) {
                if (topBar) topBar.classList.remove('barra-delgada');
                destino.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ================= ADELGAZAMIENTO DE BARRA POR SECCIÓN =================
    let ultimaSeccionId = secciones[0] ? secciones[0].id : '';
    let ultimoScrollY = window.scrollY || 0;

    function actualizarGrosorBarraPorSeccion() {
        if (!topBar) return;
        const seccionActual = obtenerSeccionActual();
        if (!seccionActual) return;

        if (seccionActual.id !== ultimaSeccionId) {
            ultimaSeccionId = seccionActual.id;
            topBar.classList.remove('barra-delgada');
            ultimoScrollY = window.scrollY || 0;
            return;
        }

        const rect = seccionActual.getBoundingClientRect();
        const scrollActual = window.scrollY || 0;
        const estaCercaDelInicioDeSeccion = rect.top >= -40 && rect.top <= 90;

        if (estaCercaDelInicioDeSeccion) {
            topBar.classList.remove('barra-delgada');
        } else if (rect.top < -90 && scrollActual > ultimoScrollY) {
            topBar.classList.add('barra-delgada');
        }

        ultimoScrollY = scrollActual;
    }

    // ================= PRELOADER CON RESPALDO SEGURO =================
    setTimeout(liberarPreloader, 2400);
    window.addEventListener('load', () => {
        setTimeout(liberarPreloader, 1800);
    });

    // ================= ANIMACIÓN DE DIGITACIÓN (TYPING) =================
    function escribirElemento(el, delayExtra = 0) {
        return new Promise((resolve) => {
            if (!el) {
                resolve();
                return;
            }
            if (el.dataset.typingCompletado === 'true') {
                resolve();
                return;
            }
            if (el.dataset.typingIniciado === 'true') {
                const check = setInterval(() => {
                    if (el.dataset.typingCompletado === 'true') {
                        clearInterval(check);
                        resolve();
                    }
                }, 80);
                return;
            }

            el.dataset.typingIniciado = 'true';
            const textoCompleto = el.getAttribute('data-texto') || '';
            const delayCSS = (parseFloat(getComputedStyle(el).animationDelay) || 0) * 1000;
            const delayTotal = delayCSS + delayExtra;

            setTimeout(() => {
                let i = 0;
                el.style.opacity = '1';
                el.textContent = '';

                function escribir() {
                    if (i < textoCompleto.length) {
                        el.textContent += textoCompleto.charAt(i);
                        i++;
                        setTimeout(escribir, 55);
                    } else {
                        el.dataset.typingCompletado = 'true';
                        resolve();
                    }
                }
                escribir();
            }, delayTotal);
        });
    }

    function iniciarDigitacionInicial() {
        const elementos = document.querySelectorAll('#pantalla-1 .efecto-digitacion');
        elementos.forEach(el => escribirElemento(el));
    }

    // ================= CONTADOR REGRESIVO Y EXPLOSIÓN DE CORAZONES =================
    function iniciarContadorRegresivo() {
        const fechaBoda = new Date("December 13, 2026 09:00:00").getTime();

        const spanDias = document.getElementById('dias');
        const spanHoras = document.getElementById('horas');
        const spanMinutos = document.getElementById('minutos');
        const spanSegundos = document.getElementById('segundos');

        if (!spanDias || !spanHoras || !spanMinutos || !spanSegundos) return;

        function actualizarReloj() {
            const ahora = new Date().getTime();
            const diferencia = fechaBoda - ahora;

            if (diferencia < 0) return;

            const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
            const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
            const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

            spanDias.textContent = String(dias).padStart(2, '0');
            spanHoras.textContent = String(horas).padStart(2, '0');
            spanMinutos.textContent = String(minutos).padStart(2, '0');
            spanSegundos.textContent = String(segundos).padStart(2, '0');
        }

        setInterval(actualizarReloj, 1000);
        actualizarReloj();
    }

    function dispararExplosionCorazones() {
        const contenedor = document.getElementById('explosion-corazones-container');
        if (!contenedor || contenedor.childElementCount > 0) return;

        const totalCorazones = 25;
        for (let i = 0; i < totalCorazones; i++) {
            const corazon = document.createElement('div');
            corazon.classList.add('corazon-explosion');

            corazon.innerHTML = `
                <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
            `;

            const angulo = Math.random() * Math.PI * 2;
            const distancia = Math.random() * 160 + 60;
            const dx = Math.cos(angulo) * distancia;
            const dy = Math.sin(angulo) * distancia;
            const rotacion = Math.random() * 360;

            corazon.style.setProperty('--dx', `${dx}px`);
            corazon.style.setProperty('--dy', `${dy}px`);
            corazon.style.setProperty('--rot', `${rotacion}deg`);
            corazon.style.animationDelay = `${Math.random() * 0.2}s`;

            contenedor.appendChild(corazon);
            setTimeout(() => corazon.remove(), 1200);
        }
    }

    // ================= FUEGOS ARTIFICIALES FLUIDOS (CANVAS + RAF) =================
    const lienzoFuegos = document.getElementById('fuegos-artificiales-canvas');
    const ctxFuegos = lienzoFuegos && lienzoFuegos.getContext ? lienzoFuegos.getContext('2d') : null;

    let particulasFuego = [];
    let rafFuegosId = null;
    let intervaloOleadasFuegos = null;
    let timeoutsOleadasFuegos = [];
    let timerRespaldoFuegos = null;
    let fuegosActivos = false;

    function ajustarTamanoLienzoFuegos() {
        if (!lienzoFuegos) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        lienzoFuegos.width = window.innerWidth * dpr;
        lienzoFuegos.height = window.innerHeight * dpr;
        if (ctxFuegos) {
            ctxFuegos.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
    }

    ajustarTamanoLienzoFuegos();
    window.addEventListener('resize', ajustarTamanoLienzoFuegos, { passive: true });

    function obtenerCentroTextoFinal() {
        const pantalla5 = document.getElementById('pantalla-5');
        const h = window.innerHeight || 800;
        const w = window.innerWidth || 360;

        if (!pantalla5) {
            return { xRatio: 0.5, yRatio: 0.54 };
        }

        const bloqueTexto = pantalla5.querySelector('.texto-agradecimiento') || pantalla5.querySelector('.contenido-centro');
        const teEsperamos = pantalla5.querySelector('.frase-te-esperamos');

        if (bloqueTexto) {
            const rectTexto = bloqueTexto.getBoundingClientRect();
            const rectFinal = teEsperamos ? teEsperamos.getBoundingClientRect() : rectTexto;

            const centroY = (rectTexto.top + rectFinal.bottom) / 2;
            const centroX = (rectTexto.left + rectTexto.right) / 2;

            if (rectTexto.height > 0 && centroY > 0 && centroY < h) {
                return {
                    xRatio: Math.min(0.75, Math.max(0.25, centroX / w)),
                    yRatio: Math.min(0.78, Math.max(0.35, centroY / h))
                };
            }
        }

        return { xRatio: 0.5, yRatio: 0.54 };
    }

    function crearRafagaFuegos(xRatio, yRatio, cantidad = 42) {
        if (!fuegosActivos) return;
        const w = window.innerWidth;
        const h = window.innerHeight;
        const origenX = w * xRatio;
        const origenY = h * yRatio;

        const paletas = ['#FFD700', '#FF6B81', '#87CEEB', '#FFF3B0', '#DDA7A5', '#CBE8BA'];
        const colorA = paletas[Math.floor(Math.random() * paletas.length)];
        const colorB = paletas[Math.floor(Math.random() * paletas.length)];

        for (let i = 0; i < cantidad; i++) {
            const angulo = (Math.PI * 2 * i) / cantidad + (Math.random() - 0.5) * 0.22;
            const velocidad = Math.random() * 4.2 + 1.8;
            particulasFuego.push({
                x: origenX,
                y: origenY,
                vx: Math.cos(angulo) * velocidad,
                vy: Math.sin(angulo) * velocidad - 0.6,
                radio: Math.random() * 2.4 + 1.8,
                color: i % 3 === 0 ? colorB : colorA,
                alpha: 1,
                decay: Math.random() * 0.013 + 0.011,
                estela: []
            });
        }
    }

    function lanzarOleadaFuegosCanvas() {
        if (!fuegosActivos) return;

        const centro = obtenerCentroTextoFinal();

        const oleada = [
            { x: centro.xRatio, y: centro.yRatio, delay: 0, count: 44 },
            { x: Math.max(0.2, centro.xRatio - 0.22), y: Math.min(0.82, centro.yRatio + (Math.random() - 0.5) * 0.14), delay: 320, count: 32 },
            { x: Math.min(0.8, centro.xRatio + 0.22), y: Math.min(0.82, centro.yRatio + (Math.random() - 0.5) * 0.14), delay: 640, count: 32 }
        ];

        oleada.forEach(item => {
            const id = setTimeout(() => {
                if (fuegosActivos) {
                    crearRafagaFuegos(item.x, item.y, item.count);
                }
            }, item.delay);
            timeoutsOleadasFuegos.push(id);
        });
    }

    function animarFuegosCanvas() {
        if (!ctxFuegos || !lienzoFuegos) return;

        ctxFuegos.clearRect(0, 0, window.innerWidth, window.innerHeight);

        for (let i = particulasFuego.length - 1; i >= 0; i--) {
            const p = particulasFuego[i];
            p.estela.push({ x: p.x, y: p.y, alpha: p.alpha });
            if (p.estela.length > 6) p.estela.shift();

            p.vx *= 0.982;
            p.vy = p.vy * 0.982 + 0.048;
            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= p.decay;

            if (p.alpha <= 0) {
                particulasFuego.splice(i, 1);
                continue;
            }

            for (let j = 0; j < p.estela.length; j++) {
                const trazo = p.estela[j];
                const factor = (j + 1) / p.estela.length;
                ctxFuegos.save();
                ctxFuegos.globalAlpha = Math.max(0, trazo.alpha * factor * 0.45);
                ctxFuegos.fillStyle = p.color;
                ctxFuegos.beginPath();
                ctxFuegos.arc(trazo.x, trazo.y, p.radio * factor * 0.85, 0, Math.PI * 2);
                ctxFuegos.fill();
                ctxFuegos.restore();
            }

            ctxFuegos.save();
            ctxFuegos.globalAlpha = Math.max(0, p.alpha);
            ctxFuegos.fillStyle = p.color;
            ctxFuegos.shadowColor = p.color;
            ctxFuegos.shadowBlur = 12;
            ctxFuegos.beginPath();
            ctxFuegos.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
            ctxFuegos.fill();
            ctxFuegos.restore();
        }

        if (fuegosActivos || particulasFuego.length > 0) {
            rafFuegosId = requestAnimationFrame(animarFuegosCanvas);
        } else {
            rafFuegosId = null;
        }
    }

    function activarBucleFuegosAhora() {
        if (!fuegosActivos) return;
        if (lienzoFuegos) lienzoFuegos.classList.add('activo');
        ajustarTamanoLienzoFuegos();
        if (!intervaloOleadasFuegos) {
            lanzarOleadaFuegosCanvas();
            intervaloOleadasFuegos = setInterval(lanzarOleadaFuegosCanvas, 2100);
        }
        if (!rafFuegosId) {
            rafFuegosId = requestAnimationFrame(animarFuegosCanvas);
        }
    }

    function iniciarFuegosTrasTextoFinal(seccion) {
        if (fuegosActivos && (intervaloOleadasFuegos || timerRespaldoFuegos)) return;

        detenerFuegosArtificiales();
        fuegosActivos = true;
        if (lienzoFuegos) lienzoFuegos.classList.add('activo');
        ajustarTamanoLienzoFuegos();

        const textos = Array.from(seccion.querySelectorAll('.efecto-digitacion'));

        timerRespaldoFuegos = setTimeout(() => {
            activarBucleFuegosAhora();
        }, 2800);

        Promise.all(textos.map(el => escribirElemento(el))).then(() => {
            if (timerRespaldoFuegos) {
                clearTimeout(timerRespaldoFuegos);
                timerRespaldoFuegos = null;
            }
            activarBucleFuegosAhora();
        });
    }

    function detenerFuegosArtificiales() {
        fuegosActivos = false;
        if (lienzoFuegos) lienzoFuegos.classList.remove('activo');
        if (timerRespaldoFuegos) {
            clearTimeout(timerRespaldoFuegos);
            timerRespaldoFuegos = null;
        }
        if (intervaloOleadasFuegos) {
            clearInterval(intervaloOleadasFuegos);
            intervaloOleadasFuegos = null;
        }
        timeoutsOleadasFuegos.forEach(id => clearTimeout(id));
        timeoutsOleadasFuegos = [];
        particulasFuego = [];
        if (ctxFuegos) {
            ctxFuegos.clearRect(0, 0, window.innerWidth, window.innerHeight);
        }
        if (rafFuegosId) {
            cancelAnimationFrame(rafFuegosId);
            rafFuegosId = null;
        }
    }

    // ================= CARRUSEL 3D Y LIGHTBOX =================
    function iniciarCarrusel3D() {
        const tarjetas = document.querySelectorAll('.tarjeta-3d');
        const lightbox = document.getElementById('lightbox');
        const lightboxVisor = document.getElementById('lightbox-visor');
        const lightboxDesc = document.getElementById('lightbox-descripcion');
        const lightboxCerrar = document.getElementById('lightbox-cerrar');

        if (!lightbox || !lightboxVisor || !lightboxDesc || !lightboxCerrar) return;

        document.querySelectorAll('.tarjeta-3d video').forEach(vid => {
            vid.muted = true;
            vid.play().catch(() => {});
        });

        tarjetas.forEach(tarjeta => {
            tarjeta.addEventListener('click', () => {
                const descripcion = tarjeta.getAttribute('data-descripcion');
                const multimediaDiv = tarjeta.querySelector('.placeholder-multimedia');

                lightboxVisor.innerHTML = '';

                const videoOriginal = multimediaDiv ? multimediaDiv.querySelector('video') : null;
                const bgImage = multimediaDiv ? multimediaDiv.style.backgroundImage : '';

                if (videoOriginal) {
                    const videoModal = document.createElement('video');
                    videoModal.src = videoOriginal.getAttribute('src');
                    videoModal.controls = true;
                    videoModal.autoplay = true;
                    videoModal.loop = true;
                    videoModal.playsInline = true;
                    lightboxVisor.appendChild(videoModal);
                } else if (bgImage && bgImage !== 'none') {
                    const urlImg = bgImage.slice(5, -2);
                    const imgEl = document.createElement('img');
                    imgEl.src = urlImg;
                    lightboxVisor.appendChild(imgEl);
                } else if (multimediaDiv) {
                    const clone = multimediaDiv.cloneNode(true);
                    lightboxVisor.appendChild(clone);
                }

                lightboxDesc.textContent = descripcion || '';
                lightbox.classList.add('lightbox-activo');
            });
        });

        function cerrarLightbox() {
            const videoActivo = lightboxVisor.querySelector('video');
            if (videoActivo) {
                videoActivo.pause();
            }
            lightbox.classList.remove('lightbox-activo');
        }

        lightboxCerrar.addEventListener('click', cerrarLightbox);

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                cerrarLightbox();
            }
        });
    }

    // ================= LUCEROS A CORAZONES =================
    const contenedorLuceros = document.getElementById('luceros-container');
    const coloresGlow = ['#FFD700', '#FF6B6B', '#4ECDC4', '#FFFFFF'];

    function crearLucero() {
        if (!contenedorLuceros || contenedorLuceros.childElementCount > 15) return;

        const particula = document.createElement('div');
        particula.classList.add('particula-magica');

        const color = coloresGlow[Math.floor(Math.random() * coloresGlow.length)];
        const duracion = Math.random() * 8 + 8;
        const posicionX = Math.random() * 100;

        particula.style.left = `${posicionX}vw`;
        particula.style.color = color;
        particula.style.animationDuration = `${duracion}s`;

        particula.innerHTML = `
            <div class="lucero" style="animation-duration: ${duracion}s;"></div>
            <svg class="corazon-final" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
        `;

        contenedorLuceros.appendChild(particula);

        const tiempoTransformacion = (duracion * 0.8) * 1000;
        setTimeout(() => {
            particula.classList.add('transformacion-corazon');
        }, tiempoTransformacion);

        setTimeout(() => particula.remove(), duracion * 1000);
    }

    function iniciarLuceros() {
        crearLucero();
        setInterval(crearLucero, 800);
    }

    // ================= MARIPOSAS (GIFs ESTÁNDAR) =================
    const contenedorMariposas = document.getElementById('mariposas-container');
    const gifsMariposas = ['1.gif', '2.gif', '3.gif'];

    function crearMariposa() {
        if (!contenedorMariposas || contenedorMariposas.childElementCount >= 6) return;

        const mariposa = document.createElement('div');
        mariposa.classList.add('mariposa');

        const alturaInicial = Math.random() * 60 + 10;
        const duracion = Math.random() * 6 + 12;
        const vuelaHaciaIzquierda = Math.random() > 0.5;

        const orientacionImg = vuelaHaciaIzquierda ? 'scaleX(-1)' : 'scaleX(1)';

        if (vuelaHaciaIzquierda) {
            mariposa.style.right = '-60px';
            mariposa.style.animationName = 'volarIzquierda';
        } else {
            mariposa.style.left = '-60px';
            mariposa.style.animationName = 'volarDerecha';
        }

        mariposa.style.top = `${alturaInicial}vh`;
        mariposa.style.animationDuration = `${duracion}s`;

        const gifElegido = gifsMariposas[Math.floor(Math.random() * gifsMariposas.length)];

        mariposa.innerHTML = `
            <div style="transform: ${orientacionImg};">
                <img src="${gifElegido}" class="gif-mariposa" alt="Mariposa">
            </div>
        `;

        contenedorMariposas.appendChild(mariposa);
        setTimeout(() => mariposa.remove(), duracion * 1000);
    }

    function iniciarMariposas() {
        crearMariposa();
        setInterval(crearMariposa, 2500);
    }

    let tickingScroll = false;
    window.addEventListener('scroll', () => {
        if (!tickingScroll) {
            requestAnimationFrame(() => {
                actualizarFondoConScroll();
                actualizarGrosorBarraPorSeccion();

                const pantalla5 = document.getElementById('pantalla-5');
                if (pantalla5) {
                    const rect5 = pantalla5.getBoundingClientRect();
                    const vh = window.innerHeight || 800;
                    const enZonaFinal = rect5.top < vh * 0.75 && rect5.bottom > vh * 0.15;
                    if (enZonaFinal) {
                        iniciarFuegosTrasTextoFinal(pantalla5);
                    } else if (rect5.top > vh * 0.9 || rect5.bottom < vh * 0.05) {
                        detenerFuegosArtificiales();
                    }
                }

                tickingScroll = false;
            });
            tickingScroll = true;
        }
    }, { passive: true });

    // ================= CONTROL DE SECCIONES, COLOR Y FADE =================
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entradas) => {
            entradas.forEach(entrada => {
                const contenidoCentro = entrada.target.querySelector('.contenido-centro');

                if (entrada.isIntersecting) {
                    if (topBar) topBar.classList.remove('barra-delgada');

                    if (contenidoCentro) {
                        contenidoCentro.classList.remove('salida-fade');
                        contenidoCentro.classList.add('activo-fade');
                    }

                    if (entrada.target.id === 'pantalla-3') {
                        dispararExplosionCorazones();
                    }

                    if (entrada.target.id === 'pantalla-5') {
                        iniciarFuegosTrasTextoFinal(entrada.target);
                    } else {
                        detenerFuegosArtificiales();
                    }

                    const esOscuro = cuerpo.classList.contains('tema-oscuro');
                    const colorDinamico = entrada.target.getAttribute(esOscuro ? 'data-color-noche' : 'data-color-dia');
                    if (colorDinamico && topBar) {
                        topBar.style.backgroundColor = colorDinamico;
                    }

                    const index = Array.from(secciones).indexOf(entrada.target);
                    indicadores.forEach((ind, idx) => {
                        ind.classList.toggle('activo', idx === index);
                    });

                    if (contenedorMariposas) {
                        contenedorMariposas.style.opacity = entrada.target.id === 'pantalla-1' ? '1' : '0';
                    }

                } else {
                    if (contenidoCentro) {
                        contenidoCentro.classList.remove('activo-fade');
                        contenidoCentro.classList.add('salida-fade');
                    }
                    if (entrada.target.id === 'pantalla-5') {
                        detenerFuegosArtificiales();
                    }
                }
            });
        }, { threshold: 0.35 });

        secciones.forEach(seccion => {
            const contenidoCentro = seccion.querySelector('.contenido-centro');
            if (contenidoCentro) contenidoCentro.classList.add('seccion-animada');
            observer.observe(seccion);
        });
    } else {
        secciones.forEach(seccion => {
            const contenidoCentro = seccion.querySelector('.contenido-centro');
            if (contenidoCentro) {
                contenidoCentro.classList.remove('seccion-animada');
                contenidoCentro.style.opacity = '1';
            }
        });
    }

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            detenerFuegosArtificiales();
        } else {
            const pantalla5 = document.getElementById('pantalla-5');
            if (pantalla5) {
                const rect = pantalla5.getBoundingClientRect();
                const estaVisible = rect.top < window.innerHeight * 0.6 && rect.bottom > window.innerHeight * 0.2;
                if (estaVisible) {
                    iniciarFuegosTrasTextoFinal(pantalla5);
                }
            }
        }
    });
});