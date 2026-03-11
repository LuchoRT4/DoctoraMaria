window.onload = () => {
    initEKG();
    updateDate();
    startTypewriter();
};

// --- GESTIÓN DE VISTAS ---
function showSection(id, element) {
    document.querySelectorAll('.view-section').forEach(s => s.classList.add('hidden'));
    document.getElementById(id + '-section').classList.remove('hidden');
    
    document.querySelectorAll('.nav-icon').forEach(i => i.classList.remove('active'));
    element.classList.add('active');
}

// --- MONITOR EKG ---
function initEKG() {
    const canvas = document.getElementById('ekg-chart');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    let x = 0;

    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#00f2ff';
        ctx.lineWidth = 2;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#00f2ff';
        ctx.beginPath();
        ctx.moveTo(x, 60);

        let y = 60;
        let pos = x % 120;
        if (pos > 70 && pos < 80) y = 20; // Pico R
        else if (pos >= 80 && pos < 90) y = 90; // Onda S
        else y = 60 + (Math.random() - 0.5) * 6;

        ctx.lineTo(x + 2, y);
        ctx.stroke();
        x = (x + 2) % canvas.width;
        requestAnimationFrame(draw);
    }
    draw();
    
    // Simular BPM aleatorio
    setInterval(() => {
        document.getElementById('bpm-val').innerText = Math.floor(Math.random() * (122 - 116) + 116);
    }, 2000);
}

// --- 50 MENSAJES LINDOS ---
const loveMessages = [
    "Dra. María, su sola presencia es el mejor ansiolítico para mi vida.",
    "Eres el único reporte de laboratorio que quiero leer todas mis mañanas.",
    "Mi diagnóstico final: Eres la mujer de mis sueños y la dueña de mi realidad.",
    "Tu amor es como una dosis de adrenalina directo al corazón.",
    "Ni el mejor cirujano podría separar lo que siento por ti.",
    "Eres la jefa de residentes de mis pensamientos más bonitos.",
    "Tu sonrisa tiene un efecto analgésico inmediato en mi estrés.",
    "Gracias por ser mi apoyo constante en cada guardia emocional.",
    "Eres la constante vital que mantiene mi mundo en equilibrio.",
    "Tu inteligencia brilla más que cualquier luz de quirófano.",
    "Eres mi vitamina L de liberación prolongada: me haces feliz siempre.",
    "Mi corazón late en ritmo sinusal perfecto solo cuando estás cerca.",
    "Eres la doctora que curó mi miedo a creer en el amor verdadero.",
    "Inyectas una dosis de esperanza en cada uno de mis días.",
    "Eres el resultado más positivo de mi historia clínica.",
    "Te amo con una intensidad que no se mide en ninguna escala médica.",
    "Eres mi prioridad en el triaje de la vida, siempre vas primero.",
    "Tu ternura es el mejor tratamiento preventivo contra la tristeza.",
    "Eres la luz que guía mi camino hacia la felicidad.",
    "Contigo, la vida no tiene efectos secundarios; todo es bienestar.",
    "Eres el éxito de mi mayor cirugía: encontrar la felicidad a tu lado.",
    "Eres mi paz en medio del caos de cualquier emergencia.",
    "Tu voz es la frecuencia cardiaca más dulce que puedo escuchar.",
    "Eres mi medicina de amplio espectro: curas mi cuerpo y alma.",
    "Eres el descubrimiento médico más importante de mi universo.",
    "No necesito anestesia si tengo tu mano apretando la mía.",
    "Eres mi motor, mi guía y mi doctora favorita en todo el planeta.",
    "Cada uno de tus abrazos es una terapia de rehabilitación para mi alma.",
    "Eres la especialista graduada con honores en hacerme sonreír.",
    "Tu amor es el único medicamento que quiero tomar siempre.",
    "Eres mi equilibrio homeostático en este mundo tan loco.",
    "Eres el trasplante de amor que mi corazón necesitaba.",
    "Ni mil radiografías podrían mostrar la profundidad de lo que siento.",
    "Eres mi mayor orgullo, Dra. María; admiro tu entrega.",
    "Eres mi refugio seguro después de una jornada agotadora.",
    "Tu amor es el protocolo de emergencia que siempre me salva.",
    "Eres la razón por la que mis signos vitales marcan 'Felicidad'.",
    "Eres el oxígeno que mantiene encendida la llama de mi vida.",
    "Eres mi mejor diagnóstico: 'Enamorado perdidamente y sin cura'.",
    "Eres la residente más brillante de mis sueños.",
    "Tus besos son la mejor prescripción para terminar el día.",
    "Eres mi sol en las guardias más largas y pesadas.",
    "Te amo más de lo que un estudiante de medicina ama dormir.",
    "Eres la pieza anatómica más perfecta que mis ojos han visto.",
    "Tu bondad es el mejor ejemplo de lo que es ser una gran doctora.",
    "Eres mi cómplice, mi mejor amiga y mi amor de vida.",
    "Eres el alivio inmediato para cualquier dolor del alma.",
    "Eres mi presente y mi futuro, Dra. María.",
    "Feliz cumpleaños a la mujer que cura el mundo con su mirada.",
    "Por una vida entera diagnosticando alegrías juntos."
];

function generateLoveMessage() {
    const display = document.getElementById('love-message-display');
    const msg = loveMessages[Math.floor(Math.random() * loveMessages.length)];
    display.style.opacity = 0;
    setTimeout(() => {
        display.innerText = msg;
        display.style.opacity = 1;
        display.style.transition = '0.4s';
    }, 200);
}

// --- MICROSCOPIO ---
const lens = document.getElementById('microscope-lens');
const area = document.getElementById('microscope-area');
const popup = document.getElementById('cell-info-popup');

area.addEventListener('mousemove', (e) => {
    const rect = area.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    lens.style.left = (x - 75) + 'px';
    lens.style.top = (y - 75) + 'px';
    popup.style.left = (x + 25) + 'px';
    popup.style.top = (y + 25) + 'px';
});

function showCellMessage(msg) {
    popup.innerText = msg;
    popup.style.display = 'block';
    popup.style.transform = 'scale(1.1)';
    setTimeout(() => popup.style.transform = 'scale(1)', 100);
}

area.addEventListener('mouseleave', () => popup.style.display = 'none');

// --- BOTIQUÍN ---
function triggerAlert(type) {
    const data = {
        vitamins: { t: "Vitamina L (Love)", b: "Se ha recetado una dosis masiva de cariño. Efectos secundarios: Felicidad extrema." },
        rest: { t: "Orden de Reposo Vital", b: "Queda prohibido estresarse. El tratamiento incluye mimos y descanso total." },
        coffee: { t: "Ticket de Cafeína", b: "Vale por el café más rico del mundo después de tu guardia. Yo invito." },
        hugs: { t: "Suministro de Abrazos SOS", b: "Activando protocolo de contención emocional. Abrazos ilimitados disponibles." }
    };
    document.getElementById('overlay-title').innerText = data[type].t;
    document.getElementById('overlay-body').innerText = data[type].b;
    document.getElementById('overlay').classList.add('active');
}

function closeOverlay() { document.getElementById('overlay').classList.remove('active'); }

// --- OTROS ---
function updateDate() {
    const now = new Date();
    document.getElementById('current-date').innerText = now.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}

function startTypewriter() {
    const text = "Dra. María, el análisis indica que su presencia es vital para este servidor y mi corazón. ¡Feliz Cumpleaños!";
    let i = 0;
    const target = document.getElementById("typed-text");
    function type() {
        if (i < text.length) {
            target.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 50);
        }
    }
    type();
}

// Escáner de Rayos X aleatorio
document.getElementById('xray-screen').addEventListener('mousemove', () => {
    const results = ["Corazón: 100% Puro", "Mente: Brillante", "Estado: Increíble", "Diagnóstico: Perfecta"];
    if(Math.random() > 0.9) {
        document.getElementById('xray-result').innerText = results[Math.floor(Math.random()*results.length)];
    }
});