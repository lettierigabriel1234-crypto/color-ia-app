/**
 * Wella Atelier AI - Core App Logic
 */

const app = {
    state: {
        view: 'home',
        clientData: {
            photo: null,
            baseNatural: null,
            fondoAclaracion: null,
            technique: null
        }
    },

    init() {
        console.log('Wella Atelier AI Initialized');
        this.render();
    },

    navTo(viewId) {
        this.state.view = viewId;
        this.render();
    },

    render() {
        const viewport = document.getElementById('app-viewport');
        const navItems = document.querySelectorAll('.nav-item');

        // Update Nav
        navItems.forEach(item => item.classList.remove('active'));
        if (this.state.view === 'home') navItems[0].classList.add('active');
        if (this.state.view === 'analysis') navItems[1].classList.add('active');

        // Simple Router
        switch (this.state.view) {
            case 'home':
                this.renderHome(viewport);
                break;
            case 'analysis':
                this.renderAnalysis(viewport);
                break;
            case 'recommendations':
                this.renderRecommendations(viewport);
                break;
        }
    },

    renderHome(container) {
        container.innerHTML = `
            <section class="view">
                <h1 style="margin-bottom: var(--spacing-sm); font-size: 1.5rem;">SISTEMA TÉCNICO V1.0</h1>
                <p style="color: var(--brand-accent); margin-bottom: var(--spacing-xl); text-transform: uppercase; font-size: 0.8rem; letter-spacing: 1px;">Gestión de Colorimetría Profesional</p>
                
                <div class="card" style="border: 1px solid var(--brand-border); background: #fefefe;">
                    <h3>Diagnóstico de Base</h3>
                    <p style="font-size: 0.85rem; color: #555; margin-top: 10px; line-height: 1.4;">Inicie el escaneo espectral para determinar los niveles de melanina y fondo de aclaración.</p>
                    <button class="btn-technical" onclick="app.navTo('analysis')">EJECUTAR ESCANEO</button>
                </div>

                <div class="card">
                    <h4 style="margin-bottom: var(--spacing-md); border-bottom: 1px solid var(--brand-border); padding-bottom: 10px;">CLIENTES RECIENTES</h4>
                    <div style="display: flex; flex-direction: column; gap: 10px;">
                        <div style="display: flex; justify-content: space-between; font-size: 0.85rem; padding: 10px; background: var(--brand-bg);">
                            <span>García, Elena</span>
                            <span style="color: var(--brand-accent);">12/03/2026</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; font-size: 0.85rem; padding: 10px; background: var(--brand-bg);">
                            <span>Soler, Marc</span>
                            <span style="color: var(--brand-accent);">11/03/2026</span>
                        </div>
                    </div>
                </div>
            </section>
        `;
    },

    renderAnalysis(container) {
        container.innerHTML = `
            <section class="view">
                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: var(--spacing-lg);">
                    <span onclick="app.navTo('home')" style="cursor: pointer;">←</span>
                    <h3>Análisis en Tiempo Real</h3>
                </div>
                
                <div class="card" style="padding: 0; overflow: hidden; position: relative;">
                    <div id="camera-mock" style="width: 100%; height: 400px; background: #222; display: flex; align-items: center; justify-content: center; color: white; flex-direction: column;">
                        <span style="font-size: 4rem; opacity: 0.3;">👤</span>
                        <p style="font-weight: 300; letter-spacing: 2px; margin-top: 20px;">DETECTOR ACTIVO</p>
                        
                        <!-- Simulated Scan Lines -->
                        <div style="position: absolute; width: 80%; height: 2px; background: var(--wella-gold); opacity: 0.5; animation: scan 3s infinite linear; top: 20%;"></div>
                    </div>
                    
                    <div style="padding: var(--spacing-lg);">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 20px;">
                            <div>
                                <p style="font-size: 0.7rem; text-transform: uppercase; color: var(--wella-text-muted);">Base Natural</p>
                                <p style="font-size: 1.2rem; font-weight: 600; color: var(--wella-gold);">BN 5/0</p>
                            </div>
                            <div style="text-align: right;">
                                <p style="font-size: 0.7rem; text-transform: uppercase; color: var(--wella-text-muted);">Fondo Aclaración</p>
                                <p style="font-size: 1.2rem; font-weight: 600; color: var(--wella-rose-gold);">FA 7 (Naranja)</p>
                            </div>
                        </div>
                        <button class="btn-premium" onclick="app.navTo('recommendations')">Generar Propuesta</button>
                    </div>
                </div>

                <style>
                    @keyframes scan {
                        0% { top: 10%; }
                        100% { top: 80%; }
                    }
                </style>
            </section>
        `;
    },

    renderRecommendations(container) {
        container.innerHTML = `
            <section class="view">
                <h2 style="margin-bottom: var(--spacing-md); font-size: 1.2rem;">PROPUESTAS TÉCNICAS</h2>
                
                <div class="card" style="padding: var(--spacing-md); margin-bottom: 15px;" onclick="app.navTo('detail', 'face-framing')">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <h4 style="font-size: 0.95rem;">FRACCIONAMIENTO FRONTAL</h4>
                            <p style="font-size: 0.75rem; color: var(--brand-accent);">Protocolo de iluminación focalizada</p>
                        </div>
                        <div style="font-family: monospace; font-size: 0.8rem; background: #eee; padding: 4px 8px;">35'</div>
                    </div>
                </div>

                <div class="card" style="padding: var(--spacing-md); opacity: 0.9;" onclick="app.navTo('detail', 'balayage-express')">
                     <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <h4 style="font-size: 0.95rem;">TECNICA HAND-PAINT</h4>
                            <p style="font-size: 0.75rem; color: var(--brand-accent);">Saturación progresiva rápida</p>
                        </div>
                        <div style="font-family: monospace; font-size: 0.8rem; background: #eee; padding: 4px 8px;">45'</div>
                    </div>
                </div>
            </section>
        `;
    },

    renderDetail(container, techniqueId) {
        const data = {
            'face-framing': {
                title: 'FRACCIONAMIENTO FRONTAL',
                formula: '9.60 + 10.69 (1:1) / Vol. 20',
                steps: ['Sección triangular frontal', 'Saturación en punto V', 'Exposición controlada: 20m'],
                product: 'COLOR SAVE INFUSION'
            }
        }[techniqueId] || {};

        container.innerHTML = `
            <section class="view">
                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: var(--spacing-lg);">
                    <span onclick="app.navTo('recommendations')" style="cursor: pointer; font-weight: bold;">[ VOLVER ]</span>
                    <h3 style="font-size: 1rem;">ESPECIFICACIONES</h3>
                </div>

                <div class="card">
                    <h4 style="margin-bottom: 15px;">DATOS DE PRECISIÓN</h4>
                    <div style="background: var(--brand-bg); padding: 15px; border: 1px solid var(--brand-border);">
                        <p style="font-size: 0.7rem; font-weight: 700; color: var(--brand-accent);">COMPOSICIÓN QUÍMICA</p>
                        <p style="font-size: 1.1rem; font-family: monospace; margin-top: 5px;">${data.formula}</p>
                    </div>
                </div>

                <div class="card">
                    <h5 style="margin-bottom: 10px;">EJECUCIÓN TÉCNICA</h5>
                    <ul style="padding-left: 20px; font-size: 0.85rem; list-style: square;">
                        ${data.steps.map(step => `<li style="margin-bottom: 8px;">${step}</li>`).join('')}
                    </ul>
                </div>

                <div class="card" style="border-left: 4px solid var(--brand-main);">
                    <h5 style="font-size: 0.8rem;">POST-TRATAMIENTO RECOMENDADO</h5>
                    <p style="font-size: 0.9rem; margin-top: 5px; font-weight: 600;">${data.product}</p>
                </div>
            </section>
        `;
    },

    navTo(viewId, params = null) {
        this.state.view = viewId;
        this.render(params);
    },

    render(params) {
        const viewport = document.getElementById('app-viewport');
        const navItems = document.querySelectorAll('.nav-item');

        // Update Nav
        navItems.forEach(item => item.classList.remove('active'));
        if (this.state.view === 'home') navItems[0].classList.add('active');
        if (this.state.view === 'analysis') navItems[1].classList.add('active');

        // Simple Router
        switch (this.state.view) {
            case 'home': this.renderHome(viewport); break;
            case 'analysis': this.renderAnalysis(viewport); break;
            case 'recommendations': this.renderRecommendations(viewport); break;
            case 'detail': this.renderDetail(viewport, params); break;
        }
    }
};

window.onload = () => app.init();
