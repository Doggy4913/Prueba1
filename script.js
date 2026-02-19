/* ========================================
   STROBURRY IA - JAVASCRIPT
   Complete AI Assistant with Calculator & Formulas
   NOW WITH REAL CLAUDE AI! 🍓
   ======================================== */

// ========================================
// ANTHROPIC API CONFIGURATION
// ========================================

const ANTHROPIC_CONFIG = {
    API_KEY: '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',
    API_URL: 'https://api.anthropic.com/v1/messages',
    MODEL: 'claude-3-5-sonnet-20241022',
    MAX_TOKENS: 1024
};

// Function to call real Claude API
async function callClaudeAPI(message, systemPrompt = '') {
    try {
        const response = await fetch(ANTHROPIC_CONFIG.API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': ANTHROPIC_CONFIG.API_KEY,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: ANTHROPIC_CONFIG.MODEL,
                max_tokens: ANTHROPIC_CONFIG.MAX_TOKENS,
                system: systemPrompt || 'Eres Stroburry IA, un asistente virtual amigable y útil. Siempre respondes de forma clara, concisa y amable. Tu emoji favorito es 🍓',
                messages: [{
                    role: 'user',
                    content: message
                }]
            })
        });

        if (!response.ok) {
            const error = await response.json();
            console.error('❌ Anthropic API Error:', error);
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        return data.content[0].text;
        
    } catch (error) {
        console.error('❌ Error calling Claude API:', error);
        throw error;
    }
}

// ========================================
// GLOBAL STATE
// ========================================

const STATE = {
    currentLanguage: 'es',
    currentSpecialty: 'general',
    currentMode: 'internet',
    isDarkMode: true,
    isAdminActive: false,
    blockedWords: [],
    learnedData: {},
    unknownQuestions: [], // Nueva: preguntas sin respuesta
    chatHistory: [],
    adminCode: 'Odie260181'
};

// ========================================
// TRANSLATIONS
// ========================================

const TRANSLATIONS = {
    es: {
        general: 'Chat General',
        science: 'Ciencia',
        math: 'Matemáticas',
        technology: 'Tecnología',
        ai: 'IA',
        education: 'Educación',
        travel: 'Viajes',
        news: 'Noticias',
        physics: 'Física',
        biology: 'Biología',
        chemistry: 'Química',
        medicine: 'Medicina',
        astronomy: 'Astronomía',
        weather: 'Clima',
        algebra: 'Álgebra',
        geometry: 'Geometría',
        calculus: 'Cálculo',
        statistics: 'Estadística',
        programming: 'Programación',
        mode: 'Modo',
        language: 'Idioma',
        admin: 'Admin',
        activateAdmin: 'Activar Admin',
        deactivateAdmin: 'Desactivar Admin',
        adminActive: '¡Modo admin activado!',
        teachStroburry: 'Enseñar a Stroburry',
        blockWords: 'Bloquear Palabras',
        memory: 'Memoria',
        darkMode: 'Modo Oscuro',
        clearChat: 'Limpiar Chat',
        downloadChat: 'Descargar Chat',
        ready: 'Listo',
        welcomeTitle: '¡Bienvenido a Stroburry IA!',
        welcomeMessage: 'Tu asistente inteligente con calculadora científica, 100 fórmulas, Wikipedia, clima, noticias, y mucho más.',
        calcFeature: 'Calculadora Científica',
        formulasFeature: '100 Fórmulas',
        wikipediaFeature: 'Wikipedia',
        multiLang: '5 Idiomas',
        inputPlaceholder: 'Escribe tu mensaje...',
        hint1: 'Ej: "clima en París", "chiste", "Bitcoin", "noticias", "foto de gato"',
        loading: 'Procesando...',
        teach: 'Enseñar',
        add: 'Agregar',
        viewBlocked: 'Ver Bloqueadas',
        clearBlocked: 'Limpiar Bloqueadas',
        saveMemory: 'Guardar Memoria',
        clearMemory: 'Limpiar Memoria',
        exportMemory: 'Exportar Memoria',
        importMemory: 'Importar Memoria',
        unknownQuestions: 'Preguntas Sin Respuesta',
        viewUnknown: 'Ver Preguntas',
        clearUnknown: 'Limpiar Lista',
        internet: 'INTERNET (Wikipedia/Weather/Time)',
        offline: 'Offline + Modo Internet',
        adminCode: 'Ingresa código admin...',
        teachQuestion: 'Pregunta (ej: capital de méxico)',
        teachAnswer: 'Respuesta (ej: Ciudad de México)',
        blockWord: 'Agregar palabra bloqueada...'
    },
    en: {
        general: 'General Chat',
        science: 'Science',
        math: 'Mathematics',
        technology: 'Technology',
        ai: 'AI',
        education: 'Education',
        travel: 'Travel',
        news: 'News',
        physics: 'Physics',
        biology: 'Biology',
        chemistry: 'Chemistry',
        medicine: 'Medicine',
        astronomy: 'Astronomy',
        weather: 'Weather',
        algebra: 'Algebra',
        geometry: 'Geometry',
        calculus: 'Calculus',
        statistics: 'Statistics',
        programming: 'Programming',
        mode: 'Mode',
        language: 'Language',
        admin: 'Admin',
        activateAdmin: 'Activate Admin',
        deactivateAdmin: 'Deactivate Admin',
        adminActive: 'Admin mode activated!',
        teachStroburry: 'Teach Stroburry',
        blockWords: 'Block Words',
        memory: 'Memory',
        darkMode: 'Dark Mode',
        clearChat: 'Clear Chat',
        downloadChat: 'Download Chat',
        ready: 'Ready',
        welcomeTitle: 'Welcome to Stroburry IA!',
        welcomeMessage: 'Your intelligent assistant with scientific calculator, 100 formulas, Wikipedia, weather, news, and much more.',
        calcFeature: 'Scientific Calculator',
        formulasFeature: '100 Formulas',
        wikipediaFeature: 'Wikipedia',
        multiLang: '5 Languages',
        inputPlaceholder: 'Type your message...',
        hint1: 'Ex: "weather in Paris", "joke", "Bitcoin", "news", "cat photo"',
        loading: 'Processing...',
        teach: 'Teach',
        add: 'Add',
        viewBlocked: 'View Blocked',
        clearBlocked: 'Clear Blocked',
        saveMemory: 'Save Memory',
        clearMemory: 'Clear Memory',
        exportMemory: 'Export Memory',
        importMemory: 'Import Memory',
        unknownQuestions: 'Unknown Questions',
        viewUnknown: 'View Questions',
        clearUnknown: 'Clear List',
        internet: 'INTERNET (Wikipedia/Weather/Time)',
        offline: 'Offline + Internet Mode',
        adminCode: 'Enter admin code...',
        teachQuestion: 'Question (ex: capital of mexico)',
        teachAnswer: 'Answer (ex: Mexico City)',
        blockWord: 'Add blocked word...'
    },
    fr: {
        general: 'Chat Général',
        science: 'Science',
        math: 'Mathématiques',
        technology: 'Technologie',
        ai: 'IA',
        education: 'Éducation',
        travel: 'Voyage',
        news: 'Actualités',
        physics: 'Physique',
        biology: 'Biologie',
        chemistry: 'Chimie',
        medicine: 'Médecine',
        astronomy: 'Astronomie',
        weather: 'Météo',
        algebra: 'Algèbre',
        geometry: 'Géométrie',
        calculus: 'Calcul',
        statistics: 'Statistiques',
        programming: 'Programmation',
        mode: 'Mode',
        language: 'Langue',
        admin: 'Admin',
        activateAdmin: 'Activer Admin',
        deactivateAdmin: 'Désactiver Admin',
        adminActive: 'Mode admin activé!',
        teachStroburry: 'Enseigner à Stroburry',
        blockWords: 'Bloquer des Mots',
        memory: 'Mémoire',
        darkMode: 'Mode Sombre',
        clearChat: 'Effacer Chat',
        downloadChat: 'Télécharger Chat',
        ready: 'Prêt',
        welcomeTitle: 'Bienvenue à Stroburry IA!',
        welcomeMessage: 'Votre assistant intelligent avec calculatrice scientifique, 100 formules et connexion internet.',
        calcFeature: 'Calculatrice Scientifique',
        formulasFeature: '100 Formules',
        wikipediaFeature: 'Wikipedia',
        multiLang: '5 Langues',
        inputPlaceholder: 'Tapez votre message...',
        hint1: 'Ex: "sqrt(144)", "Qu\'est-ce que E=mc²?", "2x + 5 = 15"',
        loading: 'Traitement...',
        teach: 'Enseigner',
        add: 'Ajouter',
        viewBlocked: 'Voir Bloqués',
        clearBlocked: 'Effacer Bloqués',
        saveMemory: 'Sauvegarder Mémoire',
        clearMemory: 'Effacer Mémoire',
        exportMemory: 'Exporter Mémoire',
        importMemory: 'Importer Mémoire',
        internet: 'INTERNET (Wikipedia/Météo/Heure)',
        offline: 'Offline + Mode Internet',
        adminCode: 'Entrez le code admin...',
        teachQuestion: 'Question (ex: capitale du mexique)',
        teachAnswer: 'Réponse (ex: Mexico)',
        blockWord: 'Ajouter mot bloqué...'
    },
    de: {
        general: 'Allgemeiner Chat',
        science: 'Wissenschaft',
        math: 'Mathematik',
        technology: 'Technologie',
        ai: 'KI',
        education: 'Bildung',
        travel: 'Reisen',
        news: 'Nachrichten',
        physics: 'Physik',
        biology: 'Biologie',
        chemistry: 'Chemie',
        medicine: 'Medizin',
        astronomy: 'Astronomie',
        weather: 'Wetter',
        algebra: 'Algebra',
        geometry: 'Geometrie',
        calculus: 'Kalkül',
        statistics: 'Statistik',
        programming: 'Programmierung',
        mode: 'Modus',
        language: 'Sprache',
        admin: 'Admin',
        activateAdmin: 'Admin Aktivieren',
        deactivateAdmin: 'Admin Deaktivieren',
        adminActive: 'Admin-Modus aktiviert!',
        teachStroburry: 'Stroburry Beibringen',
        blockWords: 'Wörter Blockieren',
        memory: 'Speicher',
        darkMode: 'Dunkler Modus',
        clearChat: 'Chat Löschen',
        downloadChat: 'Chat Herunterladen',
        ready: 'Bereit',
        welcomeTitle: 'Willkommen bei Stroburry IA!',
        welcomeMessage: 'Ihr intelligenter Assistent mit wissenschaftlichem Taschenrechner, 100 Formeln und Internetverbindung.',
        calcFeature: 'Wissenschaftlicher Rechner',
        formulasFeature: '100 Formeln',
        wikipediaFeature: 'Wikipedia',
        multiLang: '5 Sprachen',
        inputPlaceholder: 'Nachricht eingeben...',
        hint1: 'z.B.: "sqrt(144)", "Was ist E=mc²?", "2x + 5 = 15"',
        loading: 'Verarbeitung...',
        teach: 'Lehren',
        add: 'Hinzufügen',
        viewBlocked: 'Blockierte Anzeigen',
        clearBlocked: 'Blockierte Löschen',
        saveMemory: 'Speicher Sichern',
        clearMemory: 'Speicher Löschen',
        exportMemory: 'Speicher Exportieren',
        importMemory: 'Speicher Importieren',
        internet: 'INTERNET (Wikipedia/Wetter/Zeit)',
        offline: 'Offline + Internet-Modus',
        adminCode: 'Admin-Code eingeben...',
        teachQuestion: 'Frage (z.B.: Hauptstadt von Mexiko)',
        teachAnswer: 'Antwort (z.B.: Mexiko-Stadt)',
        blockWord: 'Blockiertes Wort hinzufügen...'
    },
    ko: {
        general: '일반 채팅',
        science: '과학',
        math: '수학',
        technology: '기술',
        ai: 'AI',
        education: '교육',
        travel: '여행',
        news: '뉴스',
        physics: '물리학',
        biology: '생물학',
        chemistry: '화학',
        medicine: '의학',
        astronomy: '천문학',
        weather: '날씨',
        algebra: '대수학',
        geometry: '기하학',
        calculus: '미적분',
        statistics: '통계',
        programming: '프로그래밍',
        mode: '모드',
        language: '언어',
        admin: '관리자',
        activateAdmin: '관리자 활성화',
        deactivateAdmin: '관리자 비활성화',
        adminActive: '관리자 모드 활성화!',
        teachStroburry: 'Stroburry 가르치기',
        blockWords: '단어 차단',
        memory: '메모리',
        darkMode: '다크 모드',
        clearChat: '채팅 지우기',
        downloadChat: '채팅 다운로드',
        ready: '준비됨',
        welcomeTitle: 'Stroburry IA에 오신 것을 환영합니다!',
        welcomeMessage: '과학 계산기, 100개의 공식, 인터넷 연결을 갖춘 지능형 어시스턴트입니다.',
        calcFeature: '과학 계산기',
        formulasFeature: '100개 공식',
        wikipediaFeature: 'Wikipedia',
        multiLang: '5개 언어',
        inputPlaceholder: '메시지를 입력하세요...',
        hint1: '예: "sqrt(144)", "E=mc²이란?", "2x + 5 = 15"',
        loading: '처리 중...',
        teach: '가르치기',
        add: '추가',
        viewBlocked: '차단된 보기',
        clearBlocked: '차단 지우기',
        saveMemory: '메모리 저장',
        clearMemory: '메모리 지우기',
        exportMemory: '메모리 내보내기',
        importMemory: '메모리 가져오기',
        internet: '인터넷 (Wikipedia/날씨/시간)',
        offline: '오프라인 + 인터넷 모드',
        adminCode: '관리자 코드 입력...',
        teachQuestion: '질문 (예: 멕시코 수도)',
        teachAnswer: '답변 (예: 멕시코시티)',
        blockWord: '차단 단어 추가...'
    }
};

// ========================================
// 100 FORMULAS DATABASE
// ========================================

const FORMULAS = {
    // Physics Formulas (50)
    physics: [
        { name: 'Energía Cinética', formula: 'E = (1/2)mv²', description: 'Energía de un objeto en movimiento', category: 'Mecánica' },
        { name: 'Energía Potencial', formula: 'E = mgh', description: 'Energía debido a la posición', category: 'Mecánica' },
        { name: 'Segunda Ley de Newton', formula: 'F = ma', description: 'Fuerza = masa × aceleración', category: 'Mecánica' },
        { name: 'Trabajo', formula: 'W = Fd', description: 'Trabajo = fuerza × distancia', category: 'Mecánica' },
        { name: 'Potencia', formula: 'P = W/t', description: 'Potencia = trabajo / tiempo', category: 'Mecánica' },
        { name: 'Momento', formula: 'p = mv', description: 'Momento = masa × velocidad', category: 'Mecánica' },
        { name: 'Ley de Gravitación Universal', formula: 'F = G(m₁m₂)/r²', description: 'Fuerza gravitacional entre dos masas', category: 'Mecánica' },
        { name: 'Velocidad', formula: 'v = d/t', description: 'Velocidad = distancia / tiempo', category: 'Cinemática' },
        { name: 'Aceleración', formula: 'a = Δv/Δt', description: 'Cambio de velocidad en el tiempo', category: 'Cinemática' },
        { name: 'Ecuación de Movimiento', formula: 'd = v₀t + (1/2)at²', description: 'Distancia con aceleración constante', category: 'Cinemática' },
        { name: 'Ecuación de Velocidad Final', formula: 'v = v₀ + at', description: 'Velocidad final con aceleración', category: 'Cinemática' },
        { name: 'Ecuación de Velocidad-Distancia', formula: 'v² = v₀² + 2ad', description: 'Relación velocidad-distancia', category: 'Cinemática' },
        { name: 'Densidad', formula: 'ρ = m/V', description: 'Densidad = masa / volumen', category: 'Mecánica' },
        { name: 'Presión', formula: 'P = F/A', description: 'Presión = fuerza / área', category: 'Fluidos' },
        { name: 'Ley de Hooke', formula: 'F = -kx', description: 'Fuerza de un resorte', category: 'Mecánica' },
        { name: 'Impulso', formula: 'J = FΔt', description: 'Impulso = fuerza × tiempo', category: 'Mecánica' },
        { name: 'Energía de Einstein', formula: 'E = mc²', description: 'Equivalencia masa-energía', category: 'Relatividad' },
        { name: 'Ley de Coulomb', formula: 'F = k(q₁q₂)/r²', description: 'Fuerza electrostática', category: 'Electromagnetismo' },
        { name: 'Ley de Ohm', formula: 'V = IR', description: 'Voltaje = corriente × resistencia', category: 'Electricidad' },
        { name: 'Potencia Eléctrica', formula: 'P = VI', description: 'Potencia = voltaje × corriente', category: 'Electricidad' },
        { name: 'Energía Eléctrica', formula: 'E = Pt', description: 'Energía = potencia × tiempo', category: 'Electricidad' },
        { name: 'Resistencias en Serie', formula: 'R_total = R₁ + R₂ + R₃...', description: 'Resistencia total en serie', category: 'Electricidad' },
        { name: 'Resistencias en Paralelo', formula: '1/R_total = 1/R₁ + 1/R₂ + 1/R₃...', description: 'Resistencia total en paralelo', category: 'Electricidad' },
        { name: 'Campo Eléctrico', formula: 'E = F/q', description: 'Campo eléctrico = fuerza / carga', category: 'Electromagnetismo' },
        { name: 'Capacitancia', formula: 'C = Q/V', description: 'Capacitancia = carga / voltaje', category: 'Electricidad' },
        { name: 'Energía en Capacitor', formula: 'E = (1/2)CV²', description: 'Energía almacenada en capacitor', category: 'Electricidad' },
        { name: 'Frecuencia', formula: 'f = 1/T', description: 'Frecuencia = 1 / período', category: 'Ondas' },
        { name: 'Velocidad de Onda', formula: 'v = fλ', description: 'Velocidad = frecuencia × longitud de onda', category: 'Ondas' },
        { name: 'Ley de Snell', formula: 'n₁sin(θ₁) = n₂sin(θ₂)', description: 'Refracción de la luz', category: 'Óptica' },
        { name: 'Ley de Lentes Delgadas', formula: '1/f = 1/d_o + 1/d_i', description: 'Relación focal en lentes', category: 'Óptica' },
        { name: 'Magnitud Aumento', formula: 'm = -d_i/d_o', description: 'Aumento en lentes', category: 'Óptica' },
        { name: 'Energía de Fotón', formula: 'E = hf', description: 'Energía = constante Planck × frecuencia', category: 'Cuántica' },
        { name: 'Efecto Fotoeléctrico', formula: 'E_k = hf - φ', description: 'Energía cinética de electrones', category: 'Cuántica' },
        { name: 'Longitud de Onda de De Broglie', formula: 'λ = h/p', description: 'Dualidad onda-partícula', category: 'Cuántica' },
        { name: 'Primera Ley Termodinámica', formula: 'ΔU = Q - W', description: 'Conservación de energía', category: 'Termodinámica' },
        { name: 'Calor Específico', formula: 'Q = mcΔT', description: 'Calor = masa × calor específico × cambio temp', category: 'Termodinámica' },
        { name: 'Dilatación Lineal', formula: 'ΔL = αL₀ΔT', description: 'Cambio de longitud por temperatura', category: 'Termodinámica' },
        { name: 'Ley de Gases Ideales', formula: 'PV = nRT', description: 'Presión × volumen = moles × R × temperatura', category: 'Termodinámica' },
        { name: 'Ecuación de Bernoulli', formula: 'P + (1/2)ρv² + ρgh = constante', description: 'Conservación energía en fluidos', category: 'Fluidos' },
        { name: 'Ecuación de Continuidad', formula: 'A₁v₁ = A₂v₂', description: 'Flujo en tubo', category: 'Fluidos' },
        { name: 'Fuerza de Empuje', formula: 'F_e = ρVg', description: 'Principio de Arquímedes', category: 'Fluidos' },
        { name: 'Tensión Superficial', formula: 'γ = F/L', description: 'Tensión = fuerza / longitud', category: 'Fluidos' },
        { name: 'Ley de Stefan-Boltzmann', formula: 'P = σAT⁴', description: 'Radiación de cuerpo negro', category: 'Termodinámica' },
        { name: 'Ley de Wien', formula: 'λ_max = b/T', description: 'Longitud de onda máxima', category: 'Termodinámica' },
        { name: 'Período de Péndulo', formula: 'T = 2π√(L/g)', description: 'Período de oscilación', category: 'Oscilaciones' },
        { name: 'Frecuencia Angular', formula: 'ω = 2πf', description: 'Velocidad angular', category: 'Oscilaciones' },
        { name: 'Fuerza Centrípeta', formula: 'F_c = mv²/r', description: 'Fuerza hacia el centro', category: 'Movimiento Circular' },
        { name: 'Aceleración Centrípeta', formula: 'a_c = v²/r', description: 'Aceleración circular', category: 'Movimiento Circular' },
        { name: 'Velocidad Angular', formula: 'ω = v/r', description: 'Velocidad angular = velocidad / radio', category: 'Movimiento Circular' },
        { name: 'Momento de Inercia', formula: 'I = mr²', description: 'Resistencia a rotación', category: 'Rotación' }
    ],
    
    // Chemistry Formulas (50)
    chemistry: [
        { name: 'Masa Molar', formula: 'M = m/n', description: 'Masa molar = masa / moles', category: 'Estequiometría' },
        { name: 'Número de Moles', formula: 'n = m/M', description: 'Moles = masa / masa molar', category: 'Estequiometría' },
        { name: 'Número de Avogadro', formula: 'N = n × N_A', description: 'N_A = 6.022×10²³', category: 'Estequiometría' },
        { name: 'Concentración Molar', formula: 'M = n/V', description: 'Molaridad = moles / litros', category: 'Soluciones' },
        { name: 'Dilución', formula: 'M₁V₁ = M₂V₂', description: 'Relación de dilución', category: 'Soluciones' },
        { name: 'Porcentaje Masa', formula: '%m = (m_soluto/m_solución) × 100', description: 'Concentración en %', category: 'Soluciones' },
        { name: 'Fracción Molar', formula: 'X = n_componente/n_total', description: 'Proporción molar', category: 'Soluciones' },
        { name: 'Densidad', formula: 'd = m/V', description: 'Densidad = masa / volumen', category: 'Propiedades' },
        { name: 'Ley de Gases Ideales', formula: 'PV = nRT', description: 'Ecuación de estado', category: 'Gases' },
        { name: 'Ley de Boyle', formula: 'P₁V₁ = P₂V₂', description: 'A temperatura constante', category: 'Gases' },
        { name: 'Ley de Charles', formula: 'V₁/T₁ = V₂/T₂', description: 'A presión constante', category: 'Gases' },
        { name: 'Ley de Gay-Lussac', formula: 'P₁/T₁ = P₂/T₂', description: 'A volumen constante', category: 'Gases' },
        { name: 'Ley Combinada Gases', formula: '(P₁V₁)/T₁ = (P₂V₂)/T₂', description: 'Combinación de leyes', category: 'Gases' },
        { name: 'Presión Parcial', formula: 'P_i = X_i × P_total', description: 'Ley de Dalton', category: 'Gases' },
        { name: 'Densidad de Gas', formula: 'd = (PM)/(RT)', description: 'Densidad en condiciones variables', category: 'Gases' },
        { name: 'Velocidad Cuadrática Media', formula: 'v_rms = √(3RT/M)', description: 'Velocidad promedio moléculas', category: 'Gases' },
        { name: 'Energía de Ionización', formula: 'E = 13.6(Z²/n²) eV', description: 'Energía para remover electrón', category: 'Átomica' },
        { name: 'Ecuación de Planck', formula: 'E = hf', description: 'Energía de fotón', category: 'Cuántica' },
        { name: 'Ecuación de Einstein', formula: 'E = hf - φ', description: 'Efecto fotoeléctrico', category: 'Cuántica' },
        { name: 'Longitud de Onda', formula: 'λ = c/f', description: 'Relación onda-frecuencia', category: 'Espectroscopia' },
        { name: 'Energía de Enlace', formula: 'ΔH = Σ(enlaces rotos) - Σ(enlaces formados)', description: 'Cambio entálpico', category: 'Termoquímica' },
        { name: 'Ecuación de Arrhenius', formula: 'k = Ae^(-E_a/RT)', description: 'Constante de velocidad', category: 'Cinética' },
        { name: 'Velocidad de Reacción', formula: 'v = k[A]^m[B]^n', description: 'Ley de velocidad', category: 'Cinética' },
        { name: 'Vida Media', formula: 't_{1/2} = 0.693/k', description: 'Reacción de primer orden', category: 'Cinética' },
        { name: 'Constante de Equilibrio', formula: 'K_c = [productos]/[reactivos]', description: 'Equilibrio químico', category: 'Equilibrio' },
        { name: 'Cociente de Reacción', formula: 'Q = [productos]/[reactivos]', description: 'Estado actual', category: 'Equilibrio' },
        { name: 'Principio de Le Chatelier', formula: 'K_p = K_c(RT)^Δn', description: 'Relación K_p y K_c', category: 'Equilibrio' },
        { name: 'pH', formula: 'pH = -log[H⁺]', description: 'Acidez', category: 'Ácido-Base' },
        { name: 'pOH', formula: 'pOH = -log[OH⁻]', description: 'Basicidad', category: 'Ácido-Base' },
        { name: 'Relación pH-pOH', formula: 'pH + pOH = 14', description: 'A 25°C', category: 'Ácido-Base' },
        { name: 'Constante de Ionización', formula: 'K_a = [H⁺][A⁻]/[HA]', description: 'Ácido débil', category: 'Ácido-Base' },
        { name: 'pK_a', formula: 'pK_a = -log(K_a)', description: 'Fuerza ácida', category: 'Ácido-Base' },
        { name: 'Ecuación Henderson-Hasselbalch', formula: 'pH = pK_a + log([A⁻]/[HA])', description: 'Buffer', category: 'Ácido-Base' },
        { name: 'Producto Iónico Agua', formula: 'K_w = [H⁺][OH⁻] = 1×10⁻¹⁴', description: 'A 25°C', category: 'Ácido-Base' },
        { name: 'Entalpía de Reacción', formula: 'ΔH = H_productos - H_reactivos', description: 'Cambio entálpico', category: 'Termoquímica' },
        { name: 'Entropía de Reacción', formula: 'ΔS = S_productos - S_reactivos', description: 'Cambio entrópico', category: 'Termoquímica' },
        { name: 'Energía Libre Gibbs', formula: 'ΔG = ΔH - TΔS', description: 'Espontaneidad', category: 'Termoquímica' },
        { name: 'Relación ΔG-K', formula: 'ΔG° = -RT ln(K)', description: 'Energía libre estándar', category: 'Termoquímica' },
        { name: 'Ecuación de Nernst', formula: 'E = E° - (RT/nF)ln(Q)', description: 'Potencial celda', category: 'Electroquímica' },
        { name: 'Ley de Faraday', formula: 'm = (QM)/(nF)', description: 'Masa depositada', category: 'Electroquímica' },
        { name: 'Carga Eléctrica', formula: 'Q = It', description: 'Coulombios', category: 'Electroquímica' },
        { name: 'Conductividad', formula: 'κ = 1/R', description: 'Inversa resistencia', category: 'Electroquímica' },
        { name: 'Presión Osmótica', formula: 'π = MRT', description: 'Propiedades coligativas', category: 'Soluciones' },
        { name: 'Elevación Ebulloscópica', formula: 'ΔT_e = K_e × m', description: 'Aumento punto ebullición', category: 'Soluciones' },
        { name: 'Descenso Crioscópico', formula: 'ΔT_f = K_f × m', description: 'Disminución punto fusión', category: 'Soluciones' },
        { name: 'Ley de Raoult', formula: 'P_solución = X_solvente × P°_solvente', description: 'Presión vapor', category: 'Soluciones' },
        { name: 'Molalidad', formula: 'm = n_soluto/kg_solvente', description: 'Concentración molal', category: 'Soluciones' },
        { name: 'Normalidad', formula: 'N = (n × M)', description: 'Equivalentes por litro', category: 'Soluciones' },
        { name: 'ppm', formula: 'ppm = (mg_soluto/L_solución)', description: 'Partes por millón', category: 'Soluciones' },
        { name: 'Rendimiento', formula: '%R = (real/teórico) × 100', description: 'Porcentaje rendimiento', category: 'Estequiometría' }
    ]
};

// ========================================
// CALCULATOR FUNCTIONS
// ========================================

class ScientificCalculator {
    static degreesToRadians(degrees) {
        return degrees * (Math.PI / 180);
    }

    static evaluate(expression) {
        try {
            let original = expression;
            let normalized = expression.toLowerCase();
            
            // Replace π and pi with actual value
            normalized = normalized.replace(/π/g, Math.PI.toString());
            normalized = normalized.replace(/\bpi\b/g, Math.PI.toString());
            
            // Replace e constant
            normalized = normalized.replace(/\be\b(?!\w)/g, Math.E.toString());
            
            // Handle variable assignments like "x = 1+1" or "y = 5"
            const assignmentMatch = normalized.match(/^([a-z])\s*=\s*(.+)$/);
            if (assignmentMatch) {
                const variable = assignmentMatch[1];
                const valueExpr = assignmentMatch[2];
                try {
                    // Evaluate the right side recursively
                    const evalResult = ScientificCalculator.evaluate(valueExpr);
                    return {
                        type: 'assignment',
                        variable: variable,
                        value: evalResult.result,
                        expression: `${variable} = ${valueExpr}`,
                        result: evalResult.result
                    };
                } catch (error) {
                    throw new Error(`No se pudo evaluar: ${valueExpr}`);
                }
            }

            // Natural language processing for calculations
            // Suma/addition
            const sumaMatch = normalized.match(/(?:cuanto es |cual es |calcula )?(?:la )?suma (?:de )?(\d+\.?\d*)\s*(?:y|mas|\+)\s*(\d+\.?\d*)/);
            if (sumaMatch) {
                const [, a, b] = sumaMatch;
                const result = parseFloat(a) + parseFloat(b);
                return { result, type: 'calculation', expression: `${a} + ${b}` };
            }

            // Resta/subtraction
            const restaMatch = normalized.match(/(?:cuanto es |cual es |calcula )?(?:la )?resta (?:de )?(\d+\.?\d*)\s*(?:y|menos|\-)\s*(\d+\.?\d*)/);
            if (restaMatch) {
                const [, a, b] = restaMatch;
                const result = parseFloat(a) - parseFloat(b);
                return { result, type: 'calculation', expression: `${a} - ${b}` };
            }

            // Multiplicación/multiplication
            const multMatch = normalized.match(/(?:cuanto es |cual es |calcula )?(?:la )?(?:multiplicaci[oó]n (?:de )?)?(\d+\.?\d*)\s*(?:por|x|×|\*|multiplicado por)\s*(\d+\.?\d*)/);
            if (multMatch) {
                const [, a, b] = multMatch;
                const result = parseFloat(a) * parseFloat(b);
                return { result, type: 'calculation', expression: `${a} × ${b}` };
            }

            // División/division
            const divMatch = normalized.match(/(?:cuanto es |cual es |calcula )?(?:la )?divisi[oó]n (?:de )?(\d+\.?\d*)\s*(?:entre|dividido por|\/)\s*(\d+\.?\d*)/);
            if (divMatch) {
                const [, a, b] = divMatch;
                const result = parseFloat(a) / parseFloat(b);
                return { result, type: 'calculation', expression: `${a} ÷ ${b}` };
            }

            // Raíz cuadrada (natural language)
            const raizMatch = normalized.match(/(?:cual es |cuanto es )?(?:la )?ra[ií]z (?:cuadrada )?(?:de )?(\d+\.?\d*)/);
            if (raizMatch) {
                const num = parseFloat(raizMatch[1]);
                const result = Math.sqrt(num);
                return { result, type: 'calculation', expression: `√${num}` };
            }

            // Seno en grados (natural language)
            const senoMatch = normalized.match(/(?:cual es |cuanto es )?(?:el )?seno (?:de )?(\d+\.?\d*)/);
            if (senoMatch) {
                const degrees = parseFloat(senoMatch[1]);
                const result = Math.sin(this.degreesToRadians(degrees));
                return { result, type: 'trigonometry', expression: `sen(${degrees}°)` };
            }

            // Coseno en grados (natural language)
            const cosenoMatch = normalized.match(/(?:cual es |cuanto es )?(?:el )?coseno (?:de )?(\d+\.?\d*)/);
            if (cosenoMatch) {
                const degrees = parseFloat(cosenoMatch[1]);
                const result = Math.cos(this.degreesToRadians(degrees));
                return { result, type: 'trigonometry', expression: `cos(${degrees}°)` };
            }

            // Tangente en grados (natural language)
            const tangenteMatch = normalized.match(/(?:cual es |cuanto es )?(?:la )?tangente (?:de )?(\d+\.?\d*)/);
            if (tangenteMatch) {
                const degrees = parseFloat(tangenteMatch[1]);
                const result = Math.tan(this.degreesToRadians(degrees));
                return { result, type: 'trigonometry', expression: `tan(${degrees}°)` };
            }

            // Potencia (natural language)
            const potenciaMatch = normalized.match(/(?:cuanto es )?(\d+\.?\d*)\s*(?:elevado a|a la potencia de|a la)\s*(\d+\.?\d*)/);
            if (potenciaMatch) {
                const [, base, exp] = potenciaMatch;
                const result = Math.pow(parseFloat(base), parseFloat(exp));
                return { result, type: 'calculation', expression: `${base}^${exp}` };
            }

            // Normalize mathematical expression
            normalized = normalized
                // Handle "x = expression" format (assignment) - IMPROVED
                .replace(/^([xyz])\s*=\s*(.+)$/i, (match, variable, expr) => {
                    // Evaluate the right side first
                    try {
                        let rightSide = expr
                            .replace(/\bpi\b/g, 'Math.PI')
                            .replace(/π/g, 'Math.PI')
                            .replace(/\s*x\s*/g, '*'); // Handle multiplication
                        const value = eval(rightSide);
                        // Return a special marker that we'll detect later
                        return `__ASSIGN__${variable}__${value}`;
                    } catch {
                        return match;
                    }
                })
                // Pi variations
                .replace(/\bpi\b/g, 'Math.PI')
                .replace(/π/g, 'Math.PI')
                // Implicit multiplication with variables: 2x → 2*x, 3y → 3*y
                .replace(/(\d+\.?\d*)([xyz])/g, '$1*$2')
                // Multiplication signs: x * y, 2 * 3
                .replace(/\s*x\s*/g, '*')  // "2 x 3" → "2 * 3"
                // Implicit multiplication: 2pi → 2*pi
                .replace(/(\d+\.?\d*)(Math\.PI)/g, '$1*$2')
                // Standard operators
                .replace(/×/g, '*')
                .replace(/÷/g, '/')
                .replace(/√/g, 'sqrt')
                .replace(/raiz\s+de\s+(\d+\.?\d*)/g, 'Math.sqrt($1)')
                .replace(/sqrt\(([^)]+)\)/g, 'Math.sqrt($1)')
                .replace(/sqrt\s+(\d+\.?\d*)/g, 'Math.sqrt($1)')
                .replace(/\^/g, '**')
                // Trigonometry in DEGREES
                .replace(/sen\((\d+\.?\d*)\)/g, (match, deg) => `Math.sin(${parseFloat(deg) * Math.PI / 180})`)
                .replace(/cos\((\d+\.?\d*)\)/g, (match, deg) => `Math.cos(${parseFloat(deg) * Math.PI / 180})`)
                .replace(/tan\((\d+\.?\d*)\)/g, (match, deg) => `Math.tan(${parseFloat(deg) * Math.PI / 180})`)
                .replace(/sin\((\d+\.?\d*)\)/g, (match, deg) => `Math.sin(${parseFloat(deg) * Math.PI / 180})`)
                .replace(/log/g, 'Math.log10')
                .replace(/ln/g, 'Math.log')
                .replace(/abs/g, 'Math.abs')
                .replace(/ceil/g, 'Math.ceil')
                .replace(/floor/g, 'Math.floor')
                .replace(/round/g, 'Math.round')
                .replace(/exp/g, 'Math.exp')
                .replace(/\be\b(?![a-z])/g, 'Math.E');

            console.log('📐 Calculator normalized:', normalized);
            
            // Check if it's a variable assignment
            const assignMatch = normalized.match(/^__ASSIGN__([xyz])__(.+)$/);
            if (assignMatch) {
                const variable = assignMatch[1];
                const value = parseFloat(assignMatch[2]);
                return { 
                    result: value, 
                    type: 'assignment', 
                    variable: variable,
                    expression: `${variable} = ${value}`
                };
            }

            // Solve simple algebra (x and y) - improved patterns
            // Pattern: 2x + 3 = 7, 5x - 2 = 13, x + 5 = 10, 3y + 2 = 11
            const algebraXMatch = normalized.match(/(\d*\.?\d*)\*?x\s*([+\-])\s*(\d+\.?\d*)\s*=\s*(\d+\.?\d*)/);
            const algebraYMatch = normalized.match(/(\d*\.?\d*)\*?y\s*([+\-])\s*(\d+\.?\d*)\s*=\s*(\d+\.?\d*)/);
            
            // x^2 = 16, x² = 25 (cuadráticas simples)
            const algebraXSquare = normalized.match(/x[\^²]\s*2?\s*=\s*(\d+\.?\d*)/);
            if (!algebraXSquare) {
                const xs2 = normalized.match(/x\*\*2\s*=\s*(\d+\.?\d*)/);
                if (xs2) {
                    const val = parseFloat(xs2[1]);
                    const sol = Math.sqrt(val);
                    return { result: sol, type: 'algebra', equation: original, variable: 'x',
                        steps: `x² = ${val}\nx = ±√${val}\nx₁ = ${sol}, x₂ = ${-sol}` };
                }
            }
            if (algebraXSquare) {
                const val = parseFloat(algebraXSquare[1]);
                const sol = Math.sqrt(val);
                return { result: sol, type: 'algebra', equation: original, variable: 'x',
                    steps: `x² = ${val}\nx = ±√${val}\nx₁ = ${sol.toFixed(4)}, x₂ = ${(-sol).toFixed(4)}` };
            }
            
            // x/2 = 5
            const algebraXDiv = normalized.match(/x\s*\/\s*(\d+\.?\d*)\s*=\s*(\d+\.?\d*)/);
            if (algebraXDiv) {
                const div = parseFloat(algebraXDiv[1]), res = parseFloat(algebraXDiv[2]);
                const sol = res * div;
                return { result: sol, type: 'algebra', equation: original, variable: 'x',
                    steps: `x ÷ ${div} = ${res}\nx = ${res} × ${div}\nx = ${sol}` };
            }
            
            // 2/x = 4
            const algebraDivX = normalized.match(/(\d+\.?\d*)\s*\/\s*x\s*=\s*(\d+\.?\d*)/);
            if (algebraDivX) {
                const num = parseFloat(algebraDivX[1]), res = parseFloat(algebraDivX[2]);
                const sol = num / res;
                return { result: sol, type: 'algebra', equation: original, variable: 'x',
                    steps: `${num} ÷ x = ${res}\nx = ${num} ÷ ${res}\nx = ${sol}` };
            }
            
            // x + 5 = 10 or x - 3 = 7
            const algebraXLeft = normalized.match(/^x\s*([+\-])\s*(\d+\.?\d*)\s*=\s*(\d+\.?\d*)$/);
            if (algebraXLeft) {
                const op = algebraXLeft[1], b = parseFloat(algebraXLeft[2]), res = parseFloat(algebraXLeft[3]);
                const sol = op === '+' ? res - b : res + b;
                return { result: sol, type: 'algebra', equation: original, variable: 'x',
                    steps: `x ${op} ${b} = ${res}\nx = ${res} ${op === '+' ? '-' : '+'} ${b}\nx = ${sol}` };
            }
            
            // 5 + x = 10
            const algebraXRight = normalized.match(/^(\d+\.?\d*)\s*\+\s*x\s*=\s*(\d+\.?\d*)$/);
            if (algebraXRight) {
                const a = parseFloat(algebraXRight[1]), res = parseFloat(algebraXRight[2]);
                const sol = res - a;
                return { result: sol, type: 'algebra', equation: original, variable: 'x',
                    steps: `${a} + x = ${res}\nx = ${res} - ${a}\nx = ${sol}` };
            }
            
            if (algebraXMatch || algebraYMatch) {
                const match = algebraXMatch || algebraYMatch;
                const variable = algebraXMatch ? 'x' : 'y';
                const [, a, op, b, result] = match;
                const coef = parseFloat(a || 1);
                const constant = parseFloat(b);
                const target = parseFloat(result);
                
                let solution;
                if (op === '+') {
                    solution = (target - constant) / coef;
                } else {
                    solution = (target + constant) / coef;
                }
                return { result: solution, type: 'algebra', equation: original, variable,
                    steps: `${coef}${variable} ${op} ${constant} = ${target}\n${coef}${variable} = ${op === '+' ? target + ' - ' + constant : target + ' + ' + constant}\n${variable} = ${solution}` };
            }
            
            // Simple algebra: just "x = 5" or "2x = 10" or "3y = 15"
            const simpleAlgebraX = normalized.match(/(\d*\.?\d*)\*?x\s*=\s*(\d+\.?\d*)/);
            const simpleAlgebraY = normalized.match(/(\d*\.?\d*)\*?y\s*=\s*(\d+\.?\d*)/);
            
            if (simpleAlgebraX || simpleAlgebraY) {
                const match = simpleAlgebraX || simpleAlgebraY;
                const variable = simpleAlgebraX ? 'x' : 'y';
                const [, a, result] = match;
                const coef = parseFloat(a || 1);
                const target = parseFloat(result);
                const solution = coef === 1 ? target : target / coef;
                return { result: solution, type: 'algebra', equation: original, variable,
                    steps: coef === 1 ? `x = ${solution}` : `${coef}x = ${target}\nx = ${target} ÷ ${coef}\nx = ${solution}` };
            }

            // Evaluate mathematical expression
            const result = eval(normalized);
            return { result, type: 'calculation', expression: original };
            
        } catch (error) {
            throw new Error('Error en el cálculo: ' + error.message);
        }
    }

    static factorial(n) {
        if (n === 0 || n === 1) return 1;
        return n * this.factorial(n - 1);
    }
}

// ========================================
// AI RESPONSE SYSTEM
// ========================================

class AISystem {
    constructor() {
        this.responses = {
            // Multilingual greetings
            greetings: {
                es: ['¡Hola! Soy Stroburry IA. ¿En qué puedo ayudarte hoy? 🍓', '¡Hola! ¿Cómo estás? Estoy aquí para lo que necesites.', '¡Saludos! ¿Qué puedo hacer por ti hoy?', '¡Hola! Un placer ayudarte. ¿Qué necesitas?'],
                en: ['Hello! I\'m Stroburry IA. How can I help you today? 🍓', 'Hi there! How are you? I\'m here to assist you.', 'Greetings! What can I do for you today?', 'Hello! Nice to help you. What do you need?'],
                fr: ['Bonjour! Je suis Stroburry IA. Comment puis-je vous aider aujourd\'hui? 🍓', 'Salut! Comment allez-vous? Je suis là pour vous aider.', 'Bonjour! Que puis-je faire pour vous aujourd\'hui?', 'Salut! Ravi de vous aider. De quoi avez-vous besoin?'],
                de: ['Hallo! Ich bin Stroburry IA. Wie kann ich Ihnen heute helfen? 🍓', 'Hallo! Wie geht es Ihnen? Ich bin hier um zu helfen.', 'Grüße! Was kann ich heute für Sie tun?', 'Hallo! Schön, Ihnen zu helfen. Was brauchen Sie?'],
                ko: ['안녕하세요! 저는 Stroburry IA입니다. 오늘 무엇을 도와드릴까요? 🍓', '안녕! 어떻게 지내세요? 도와드리겠습니다.', '반갑습니다! 오늘 무엇을 도와드릴까요?', '안녕하세요! 도와드리게 되어 기쁩니다. 무엇이 필요하세요?']
            },
            thanks: {
                es: ['¡De nada! ¿Hay algo más en lo que pueda ayudarte? 😊', '¡Con mucho gusto! ¿Necesitas algo más?', '¡Para eso estoy aquí! ¿Algo más?', '¡Un placer ayudarte! ¿Necesitas algo más?'],
                en: ['You\'re welcome! Is there anything else I can help you with? 😊', 'My pleasure! Do you need anything else?', 'That\'s what I\'m here for! Anything else?', 'Happy to help! Need anything else?'],
                fr: ['De rien! Y a-t-il autre chose que je puisse faire pour vous? 😊', 'Avec plaisir! Avez-vous besoin d\'autre chose?', 'C\'est pour ça que je suis là! Autre chose?', 'Ravi de vous aider! Besoin d\'autre chose?'],
                de: ['Gern geschehen! Kann ich Ihnen noch mit etwas helfen? 😊', 'Mit Vergnügen! Brauchen Sie noch etwas?', 'Dafür bin ich da! Noch etwas?', 'Gerne geholfen! Brauchen Sie noch etwas?'],
                ko: ['천만에요! 다른 도움이 필요하세요? 😊', '기쁘게 도와드렸습니다! 더 필요한 것이 있나요?', '제가 여기 있는 이유입니다! 다른 것?', '도와드려서 기쁩니다! 더 필요한가요?']
            },
            farewell: {
                es: ['¡Hasta luego! Que tengas un excelente día. 👋', '¡Adiós! Vuelve cuando necesites ayuda. 😊', '¡Nos vemos! Cuídate mucho.', '¡Chao! Siempre estaré aquí para ayudarte.'],
                en: ['Goodbye! Have a great day. 👋', 'See you! Come back whenever you need help. 😊', 'Take care! See you soon.', 'Bye! I\'ll always be here to help.'],
                fr: ['Au revoir! Passez une excellente journée. 👋', 'À bientôt! Revenez quand vous aurez besoin d\'aide. 😊', 'Prenez soin de vous! À bientôt.', 'Salut! Je serai toujours là pour vous aider.'],
                de: ['Auf Wiedersehen! Haben Sie einen schönen Tag. 👋', 'Bis bald! Kommen Sie zurück wenn Sie Hilfe brauchen. 😊', 'Passen Sie auf sich auf! Bis bald.', 'Tschüss! Ich bin immer hier um zu helfen.'],
                ko: ['안녕히 가세요! 좋은 하루 보내세요. 👋', '또 봐요! 도움이 필요할 때 다시 오세요. 😊', '조심하세요! 곧 봐요.', '안녕! 항상 도와드리겠습니다.']
            },
            unknown: ['Interesante pregunta. Déjame buscar eso para ti.', 'No estoy completamente seguro, pero voy a buscar información.', 'Esa es una buena pregunta.']
        };
    }

    async generateResponse(message, specialty, mode) {
        // Detect language from message to respond in the same language
        const detectedLang = this.detectLanguageFromMessage(message);
        
        // Check for blocked words
        const hasBlockedWord = STATE.blockedWords.some(word => 
            message.toLowerCase().includes(word.toLowerCase())
        );
        
        if (hasBlockedWord) {
            const msgs = {
                es: 'Lo siento, tu mensaje contiene una palabra bloqueada.',
                en: 'Sorry, your message contains a blocked word.',
                fr: 'Désolé, votre message contient un mot bloqué.',
                de: 'Entschuldigung, Ihre Nachricht enthält ein blockiertes Wort.',
                ko: '죄송합니다. 메시지에 차단된 단어가 포함되어 있습니다.'
            };
            return msgs[detectedLang] || msgs.es;
        }

        // Check learned data first (with flexible matching)
        const learned = this.checkLearnedData(message);
        if (learned) {
            return learned;
        }

        // Try to calculate
        if (this.isCalculation(message)) {
            try {
                const calc = ScientificCalculator.evaluate(message);
                if (calc.type === 'algebra') {
                    const variable = calc.variable || 'x';
                    return `Resolviendo: ${calc.equation}\n\nResultado: ${variable} = ${calc.result}`;
                } else if (message.toLowerCase().match(/^[xyz]\s*=/)) {
                    // Variable assignment like "x = 1+1"
                    const varMatch = message.match(/^([xyz])\s*=/i);
                    if (varMatch) {
                        return `Asignación: ${varMatch[1]} = ${calc.result}`;
                    }
                } else if (/\bpi\b|π/.test(message.toLowerCase())) {
                    // If asking about pi
                    return `Cálculo: ${calc.expression || message}\n\nResultado: ${calc.result}\n\n💡 π (pi) ≈ 3.14159265359`;
                } else {
                    return `Cálculo: ${calc.expression || message}\n\nResultado: ${calc.result}`;
                }
            } catch (error) {
                console.error('Calculation error:', error);
                return 'Error en el cálculo. Verifica la sintaxis.\n\n💡 Ejemplos: "2+2", "seno de 30", "2x+5=15", "pi", "x=1+1"';
            }
        }

        // Check for formula request
        const formulaResponse = this.findFormula(message);
        if (formulaResponse) {
            return formulaResponse;
        }

        // Try to get contextual response
        const response = await this.generateContextualResponse(message, specialty, mode, detectedLang);
        
        // Check if response indicates unknown knowledge
        const isGenericResponse = this.isGenericResponse(response);
        
        console.log('===== DEBUG SAVE QUESTION =====');
        console.log('Message:', message);
        console.log('Response:', response.substring(0, 150));
        console.log('Is Generic?', isGenericResponse);
        
        // Save unknown questions when response is generic
        // Exclude only very obvious non-questions
        const isGreeting = /^(hola|hello|hi|hey|bonjour|salut|hallo|guten|안녕)\s*$/i.test(message.trim());
        const isThanks = /^(gracias|thanks|thank you|merci|danke|감사)\s*$/i.test(message.trim());
        const isFarewell = /^(adiós|adios|goodbye|bye|au revoir|chao|잘)\s*$/i.test(message.trim());
        
        console.log('Filters:', { isGreeting, isThanks, isFarewell });
        
        if (isGenericResponse && !isGreeting && !isThanks && !isFarewell) {
            console.log('✅✅✅ SAVING QUESTION:', message);
            this.saveUnknownQuestion(message);
            console.log('Current unknown questions:', STATE.unknownQuestions.length);
            
            const tipMessages = {
                es: '\n\n💡 Tip: Si conoces la respuesta, puedes enseñármela en el modo Admin.',
                en: '\n\n💡 Tip: If you know the answer, you can teach me in Admin mode.',
                fr: '\n\n💡 Astuce: Si vous connaissez la réponse, vous pouvez me l\'enseigner en mode Admin.',
                de: '\n\n💡 Tipp: Wenn Sie die Antwort kennen, können Sie es mir im Admin-Modus beibringen.',
                ko: '\n\n💡 팁: 답을 알고 있다면 관리자 모드에서 가르쳐주실 수 있습니다.'
            };
            
            return response + (tipMessages[STATE.currentLanguage] || tipMessages.es);
        } else {
            console.log('❌❌❌ NOT SAVING - Why?', 
                !isGenericResponse ? 'Not generic response' :
                isGreeting ? 'Is greeting' :
                isThanks ? 'Is thanks' :
                isFarewell ? 'Is farewell' : 'Unknown'
            );
        }
        console.log('===============================');
        
        return response;
    }

    isGenericResponse(response) {
        const genericPhrases = [
            // Wikipedia errors
            'no encontré información',
            'intenta con otro término',
            'no se encontró información',
            "couldn't find",
            "didn't find information",
            'try another term',
            // Spanish - General
            'interesante pregunta',
            'no estoy completamente seguro',
            'buena pregunta',
            'podría darme más contexto',
            'podrías darme más contexto',
            'déjame darte mi perspectiva',
            'dejame darte mi perspectiva',
            'hay varios aspectos',
            'varios aspectos a considerar',
            'entiendo lo que me preguntas',
            'esa es una buena pregunta',
            // Spanish - Math
            'ese es un concepto muy interesante',
            'podrías darme más detalles',
            'matemáticamente hablando',
            'hay varias formas de abordar',
            'qué específicamente te interesa',
            'me encanta ayudar con matemáticas',
            // Spanish - Science
            'punto de vista científico',
            'esto es fascinante',
            'qué aspecto específico te interesa',
            'la ciencia nos dice',
            'muchos factores a considerar',
            'tema científico muy interesante',
            'qué parte quieres explorar',
            // English - General
            'interesting question',
            'could you give me more context',
            'good question',
            'several aspects',
            'let me give you my perspective',
            'i understand what you',
            "that's a good question",
            // English - Math
            'very interesting concept',
            'could you give me more details',
            'mathematically speaking',
            'several ways to approach',
            'what specifically interests you',
            'i love helping with math',
            // English - Science
            'scientific point of view',
            'this is fascinating',
            'what specific aspect interests',
            'science tells us',
            'many factors to consider',
            'very interesting scientific topic',
            'what part do you want to explore',
            // French
            'question intéressante',
            'pourriez-vous me donner',
            'laissez-moi vous donner',
            'plusieurs aspects',
            'je comprends ce que',
            'concept très intéressant',
            'mathématiquement parlant',
            'plusieurs façons',
            'point de vue scientifique',
            'c\'est fascinant',
            // German
            'interessante frage',
            'könnten sie mir mehr',
            'lassen sie mich',
            'mehrere aspekte',
            'ich verstehe was',
            'sehr interessantes konzept',
            'mathematisch gesehen',
            'mehrere möglichkeiten',
            'wissenschaftlicher sicht',
            'das ist faszinierend',
            // Korean
            '흥미로운 질문',
            '더 많은 맥락',
            '제 관점',
            '여러 측면',
            '매우 흥미로운 개념',
            '수학적으로 말하면',
            '여러 방법',
            '과학적 관점',
            '매우 흥미롭습니다'
        ];
        
        const lowerResponse = response.toLowerCase();
        return genericPhrases.some(phrase => lowerResponse.includes(phrase));
    }

    saveUnknownQuestion(question) {
        const normalized = question.trim();
        
        // Avoid duplicates (flexible matching)
        const exists = STATE.unknownQuestions.some(q => {
            const normalizedExisting = q.question.toLowerCase()
                .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
                .replace(/[¿?¡!.,;:]/g, '');
            const normalizedNew = normalized.toLowerCase()
                .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
                .replace(/[¿?¡!.,;:]/g, '');
            return normalizedExisting === normalizedNew;
        });
        
        if (!exists) {
            STATE.unknownQuestions.unshift({ // Add to beginning for newest first
                question: normalized,
                timestamp: new Date().toISOString(),
                count: 1
            });
            
            // Limit to 50 questions max
            if (STATE.unknownQuestions.length > 50) {
                STATE.unknownQuestions = STATE.unknownQuestions.slice(0, 50);
            }
            
            saveState();
            console.log('📝 Pregunta guardada:', normalized);
        } else {
            // Increment count if already exists
            const index = STATE.unknownQuestions.findIndex(q => {
                const normalizedExisting = q.question.toLowerCase()
                    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
                    .replace(/[¿?¡!.,;:]/g, '');
                const normalizedNew = normalized.toLowerCase()
                    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
                    .replace(/[¿?¡!.,;:]/g, '');
                return normalizedExisting === normalizedNew;
            });
            
            if (index !== -1) {
                STATE.unknownQuestions[index].count++;
                STATE.unknownQuestions[index].timestamp = new Date().toISOString(); // Update timestamp
                saveState();
                console.log('📝 Pregunta incrementada:', normalized, '- Count:', STATE.unknownQuestions[index].count);
            }
        }
    }

    isCalculation(message) {
        const calcPatterns = [
            /\d+\s*[+\-x×÷*/^]\s*\d+/,
            /\bpi\b/i,  // Detect pi
            /π/,  // Detect pi symbol
            /\d+x/i,  // Detect variables like 2x, 5x
            /\d+y/i,  // Detect variables like 3y
            /[xy]\s*[+\-]\s*\d+/i,  // x + 5, y - 3
            /\d+\s*\*\s*x/i,  // 2 * x
            /\d+\s*\*\s*y/i,  // 3 * y
            /sqrt\(/,
            /raiz\s+de/,
            /\d+x\s*[+\-]\s*\d+\s*=\s*\d+/,
            /x\s*[+\-]\s*\d+\s*=\s*\d+/,  // x + 5 = 10
            /sen\(|cos\(|tan\(/,
            /sin\(|cos\(|tan\(/,
            /log\(|ln\(/,
            // Natural language patterns
            /suma (?:de )?\d+/,
            /resta (?:de )?\d+/,
            /multiplicaci[oó]n (?:de )?\d+/,
            /divisi[oó]n (?:de )?\d+/,
            /ra[ií]z (?:cuadrada )?(?:de )?\d+/,
            /seno (?:de )?\d+/,
            /coseno (?:de )?\d+/,
            /tangente (?:de )?\d+/,
            /\d+\s*elevado a/,
            /cuanto es.*\d+/,
            /cual es.*\d+/
        ];
        
        return calcPatterns.some(pattern => pattern.test(message.toLowerCase()));
    }

    checkLearnedData(message) {
        const normalized = message.toLowerCase()
            .trim()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Remove accents
            .replace(/[¿?¡!.,;:]/g, ''); // Remove punctuation
        
        // Check for exact or similar matches
        for (const [question, answer] of Object.entries(STATE.learnedData)) {
            const normalizedQuestion = question.toLowerCase()
                .trim()
                .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
                .replace(/[¿?¡!.,;:]/g, '');
            
            // Check if the message contains the learned question (flexible matching)
            if (normalized.includes(normalizedQuestion) || 
                normalizedQuestion.includes(normalized) ||
                this.similarityCheck(normalized, normalizedQuestion)) {
                return answer;
            }
        }
        return null;
    }

    // Check similarity between strings (fuzzy matching)
    similarityCheck(str1, str2) {
        // Split into words
        const words1 = str1.split(/\s+/);
        const words2 = str2.split(/\s+/);
        
        // Count matching words
        let matches = 0;
        for (const word1 of words1) {
            for (const word2 of words2) {
                if (word1 === word2 || 
                    word1.includes(word2) || 
                    word2.includes(word1)) {
                    matches++;
                    break;
                }
            }
        }
        
        // If more than 60% of words match, consider it similar
        const totalWords = Math.max(words1.length, words2.length);
        return (matches / totalWords) > 0.6;
    }

    findFormula(message) {
        const normalized = message.toLowerCase();
        
        // Direct search in formulas first (name, equation, description)
        for (const category in FORMULAS) {
            for (const formula of FORMULAS[category]) {
                const formulaName = formula.name.toLowerCase();
                const formulaEquation = formula.formula.toLowerCase();
                const formulaDesc = formula.description.toLowerCase();
                
                // Check if any part matches
                if (normalized.includes(formulaName) || 
                    formulaName.includes(normalized.trim()) ||
                    normalized.includes(formulaEquation) ||
                    formulaDesc.includes(normalized.trim())) {
                    return this.formatFormula(formula);
                }
            }
        }
        
        // Multilingual keyword search
        const keywordMap = {
            // Velocity/Speed
            'velocidad': ['velocidad', 'speed', 'velocity', 'vitesse', 'geschwindigkeit'],
            'speed': ['velocidad', 'speed', 'velocity', 'vitesse', 'geschwindigkeit'],
            'velocity': ['velocidad', 'speed', 'velocity', 'vitesse', 'geschwindigkeit'],
            'vitesse': ['velocidad', 'speed', 'velocity', 'vitesse', 'geschwindigkeit'],
            
            // Energy
            'energia': ['energía', 'energia', 'energy', 'énergie', 'energie'],
            'energy': ['energía', 'energia', 'energy', 'énergie', 'energie'],
            'energía': ['energía', 'energia', 'energy', 'énergie', 'energie'],
            
            // Kinetic
            'cinetica': ['cinética', 'cinetica', 'kinetic', 'cinétique', 'kinetisch'],
            'kinetic': ['cinética', 'cinetica', 'kinetic', 'cinétique', 'kinetisch'],
            
            // Force
            'fuerza': ['fuerza', 'force', 'kraft'],
            'force': ['fuerza', 'force', 'kraft'],
            
            // Newton
            'newton': ['newton'],
            
            // Ohm
            'ohm': ['ohm'],
            
            // Voltage
            'voltaje': ['voltaje', 'voltage', 'tension', 'spannung'],
            'voltage': ['voltaje', 'voltage', 'tension', 'spannung'],
            
            // pH
            'ph': ['ph'],
            
            // Molarity
            'molaridad': ['molaridad', 'molarity', 'molarité'],
            'molarity': ['molaridad', 'molarity', 'molarité'],
            
            // Gas
            'gas': ['gas', 'gaz'],
            'ideal': ['ideal', 'idéal'],
            
            // Work
            'trabajo': ['trabajo', 'work', 'travail', 'arbeit'],
            'work': ['trabajo', 'work', 'travail', 'arbeit'],
            
            // Power
            'potencia': ['potencia', 'power', 'puissance', 'leistung'],
            'power': ['potencia', 'power', 'puissance', 'leistung'],
            
            // Momentum
            'momento': ['momento', 'momentum', 'impuls'],
            'momentum': ['momento', 'momentum', 'impuls']
        };
        
        // Search by keywords
        for (const word of normalized.split(/\s+/)) {
            if (keywordMap[word]) {
                // Search for formulas containing any of the mapped keywords
                for (const category in FORMULAS) {
                    for (const formula of FORMULAS[category]) {
                        const searchText = (formula.name + ' ' + formula.description).toLowerCase();
                        
                        // Check if any mapped keyword matches
                        for (const mappedWord of keywordMap[word]) {
                            if (searchText.includes(mappedWord)) {
                                return this.formatFormula(formula);
                            }
                        }
                    }
                }
            }
        }
        
        // List formulas if general request
        if (normalized.match(/fórmula|formula|formule|formel/)) {
            if (normalized.match(/física|physics|physique|physik/)) {
                return this.listFormulas('physics');
            } else if (normalized.match(/química|chemistry|chimie|chemie/)) {
                return this.listFormulas('chemistry');
            } else if (normalized.match(/todas|all|toutes|alle/) || 
                       (normalized.includes('formula') && normalized.split(/\s+/).length <= 3)) {
                return this.listAllFormulas();
            }
        }
        
        return null;
    }

    listAllFormulas() {
        const text = {
            es: '📚 **100 Fórmulas Disponibles**\n\n⚛️ Física: 50 fórmulas\n🧪 Química: 50 fórmulas\n\nPregunta por:\n• "fórmulas de física"\n• "fórmulas de química"\n• "speed formula", "pH formula", etc.',
            en: '📚 **100 Formulas Available**\n\n⚛️ Physics: 50 formulas\n🧪 Chemistry: 50 formulas\n\nAsk for:\n• "physics formulas"\n• "chemistry formulas"\n• "speed formula", "pH formula", etc.',
            fr: '📚 **100 Formules Disponibles**\n\n⚛️ Physique: 50 formules\n🧪 Chimie: 50 formules\n\nDemandez:\n• "formules de physique"\n• "formules de chimie"\n• "speed formula", "pH formula", etc.',
            de: '📚 **100 Formeln Verfügbar**\n\n⚛️ Physik: 50 formeln\n🧪 Chemie: 50 formeln\n\nFragen Sie:\n• "physik formeln"\n• "chemie formeln"\n• "speed formula", "pH formula", etc.',
            ko: '📚 **사용 가능한 100개 공식**\n\n⚛️ 물리학: 50개 공식\n🧪 화학: 50개 공식\n\n질문하세요:\n• "물리학 공식"\n• "화학 공식"\n• "speed formula", "pH formula", 등'
        };
        
        return text[STATE.currentLanguage] || text.es;
    }

    formatFormula(formula) {
        const translations = {
            es: {
                formula: 'Fórmula',
                description: 'Descripción',
                category: 'Categoría'
            },
            en: {
                formula: 'Formula',
                description: 'Description',
                category: 'Category'
            },
            fr: {
                formula: 'Formule',
                description: 'Description',
                category: 'Catégorie'
            },
            de: {
                formula: 'Formel',
                description: 'Beschreibung',
                category: 'Kategorie'
            },
            ko: {
                formula: '공식',
                description: '설명',
                category: '범주'
            }
        };
        
        const lang = STATE.currentLanguage || 'es';
        const t = translations[lang] || translations.es;
        
        return `📐 **${formula.name}**\n\n${t.formula}: ${formula.formula}\n\n${t.description}: ${formula.description}\n\n${t.category}: ${formula.category}`;
    }

    listFormulas(category) {
        const formulas = FORMULAS[category];
        
        const categoryNames = {
            physics: {
                es: 'Física',
                en: 'Physics',
                fr: 'Physique',
                de: 'Physik',
                ko: '물리학'
            },
            chemistry: {
                es: 'Química',
                en: 'Chemistry',
                fr: 'Chimie',
                de: 'Chemie',
                ko: '화학'
            }
        };
        
        const availableText = {
            es: 'disponibles',
            en: 'available',
            fr: 'disponibles',
            de: 'verfügbar',
            ko: '사용 가능'
        };
        
        const seeSpecificText = {
            es: 'Para ver una fórmula específica, pregúntame por su nombre.',
            en: 'To see a specific formula, ask me by its name.',
            fr: 'Pour voir une formule spécifique, demandez-moi par son nom.',
            de: 'Um eine bestimmte Formel zu sehen, fragen Sie mich nach ihrem Namen.',
            ko: '특정 공식을 보려면 이름을 물어보세요.'
        };
        
        const lang = STATE.currentLanguage || 'es';
        const categoryName = categoryNames[category][lang] || categoryNames[category].es;
        
        let response = `📚 **${lang === 'es' ? 'Fórmulas de' : lang === 'en' ? 'Formulas of' : lang === 'fr' ? 'Formules de' : lang === 'de' ? 'Formeln von' : ''} ${categoryName}** (${formulas.length} ${availableText[lang]})\n\n`;
        
        // Group by category
        const grouped = {};
        formulas.forEach(f => {
            if (!grouped[f.category]) grouped[f.category] = [];
            grouped[f.category].push(f);
        });
        
        for (const [cat, forms] of Object.entries(grouped)) {
            response += `\n**${cat}:**\n`;
            forms.forEach((f, i) => {
                if (i < 5) { // Show first 5 of each category
                    response += `  • ${f.name}: ${f.formula}\n`;
                }
            });
        }
        
        response += `\n\n${seeSpecificText[lang]}`;
        return response;
    }

    detectLanguageFromMessage(text) {
        const normalized = text.toLowerCase();
        
        // Korean - has unique characters
        if (/[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(text)) {
            return 'ko';
        }
        
        // English patterns
        if (/\b(what|who|where|when|why|how|do|does|did|is|are|was|were|the|a|an)\b/.test(normalized)) {
            return 'en';
        }
        
        // French patterns  
        if (/\b(qu'est-ce|quoi|qui|où|quand|pourquoi|comment|est-ce|le|la|les|un|une|des)\b/.test(normalized)) {
            return 'fr';
        }
        
        // German patterns
        if (/\b(was|wer|wo|wann|warum|wie|ist|sind|war|waren|der|die|das|ein|eine)\b/.test(normalized)) {
            return 'de';
        }
        
        // Default to current interface language
        return STATE.currentLanguage || 'es';
    }

    async generateContextualResponse(message, specialty, mode, detectedLang) {
        // Use detected language or fall back to current language
        const responseLang = detectedLang || STATE.currentLanguage || 'es';
        const normalized = message.toLowerCase();
        
        // Greetings detection (multilingual)
        const greetingPatterns = {
            es: /\b(hola|buenos días|buenas tardes|buenas noches|hey|saludos|qué tal|cómo estás)\b/,
            en: /\b(hello|hi|hey|good morning|good afternoon|good evening|greetings|howdy|what's up|how are you)\b/,
            fr: /\b(bonjour|salut|bonsoir|coucou|allô|comment allez-vous|comment ça va|ça va)\b/,
            de: /\b(hallo|guten tag|guten morgen|guten abend|grüß gott|servus|moin|wie geht es|wie gehts)\b/,
            ko: /\b(안녕|안녕하세요|반갑습니다|좋은 아침|안녕히)\b/
        };

        let isGreeting = false;
        for (const [lang, pattern] of Object.entries(greetingPatterns)) {
            if (pattern.test(normalized)) {
                isGreeting = true;
                detectedLang = lang;
                break;
            }
        }

        if (isGreeting) {
            const greetings = this.responses.greetings[detectedLang] || this.responses.greetings.es;
            return greetings[Math.floor(Math.random() * greetings.length)];
        }

        // Thanks detection (multilingual)
        const thanksPatterns = {
            es: /\b(gracias|muchas gracias|te agradezco|mil gracias|grax)\b/,
            en: /\b(thanks|thank you|thx|ty|appreciate|grateful)\b/,
            fr: /\b(merci|merci beaucoup|je vous remercie)\b/,
            de: /\b(danke|danke schön|vielen dank|dankeschön)\b/,
            ko: /\b(감사|감사합니다|고마워|고맙습니다)\b/
        };

        for (const [lang, pattern] of Object.entries(thanksPatterns)) {
            if (pattern.test(normalized)) {
                const thanks = this.responses.thanks[lang] || this.responses.thanks.es;
                return thanks[Math.floor(Math.random() * thanks.length)];
            }
        }

        // Farewell detection (multilingual)
        const farewellPatterns = {
            es: /\b(adiós|adios|hasta luego|hasta pronto|nos vemos|chao|bye|me voy)\b/,
            en: /\b(goodbye|bye|see you|farewell|see ya|later|take care)\b/,
            fr: /\b(au revoir|adieu|à bientôt|à plus|salut|ciao)\b/,
            de: /\b(auf wiedersehen|tschüss|bis bald|bis dann|ciao|servus)\b/,
            ko: /\b(안녕히 가세요|잘 가|다음에 봐|또 봐)\b/
        };

        for (const [lang, pattern] of Object.entries(farewellPatterns)) {
            if (pattern.test(normalized)) {
                const farewell = this.responses.farewell[lang] || this.responses.farewell.es;
                return farewell[Math.floor(Math.random() * farewell.length)];
            }
        }

        // How are you responses (multilingual)
        if (normalized.match(/comment (allez-vous|ça va)|ça va\?/)) {
            return '¡Très bien, merci! Je suis prêt à vous aider. Et vous? 😊';
        }
        if (normalized.match(/wie (geht es|gehts)/)) {
            return '¡Mir geht es sehr gut, danke! Ich bin bereit zu helfen. Und Ihnen? 😊';
        }
        if (normalized.match(/어떻게|잘 지내/)) {
            return '잘 지내고 있어요, 감사합니다! 도와드릴 준비가 되어 있습니다. 당신은요? 😊';
        }

        // Weather requests
        if (normalized.includes('clima') || normalized.includes('weather') || normalized.includes('temperatura') || 
            normalized.includes('météo') || normalized.includes('wetter') || normalized.includes('날씨')) {
            if (mode === 'internet') {
                return await this.getWeatherInfo(message);
            } else {
                const weatherMsg = {
                    es: 'Para obtener información del clima, activa el modo Internet.',
                    en: 'To get weather information, activate Internet mode.',
                    fr: 'Pour obtenir des informations météo, activez le mode Internet.',
                    de: 'Um Wetterinformationen zu erhalten, aktivieren Sie den Internet-Modus.',
                    ko: '날씨 정보를 얻으려면 인터넷 모드를 활성화하세요.'
                };
                return weatherMsg[STATE.currentLanguage] || weatherMsg.es;
            }
        }

        // Random fact
        if ((normalized.includes('dato curioso') || normalized.includes('dato interesante') || 
             normalized.includes('random fact') || normalized.includes('fun fact') || 
             normalized.includes('curiosidad')) && mode === 'internet') {
            return await this.getRandomFact();
        }

        // Quote
        if ((normalized.includes('frase') || normalized.includes('quote') || 
             normalized.includes('cita inspiradora') || normalized.includes('inspiración')) && mode === 'internet') {
            return await this.getRandomQuote();
        }

        // Joke
        if ((normalized.includes('chiste') || normalized.includes('joke') || 
             normalized.includes('cuéntame un chiste') || normalized.includes('tell me a joke') ||
             normalized.includes('hazme reír')) && mode === 'internet') {
            return await this.getJoke();
        }

        // Dog image
        if ((normalized.includes('perro') || normalized.includes('dog') || 
             normalized.includes('perrito') || normalized.includes('puppy')) && 
            (normalized.includes('imagen') || normalized.includes('photo') || 
             normalized.includes('foto') || normalized.includes('picture') ||
             normalized.includes('muéstrame') || normalized.includes('show me')) && mode === 'internet') {
            return await this.getDogImage();
        }

        // Cat image
        if ((normalized.includes('gato') || normalized.includes('cat') || 
             normalized.includes('gatito') || normalized.includes('kitten')) && 
            (normalized.includes('imagen') || normalized.includes('photo') || 
             normalized.includes('foto') || normalized.includes('picture') ||
             normalized.includes('muéstrame') || normalized.includes('show me')) && mode === 'internet') {
            return await this.getCatImage();
        }

        // Advice
        if ((normalized.includes('consejo') || normalized.includes('advice') || 
             normalized.includes('recomendación') || normalized.includes('suggestion')) && mode === 'internet') {
            return await this.getAdvice();
        }

        // News
        if ((normalized.includes('noticias') || normalized.includes('news') || 
             normalized.includes('actualidad') || normalized.includes('últimas noticias')) && mode === 'internet') {
            return await this.getNews();
        }

        // Crypto prices
        if ((normalized.includes('criptomoneda') || normalized.includes('crypto') || 
             normalized.includes('bitcoin') || normalized.includes('ethereum') ||
             normalized.includes('precio') && (normalized.includes('btc') || normalized.includes('eth'))) && mode === 'internet') {
            return await this.getCryptoPrices();
        }

        // Country info
        const countryMatch = normalized.match(/(?:información|info|datos|tell me|cuéntame).*?(?:sobre|about|de)\s+([a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+?)(?:\s|$)/);
        if (countryMatch && (normalized.includes('país') || normalized.includes('country')) && mode === 'internet') {
            return await this.getCountryInfo(countryMatch[1].trim());
        }

        // Time requests
        if (normalized.includes('hora') || normalized.includes('time') || normalized.includes('qué hora') ||
            normalized.includes('heure') || normalized.includes('uhrzeit') || normalized.includes('시간')) {
            const timeMsg = {
                es: `La hora actual es: ${new Date().toLocaleTimeString('es-ES')} ⏰`,
                en: `Current time is: ${new Date().toLocaleTimeString('en-US')} ⏰`,
                fr: `L'heure actuelle est: ${new Date().toLocaleTimeString('fr-FR')} ⏰`,
                de: `Die aktuelle Zeit ist: ${new Date().toLocaleTimeString('de-DE')} ⏰`,
                ko: `현재 시간: ${new Date().toLocaleTimeString('ko-KR')} ⏰`
            };
            return timeMsg[STATE.currentLanguage] || timeMsg.es;
        }

        // Date requests
        if (normalized.includes('fecha') || normalized.includes('date') || normalized.includes('día') ||
            normalized.includes('datum') || normalized.includes('날짜')) {
            const dateMsg = {
                es: `La fecha actual es: ${new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`,
                en: `Current date is: ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`,
                fr: `La date actuelle est: ${new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`,
                de: `Das aktuelle Datum ist: ${new Date().toLocaleDateString('de-DE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`,
                ko: `현재 날짜: ${new Date().toLocaleDateString('ko-KR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`
            };
            return dateMsg[STATE.currentLanguage] || dateMsg.es;
        }

        // Wikipedia search - improved detection (ONLY in Internet mode)
        // Normalize message for flexible matching (remove accents, extra spaces, typos)
        const normalizeText = (t) => t.toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .replace(/[¿?¡!]/g, '').trim();
        
        const normMsg = normalizeText(normalized);
        
        // Time by country/city
        const timeByCountry = normMsg.match(/(?:que hora es|hora actual|hora en|que hora son|que tiempo es)\s+(?:en\s+)?(.+)/i) ||
                              normMsg.match(/(?:hora de|time in|what time is it in)\s+(.+)/i);
        if (timeByCountry) {
            const location = timeByCountry[1].trim();
            const timeZones = {
                'mexico': 'America/Mexico_City', 'ciudad de mexico': 'America/Mexico_City',
                'nueva york': 'America/New_York', 'new york': 'America/New_York',
                'los angeles': 'America/Los_Angeles', 'miami': 'America/New_York',
                'colombia': 'America/Bogota', 'bogota': 'America/Bogota', 'bogotá': 'America/Bogota',
                'argentina': 'America/Argentina/Buenos_Aires', 'buenos aires': 'America/Argentina/Buenos_Aires',
                'brasil': 'America/Sao_Paulo', 'sao paulo': 'America/Sao_Paulo',
                'chile': 'America/Santiago', 'peru': 'America/Lima', 'venezuela': 'America/Caracas',
                'espana': 'Europe/Madrid', 'madrid': 'Europe/Madrid', 'barcelona': 'Europe/Madrid',
                'francia': 'Europe/Paris', 'paris': 'Europe/Paris',
                'alemania': 'Europe/Berlin', 'berlin': 'Europe/Berlin',
                'italia': 'Europe/Rome', 'roma': 'Europe/Rome',
                'reino unido': 'Europe/London', 'london': 'Europe/London', 'londres': 'Europe/London',
                'rusia': 'Europe/Moscow', 'moscu': 'Europe/Moscow',
                'china': 'Asia/Shanghai', 'beijing': 'Asia/Shanghai', 'shanghai': 'Asia/Shanghai',
                'japon': 'Asia/Tokyo', 'tokyo': 'Asia/Tokyo',
                'india': 'Asia/Kolkata', 'nueva delhi': 'Asia/Kolkata',
                'corea del sur': 'Asia/Seoul', 'seul': 'Asia/Seoul',
                'dubai': 'Asia/Dubai', 'eau': 'Asia/Dubai',
                'australia': 'Australia/Sydney', 'sydney': 'Australia/Sydney',
                'nueva zelanda': 'Pacific/Auckland'
            };
            const locNorm = normalizeText(location);
            const tz = Object.keys(timeZones).find(k => locNorm.includes(k));
            if (tz) {
                const localTime = new Date().toLocaleString('es-ES', { timeZone: timeZones[tz], hour: '2-digit', minute: '2-digit', second: '2-digit', weekday: 'long' });
                return `🕐 La hora actual en **${location}** es:\n\n⏰ **${localTime}**\n\n🌍 Zona horaria: ${timeZones[tz]}`;
            }
        }

        const wikiPatterns = [
            // Español - Qué
            /(?:qu[eé]\s+es|k\s+es|ke\s+es|q\s+es)\s+(?:un[ao]?|el|la|los|las|uno?)?\s*(.+)/i,
            // Español - Quién
            /(?:qui[eé]n\s+(?:es|fue|era|son|fueron)|kien\s+(?:es|fue))\s+(.+)/i,
            // Español - Cuándo
            /(?:cu[aá]ndo\s+(?:fue|es|naci[oó]|muri[oó]|pas[oó]|ocurri[oó]|se\s+fund[oó]|empez[oó]|termin[oó]|inici[oó]|cre[oó]|descubri[oó]|lleg[oó]|sali[oó]|public[oó]))\s+(.+)/i,
            /(?:en\s+qu[eé]\s+a[nñ]o|en\s+que\s+año|en\s+qu[eé]\s+fecha)\s+(.+)/i,
            // Español - Dónde
            /(?:d[oó]nde\s+(?:est[aá]|queda|naci[oó]|vive|se\s+encuentra|est[aá]n|quedan))\s+(?:el|la|los|las)?\s*(.+)/i,
            /(?:d[oó]nde\s+(?:fue|es|ocurri[oó]))\s+(.+)/i,
            // Español - Cómo
            /(?:c[oó]mo\s+(?:es|fue|funciona|se\s+hace|se\s+llama|se\s+llama|murió|muri[oó]|ocurri[oó]))\s+(.+)/i,
            /(?:c[oó]mo\s+(?:se\s+)?(?:llama|llaman))\s+(.+)/i,
            // Español - Cuánto/Cuántos
            /(?:cu[aá]nt[oa]s?\s+(?:es|son|tiene|hay|mide|pesa|vive|cuesta|dura))\s+(.+)/i,
            // Español - Por qué
            /(?:por\s+qu[eé]|porqu[eé])\s+(.+)/i,
            // Español - Cuál
            /(?:cu[aá]l(?:es)?\s+(?:es|fue|son|fueron|era|eran))\s+(.+)/i,
            // Artículos indefinidos (una/un)
            /(?:qu[eé]\s+es\s+(?:una?)\s+)(.+)/i,
            // Búsquedas directas con errores
            /(?:dime|cuantame|cuentame|explicame|que\s+sabes\s+de|informacion\s+(?:sobre|de|acerca))\s+(?:el|la|los|las|sobre)?\s*(.+)/i,
            /(?:busca|buscar)\s+(?:informaci[oó]n\s+(?:sobre|de))?\s*(.+)/i,
            // English patterns
            /(?:what\s+is|what\s+was|what\s+are|define|explain)\s+(?:a|an|the)?\s*(.+)/i,
            /(?:who\s+(?:is|was|were|are))\s+(.+)/i,
            /(?:when\s+(?:was|did|were|is|are))\s+(.+)/i,
            /(?:where\s+(?:is|was|are|were))\s+(?:the)?\s*(.+)/i,
            /(?:how\s+(?:much|many|old|long|tall|far|does|did|is|was))\s+(.+)/i,
            /(?:why\s+(?:is|was|did|does|are|were))\s+(.+)/i,
            /(?:tell\s+me\s+about)\s+(.+)/i,
            // French
            /(?:qu'est-ce\s+que|qu'est\s+ce\s+que|c'est\s+quoi|quel\s+est)\s+(?:un|une|le|la)?\s*(.+)/i,
            /(?:qui\s+(?:est|était|sont|étaient))\s+(.+)/i,
            // German
            /(?:was\s+ist|wer\s+ist|wo\s+ist|wann\s+(?:war|ist|wurde))\s+(?:ein|eine|der|die|das)?\s*(.+)/i
        ];

        let matchedWikiPattern = false;
        
        // ONLY search Wikipedia if mode is INTERNET
        if (mode === 'internet') {
            for (const pattern of wikiPatterns) {
                const match = message.match(pattern) || normMsg.match(pattern);
                if (match) {
                    matchedWikiPattern = true;
                    let query = match[1].trim();
                    // Clean common extra words from query
                    query = query.replace(/^(el|la|los|las|un|una|unos|unas)\s+/i, '').trim();
                    
                    console.log('🔍 Wikipedia search - Query extracted:', query);
                    
                    // Check learned data FIRST before searching Wikipedia
                    const learnedAnswer = this.checkLearnedData(message);
                    if (learnedAnswer) {
                        console.log('✅ Found in learned data, NOT searching Wikipedia');
                        return learnedAnswer;
                    }
                    
                    // Search Wikipedia
                    console.log('🌐 Searching Wikipedia for:', query);
                    return await this.searchWikipedia(query, responseLang);
                }
            }
        } else {
            // In OFFLINE mode, check if it matches wiki pattern
            for (const pattern of wikiPatterns) {
                if (pattern.test(message) || pattern.test(normMsg)) {
                    matchedWikiPattern = true;
                    break;
                }
            }
        }

        // Direct search command
        if ((normalized.includes('busca en wikipedia') || normalized.includes('search wikipedia') || 
             normalized.includes('wikipedia')) && mode === 'internet') {
            const query = message
                .replace(/busca en wikipedia|search wikipedia|wikipedia|buscar|search/gi, '')
                .replace(/:|sobre|about/gi, '')
                .trim();
            if (query.length > 0) {
                return await this.searchWikipedia(query, responseLang);
            }
        }

        // Specialty-specific responses
        // For general questions (not Wikipedia, not formulas), use Claude API!
        if (mode === 'internet') {
            try {
                console.log('🤖 Calling Claude API for:', message);
                
                let systemPrompt = 'Eres Stroburry IA 🍓, un asistente virtual amigable, inteligente y útil. Respondes de forma clara, concisa y siempre con un toque amigable.';
                
                if (specialty === 'math') {
                    systemPrompt += ' Eres experto en matemáticas y puedes explicar conceptos complejos de forma simple.';
                } else if (specialty === 'science') {
                    systemPrompt += ' Eres experto en ciencias y puedes explicar fenómenos científicos de forma fascinante.';
                }
                
                systemPrompt += ` Responde en ${responseLang === 'es' ? 'español' : responseLang === 'en' ? 'inglés' : responseLang === 'fr' ? 'francés' : responseLang === 'de' ? 'alemán' : 'coreano'}.`;
                
                const claudeResponse = await callClaudeAPI(message, systemPrompt);
                return claudeResponse;
                
            } catch (error) {
                console.error('Error with Claude API:', error);
                // Fallback to generic responses if API fails
                if (specialty === 'math') {
                    return this.getMathResponse(message);
                } else if (specialty === 'science') {
                    return this.getScienceResponse(message);
                } else {
                    return this.getGeneralResponse(message);
                }
            }
        } else {
            // Offline mode - use local responses
            if (specialty === 'math') {
                return this.getMathResponse(message);
            } else if (specialty === 'science') {
                return this.getScienceResponse(message);
            } else {
                return this.getGeneralResponse(message);
            }
        }
    }

    getMathResponse(message) {
        const responses = {
            es: [
                'En matemáticas, ese es un concepto muy interesante. ¿Podrías darme más detalles? 🔢',
                'Matemáticamente hablando, hay varias formas de abordar esto. ¿Qué específicamente te interesa? 📐',
                'Me encanta ayudar con matemáticas. ¿Tienes algún dato específico o quieres que te explique algo? 🧮'
            ],
            en: [
                'In mathematics, that\'s a very interesting concept. Could you give me more details? 🔢',
                'Mathematically speaking, there are several ways to approach this. What specifically interests you? 📐',
                'I love helping with math. Do you have any specific data or want me to explain something? 🧮'
            ],
            fr: [
                'En mathématiques, c\'est un concept très intéressant. Pourriez-vous me donner plus de détails? 🔢',
                'Mathématiquement parlant, il y a plusieurs façons d\'aborder cela. Qu\'est-ce qui vous intéresse spécifiquement? 📐',
                'J\'adore aider avec les mathématiques. Avez-vous des données spécifiques ou voulez-vous que j\'explique quelque chose? 🧮'
            ],
            de: [
                'In der Mathematik ist das ein sehr interessantes Konzept. Könnten Sie mir mehr Details geben? 🔢',
                'Mathematisch gesehen gibt es mehrere Möglichkeiten, dies anzugehen. Was interessiert Sie speziell? 📐',
                'Ich helfe gerne bei Mathematik. Haben Sie spezifische Daten oder möchten Sie, dass ich etwas erkläre? 🧮'
            ],
            ko: [
                '수학에서 그것은 매우 흥미로운 개념입니다. 더 자세히 알려주시겠어요? 🔢',
                '수학적으로 말하면, 이것을 접근하는 여러 방법이 있습니다. 구체적으로 무엇이 궁금하세요? 📐',
                '수학을 도와드리는 것을 좋아합니다. 특정 데이터가 있거나 설명을 원하시나요? 🧮'
            ]
        };
        const langResponses = responses[STATE.currentLanguage] || responses.es;
        return langResponses[Math.floor(Math.random() * langResponses.length)];
    }

    getScienceResponse(message) {
        const responses = {
            es: [
                'Desde el punto de vista científico, esto es fascinante. ¿Qué aspecto específico te interesa más? 🔬',
                'La ciencia nos dice que hay muchos factores a considerar aquí. ¿Quieres que profundicemos en algo? 🧪',
                'Ese es un tema científico muy interesante. ¡Me encanta! ¿Qué parte quieres explorar? ⚗️'
            ],
            en: [
                'From a scientific point of view, this is fascinating. What specific aspect interests you most? 🔬',
                'Science tells us there are many factors to consider here. Want me to delve deeper into something? 🧪',
                'That\'s a very interesting scientific topic. I love it! What part do you want to explore? ⚗️'
            ],
            fr: [
                'D\'un point de vue scientifique, c\'est fascinant. Quel aspect spécifique vous intéresse le plus? 🔬',
                'La science nous dit qu\'il y a beaucoup de facteurs à considérer ici. Voulez-vous approfondir quelque chose? 🧪',
                'C\'est un sujet scientifique très intéressant. J\'adore! Quelle partie voulez-vous explorer? ⚗️'
            ],
            de: [
                'Aus wissenschaftlicher Sicht ist das faszinierend. Welcher spezifische Aspekt interessiert Sie am meisten? 🔬',
                'Die Wissenschaft sagt uns, dass es hier viele Faktoren zu berücksichtigen gibt. Möchten Sie etwas vertiefen? 🧪',
                'Das ist ein sehr interessantes wissenschaftliches Thema. Ich liebe es! Welchen Teil möchten Sie erkunden? ⚗️'
            ],
            ko: [
                '과학적 관점에서 이것은 매우 흥미롭습니다. 어떤 특정 측면이 가장 궁금하세요? 🔬',
                '과학은 여기에 고려해야 할 많은 요소가 있다고 말합니다. 무언가를 더 깊이 파고들까요? 🧪',
                '그것은 매우 흥미로운 과학 주제입니다. 좋아요! 어떤 부분을 탐구하고 싶으세요? ⚗️'
            ]
        };
        const langResponses = responses[STATE.currentLanguage] || responses.es;
        return langResponses[Math.floor(Math.random() * langResponses.length)];
    }

    getGeneralResponse(message) {
        const responses = {
            es: [
                'Interesante pregunta. ¿Podrías darme más contexto para ayudarte mejor? 💭',
                'Entiendo lo que me preguntas. Déjame darte mi perspectiva. 💡',
                'Esa es una buena pregunta. Hay varios aspectos a considerar. ¿Cuál te interesa más? 🤔'
            ],
            en: [
                'Interesting question. Could you give me more context to help you better? 💭',
                'I understand what you\'re asking. Let me give you my perspective. 💡',
                'That\'s a good question. There are several aspects to consider. Which one interests you most? 🤔'
            ],
            fr: [
                'Question intéressante. Pourriez-vous me donner plus de contexte pour mieux vous aider? 💭',
                'Je comprends ce que vous demandez. Laissez-moi vous donner mon point de vue. 💡',
                'C\'est une bonne question. Il y a plusieurs aspects à considérer. Lequel vous intéresse le plus? 🤔'
            ],
            de: [
                'Interessante Frage. Könnten Sie mir mehr Kontext geben, um Ihnen besser zu helfen? 💭',
                'Ich verstehe, was Sie fragen. Lassen Sie mich Ihnen meine Perspektive geben. 💡',
                'Das ist eine gute Frage. Es gibt mehrere Aspekte zu berücksichtigen. Welcher interessiert Sie am meisten? 🤔'
            ],
            ko: [
                '흥미로운 질문입니다. 더 나은 도움을 위해 더 많은 맥락을 알려주시겠어요? 💭',
                '무엇을 묻는지 이해합니다. 제 관점을 말씀드리겠습니다. 💡',
                '좋은 질문입니다. 고려해야 할 여러 측면이 있습니다. 어떤 것이 가장 궁금하세요? 🤔'
            ]
        };
        const langResponses = responses[STATE.currentLanguage] || responses.es;
        return langResponses[Math.floor(Math.random() * langResponses.length)];
    }

    async getWeatherInfo(message) {
        try {
            // Using wttr.in - Free weather service, no API key needed
            // Extract city from message
            let city = 'Mexico City';
            const cityMatch = message.match(/(?:clima|weather|temperatura|temp).*?(?:en|in|de|of)\s+([a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+)/i);
            if (cityMatch) {
                city = cityMatch[1].trim();
            }
            
            const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;
            const response = await fetch(url);
            
            if (!response.ok) {
                return `⚠️ No pude obtener el clima para "${city}". Verifica el nombre de la ciudad.`;
            }
            
            const data = await response.json();
            const current = data.current_condition[0];
            const location = data.nearest_area[0];
            
            const temp = current.temp_C;
            const feelsLike = current.FeelsLikeC;
            const desc = current.weatherDesc[0].value;
            const humidity = current.humidity;
            const windSpeed = current.windspeedKmph;
            const cityName = location.areaName[0].value;
            const country = location.country[0].value;
            
            return `🌡️ **Clima en ${cityName}, ${country}**\n\n` +
                   `Temperatura: ${temp}°C (se siente como ${feelsLike}°C)\n` +
                   `Condiciones: ${desc}\n` +
                   `Humedad: ${humidity}%\n` +
                   `Viento: ${windSpeed} km/h\n\n` +
                   `📊 Datos en tiempo real`;
            
        } catch (error) {
            console.error('Weather error:', error);
            return '⚠️ Error al obtener información del clima. Verifica tu conexión a internet.';
        }
    }

    async searchWikipedia(query, detectedLang) {
        try {
            // Wikipedia API - completely free, no API key needed
            const cleanQuery = query.trim();
            
            // Determine Wikipedia language based on detected language or current interface language
            const wikiLangCodes = {
                'es': 'es',
                'en': 'en',
                'fr': 'fr',
                'de': 'de',
                'ko': 'ko'
            };
            
            const wikiLang = wikiLangCodes[detectedLang || STATE.currentLanguage] || 'es';
            const url = `https://${wikiLang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleanQuery)}`;
            
            console.log(`🔍 Searching ${wikiLang.toUpperCase()} Wikipedia for:`, cleanQuery);
            
            const response = await fetch(url);
            
            if (!response.ok) {
                // Try English Wikipedia as fallback
                if (wikiLang !== 'en') {
                    console.log('⚠️ Not found in', wikiLang, '- trying English...');
                    const enUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleanQuery)}`;
                    const enResponse = await fetch(enUrl);
                    
                    if (!enResponse.ok) {
                        const notFoundMsg = {
                            es: `❌ No encontré información sobre "${cleanQuery}" en Wikipedia. Intenta con otro término o verifica la ortografía.`,
                            en: `❌ Couldn't find information about "${cleanQuery}" on Wikipedia. Try another term or check spelling.`,
                            fr: `❌ Je n'ai pas trouvé d'informations sur "${cleanQuery}" sur Wikipedia. Essayez un autre terme.`,
                            de: `❌ Ich habe keine Informationen über "${cleanQuery}" auf Wikipedia gefunden. Versuchen Sie einen anderen Begriff.`,
                            ko: `❌ Wikipedia에서 "${cleanQuery}"에 대한 정보를 찾을 수 없습니다. 다른 용어를 시도하세요.`
                        };
                        return notFoundMsg[detectedLang || STATE.currentLanguage] || notFoundMsg.es;
                    }
                    
                    const enData = await enResponse.json();
                    return `📖 **${enData.title}** (Wikipedia EN)\n\n${enData.extract}\n\n🔗 ${enData.content_urls.desktop.page}`;
                }
                
                const notFoundMsg = {
                    es: `❌ No encontré información sobre "${cleanQuery}" en Wikipedia. Intenta con otro término o verifica la ortografía.`,
                    en: `❌ Couldn't find information about "${cleanQuery}" on Wikipedia. Try another term or check spelling.`,
                    fr: `❌ Je n'ai pas trouvé d'informations sur "${cleanQuery}" sur Wikipedia. Essayez un autre terme.`,
                    de: `❌ Ich habe keine Informationen über "${cleanQuery}" auf Wikipedia gefunden. Versuchen Sie einen anderen Begriff.`,
                    ko: `❌ Wikipedia에서 "${cleanQuery}"에 대한 정보를 찾을 수 없습니다. 다른 용어를 시도하세요.`
                };
                return notFoundMsg[detectedLang || STATE.currentLanguage] || notFoundMsg.es;
            }
            
            const data = await response.json();
            
            // Check if it's a disambiguation or not found
            if (data.type === 'disambiguation') {
                const disambigMsg = {
                    es: `🔀 "${cleanQuery}" tiene múltiples significados en Wikipedia. Por favor, sé más específico.`,
                    en: `🔀 "${cleanQuery}" has multiple meanings on Wikipedia. Please be more specific.`,
                    fr: `🔀 "${cleanQuery}" a plusieurs significations sur Wikipedia. Veuillez être plus précis.`,
                    de: `🔀 "${cleanQuery}" hat mehrere Bedeutungen auf Wikipedia. Bitte seien Sie genauer.`,
                    ko: `🔀 "${cleanQuery}"는 Wikipedia에 여러 의미가 있습니다. 더 구체적으로 말씀해주세요.`
                };
                return disambigMsg[detectedLang || STATE.currentLanguage] || disambigMsg.es;
            }
            
            // Return the summary
            const wikiLabel = {
                es: 'Wikipedia',
                en: 'Wikipedia',
                fr: 'Wikipédia',
                de: 'Wikipedia',
                ko: '위키백과'
            };
            
            let response_text = `📖 **${data.title}** (${wikiLabel[detectedLang || STATE.currentLanguage]} ${wikiLang.toUpperCase()})\n\n${data.extract}`;
            
            // Add link to full article
            if (data.content_urls && data.content_urls.desktop) {
                response_text += `\n\n🔗 ${data.content_urls.desktop.page}`;
            }
            
            return response_text;
            
        } catch (error) {
            console.error('Wikipedia search error:', error);
            const errorMsg = {
                es: `⚠️ Error al buscar en Wikipedia. Verifica tu conexión a internet o intenta con otro término.`,
                en: `⚠️ Error searching Wikipedia. Check your internet connection or try another term.`,
                fr: `⚠️ Erreur lors de la recherche sur Wikipedia. Vérifiez votre connexion internet.`,
                de: `⚠️ Fehler bei der Wikipedia-Suche. Überprüfen Sie Ihre Internetverbindung.`,
                ko: `⚠️ Wikipedia 검색 오류. 인터넷 연결을 확인하거나 다른 용어를 시도하세요.`
            };
            return errorMsg[detectedLang || STATE.currentLanguage] || errorMsg.es;
        }
    }

    async getRandomFact() {
        try {
            // uselessfacts.jsph.pl - Free random facts API, no key needed
            const url = 'https://uselessfacts.jsph.pl/random.json?language=en';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '🤔 No pude obtener un dato curioso en este momento.';
            }
            
            const data = await response.json();
            return `💡 **Dato Curioso:**\n\n${data.text}`;
            
        } catch (error) {
            return '⚠️ Error al obtener datos curiosos.';
        }
    }

    async getRandomQuote() {
        try {
            // quotable.io - Free quotes API, no key needed
            const url = 'https://api.quotable.io/random';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '💭 No pude obtener una frase en este momento.';
            }
            
            const data = await response.json();
            return `💭 **Frase Inspiradora:**\n\n"${data.content}"\n\n— ${data.author}`;
            
        } catch (error) {
            return '⚠️ Error al obtener frases.';
        }
    }

    async getJoke() {
        try {
            // Official Joke API - Free, no key needed
            const url = 'https://official-joke-api.appspot.com/random_joke';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '😄 No pude obtener un chiste en este momento.';
            }
            
            const data = await response.json();
            return `😄 **Chiste:**\n\n${data.setup}\n\n${data.punchline}`;
            
        } catch (error) {
            return '⚠️ Error al obtener chistes.';
        }
    }

    async getDogImage() {
        try {
            // Dog API - Free, no key needed
            const url = 'https://dog.ceo/api/breeds/image/random';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '🐕 No pude obtener una imagen de perro en este momento.';
            }
            
            const data = await response.json();
            return `🐕 **Perrito Aleatorio:**\n\n${data.message}\n\n(Copia el link para ver la imagen)`;
            
        } catch (error) {
            return '⚠️ Error al obtener imagen de perro.';
        }
    }

    async getCatImage() {
        try {
            // Cat API - Free, no key needed
            const url = 'https://api.thecatapi.com/v1/images/search';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '🐱 No pude obtener una imagen de gato en este momento.';
            }
            
            const data = await response.json();
            return `🐱 **Gatito Aleatorio:**\n\n${data[0].url}\n\n(Copia el link para ver la imagen)`;
            
        } catch (error) {
            return '⚠️ Error al obtener imagen de gato.';
        }
    }

    async getAdvice() {
        try {
            // Advice Slip API - Free, no key needed
            const url = 'https://api.adviceslip.com/advice';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '💡 No pude obtener un consejo en este momento.';
            }
            
            const data = await response.json();
            return `💡 **Consejo del Día:**\n\n${data.slip.advice}`;
            
        } catch (error) {
            return '⚠️ Error al obtener consejos.';
        }
    }

    async getNews() {
        try {
            // News API - Using free tier without key (limited)
            // Alternative: Using RSS feeds through RSS2JSON (free, no key)
            const url = 'https://api.rss2json.com/v1/api.json?rss_url=https://feeds.bbci.co.uk/news/world/rss.xml';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '📰 No pude obtener noticias en este momento.';
            }
            
            const data = await response.json();
            const items = data.items.slice(0, 5);
            
            let newsText = '📰 **Últimas Noticias (BBC World):**\n\n';
            items.forEach((item, index) => {
                newsText += `${index + 1}. ${item.title}\n`;
            });
            
            return newsText;
            
        } catch (error) {
            return '⚠️ Error al obtener noticias.';
        }
    }

    async getCryptoPrices() {
        try {
            // CoinGecko API - Free, no key needed
            const url = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,cardano&vs_currencies=usd';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '💰 No pude obtener precios de criptomonedas en este momento.';
            }
            
            const data = await response.json();
            
            return `💰 **Precios de Criptomonedas:**\n\n` +
                   `₿ Bitcoin: $${data.bitcoin.usd.toLocaleString()}\n` +
                   `Ξ Ethereum: $${data.ethereum.usd.toLocaleString()}\n` +
                   `₳ Cardano: $${data.cardano.usd.toLocaleString()}\n\n` +
                   `📊 Datos en tiempo real (CoinGecko)`;
            
        } catch (error) {
            return '⚠️ Error al obtener precios de criptomonedas.';
        }
    }

    async getCountryInfo(country) {
        try {
            // REST Countries API - Free, no key needed
            const url = `https://restcountries.com/v3.1/name/${encodeURIComponent(country)}`;
            const response = await fetch(url);
            
            if (!response.ok) {
                return `❌ No encontré información sobre "${country}".`;
            }
            
            const data = await response.json();
            const info = data[0];
            
            const name = info.name.common;
            const capital = info.capital ? info.capital[0] : 'N/A';
            const population = info.population.toLocaleString();
            const region = info.region;
            const languages = Object.values(info.languages || {}).join(', ');
            const currency = Object.values(info.currencies || {})[0];
            
            return `🌍 **${name}**\n\n` +
                   `Capital: ${capital}\n` +
                   `Población: ${population}\n` +
                   `Región: ${region}\n` +
                   `Idiomas: ${languages}\n` +
                   `Moneda: ${currency ? currency.name : 'N/A'} (${currency ? currency.symbol : 'N/A'})\n` +
                   `Bandera: ${info.flag}`;
            
        } catch (error) {
            return `⚠️ Error al obtener información del país.`;
        }
    }
}

const aiSystem = new AISystem();

// ========================================
// UI FUNCTIONS
// ========================================

function translate(lang = STATE.currentLanguage) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            el.textContent = TRANSLATIONS[lang][key];
        }
    });

    // Translate placeholders
    const placeholders = document.querySelectorAll('[data-i18n-placeholder]');
    placeholders.forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            el.placeholder = TRANSLATIONS[lang][key];
        }
    });

    // Translate select options
    const options = document.querySelectorAll('[data-i18n-option]');
    options.forEach(opt => {
        const key = opt.getAttribute('data-i18n-option');
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            opt.textContent = TRANSLATIONS[lang][key];
        }
    });

    STATE.currentLanguage = lang;
    saveState();
}

function switchSpecialty(specialty) {
    // Update active specialty tab
    document.querySelectorAll('.specialty-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.specialty === specialty);
    });

    // Update active topics list
    document.querySelectorAll('.topics-list').forEach(list => {
        list.classList.toggle('active', list.dataset.specialty === specialty);
    });

    // Update chat title
    const titleMap = {
        general: 'General Chat',
        science: 'Ciencia',
        math: 'Matemáticas'
    };
    document.getElementById('chatTitle').textContent = titleMap[specialty] || 'General Chat';

    STATE.currentSpecialty = specialty;
    saveState();
}

function addMessage(content, isUser = false) {
    const messagesContainer = document.getElementById('chatMessages');
    const welcomeMessage = messagesContainer.querySelector('.welcome-message');
    if (welcomeMessage) {
        welcomeMessage.remove();
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'ai'}`;
    
    const time = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    
    messageDiv.innerHTML = `
        <div class="message-avatar">${isUser ? '👤' : '🍓'}</div>
        <div class="message-content">
            <div class="message-bubble">${content.replace(/\n/g, '<br>')}</div>
            <span class="message-time">${time}</span>
        </div>
    `;

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Add to history
    STATE.chatHistory.push({
        content,
        isUser,
        time: new Date().toISOString(),
        specialty: STATE.currentSpecialty
    });

    saveState();
}

async function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;

    // Add user message
    addMessage(message, true);
    input.value = '';
    input.style.height = 'auto';

    // Show loading
    const loadingOverlay = document.getElementById('loadingOverlay');
    loadingOverlay.style.display = 'flex';

    try {
        // Generate AI response
        const response = await aiSystem.generateResponse(
            message,
            STATE.currentSpecialty,
            STATE.currentMode
        );

        // Hide loading
        setTimeout(() => {
            loadingOverlay.style.display = 'none';
            addMessage(response, false);
        }, 500);

    } catch (error) {
        loadingOverlay.style.display = 'none';
        addMessage('Lo siento, ocurrió un error al procesar tu mensaje.', false);
    }
}

function clearChat() {
    const messagesContainer = document.getElementById('chatMessages');
    messagesContainer.innerHTML = `
        <div class="welcome-message">
            <div class="welcome-icon">🍓</div>
            <h2 data-i18n="welcomeTitle">¡Bienvenido a Stroburry IA!</h2>
            <p data-i18n="welcomeMessage">Tu asistente inteligente con calculadora científica, 100 fórmulas, y conexión a internet.</p>
            <div class="features-grid">
                <div class="feature-card">
                    <i class="fas fa-calculator"></i>
                    <span data-i18n="calcFeature">Calculadora Científica</span>
                </div>
                <div class="feature-card">
                    <i class="fas fa-flask"></i>
                    <span data-i18n="formulasFeature">100 Fórmulas</span>
                </div>
                <div class="feature-card">
                    <i class="fas fa-globe"></i>
                    <span data-i18n="internetFeature">Internet Mode</span>
                </div>
                <div class="feature-card">
                    <i class="fas fa-language"></i>
                    <span data-i18n="multiLang">5 Idiomas</span>
                </div>
            </div>
        </div>
    `;
    STATE.chatHistory = [];
    saveState();
    translate(STATE.currentLanguage);
}

function downloadChat() {
    const chatData = {
        date: new Date().toISOString(),
        specialty: STATE.currentSpecialty,
        language: STATE.currentLanguage,
        messages: STATE.chatHistory
    };

    const dataStr = JSON.stringify(chatData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `stroburry-chat-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    STATE.isDarkMode = document.body.classList.contains('dark-mode');
    
    const btn = document.getElementById('darkModeBtn');
    const icon = btn.querySelector('i');
    const text = btn.querySelector('span');
    
    if (STATE.isDarkMode) {
        icon.className = 'fas fa-sun';
        text.textContent = 'Light Mode';
    } else {
        icon.className = 'fas fa-moon';
        text.textContent = 'Dark Mode';
    }
    
    saveState();
}

function activateAdmin() {
    const code = document.getElementById('adminCode').value;
    
    if (code === STATE.adminCode) {
        STATE.isAdminActive = true;
        document.getElementById('adminPanel').style.display = 'block';
        addMessage('✅ ¡Modo admin activado!', false);
        document.getElementById('adminCode').value = ''; // Clear code input
        
        // Auto-load lists
        updateBlockedWordsList();
        viewUnknownQuestions(); // Show unknown questions automatically
        
        saveState();
    } else {
        const input = document.getElementById('adminCode');
        input.classList.add('shake');
        setTimeout(() => input.classList.remove('shake'), 500);
        addMessage('❌ Código admin incorrecto.', false);
    }
}

function deactivateAdmin() {
    STATE.isAdminActive = false;
    document.getElementById('adminPanel').style.display = 'none';
    addMessage('🔒 Modo admin desactivado.', false);
    saveState();
}

function teachStroburry() {
    const question = document.getElementById('teachQuestion').value.trim();
    const answer = document.getElementById('teachAnswer').value.trim();
    
    if (!question || !answer) {
        alert('Por favor completa ambos campos.');
        return;
    }
    
    // Normalize question for storage
    const normalizedQuestion = question.toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[¿?¡!.,;:]/g, '')
        .trim();
    
    STATE.learnedData[normalizedQuestion] = answer;
    
    // Remove from unknown questions if it exists
    const unknownIndex = STATE.unknownQuestions.findIndex(q => {
        const normalizedUnknown = q.question.toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .replace(/[¿?¡!.,;:]/g, '')
            .trim();
        return normalizedUnknown === normalizedQuestion || 
               normalizedQuestion.includes(normalizedUnknown) ||
               normalizedUnknown.includes(normalizedQuestion);
    });
    
    if (unknownIndex !== -1) {
        STATE.unknownQuestions.splice(unknownIndex, 1);
        viewUnknownQuestions(); // Refresh the list
    }
    
    saveState();
    
    addMessage(`📚 ¡Aprendí algo nuevo!\n\nPregunta: ${question}\nRespuesta: ${answer}\n\n✅ Ahora puedo responder variaciones de esta pregunta sin importar la ortografía.`, false);
    
    document.getElementById('teachQuestion').value = '';
    document.getElementById('teachAnswer').value = '';
}

function addBlockedWord() {
    const word = document.getElementById('blockWordInput').value.trim();
    
    if (!word) {
        alert('Ingresa una palabra para bloquear.');
        return;
    }
    
    if (STATE.blockedWords.includes(word.toLowerCase())) {
        alert('Esta palabra ya está bloqueada.');
        return;
    }
    
    STATE.blockedWords.push(word.toLowerCase());
    saveState();
    updateBlockedWordsList();
    
    document.getElementById('blockWordInput').value = '';
    addMessage(`🚫 Palabra bloqueada: "${word}"`, false);
}

function updateBlockedWordsList() {
    const listContainer = document.getElementById('blockedWordsList');
    
    if (STATE.blockedWords.length === 0) {
        listContainer.innerHTML = '<p style="color: var(--text-secondary); font-size: 12px; padding: 8px;">No hay palabras bloqueadas.</p>';
        return;
    }
    
    listContainer.innerHTML = STATE.blockedWords.map((word, index) => `
        <div class="blocked-item">
            <span>${word}</span>
            <button onclick="removeBlockedWord(${index})"><i class="fas fa-times"></i></button>
        </div>
    `).join('');
}

function removeBlockedWord(index) {
    const word = STATE.blockedWords[index];
    STATE.blockedWords.splice(index, 1);
    saveState();
    updateBlockedWordsList();
    addMessage(`✅ Palabra desbloqueada: "${word}"`, false);
}

function viewBlockedWords() {
    if (STATE.blockedWords.length === 0) {
        addMessage('No hay palabras bloqueadas actualmente.', false);
    } else {
        const list = STATE.blockedWords.map(w => `• ${w}`).join('\n');
        addMessage(`🚫 Palabras bloqueadas (${STATE.blockedWords.length}):\n\n${list}`, false);
    }
}

function clearBlockedWords() {
    if (confirm('¿Estás seguro de que quieres eliminar todas las palabras bloqueadas?')) {
        STATE.blockedWords = [];
        saveState();
        updateBlockedWordsList();
        addMessage('✅ Todas las palabras bloqueadas han sido eliminadas.', false);
    }
}

function saveMemory() {
    const memoryData = {
        learnedData: STATE.learnedData,
        blockedWords: STATE.blockedWords,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('stroburry_memory', JSON.stringify(memoryData));
    addMessage('💾 Memoria guardada exitosamente.', false);
}

function clearMemory() {
    if (confirm('¿Estás seguro de que quieres borrar toda la memoria aprendida?')) {
        STATE.learnedData = {};
        saveState();
        addMessage('🗑️ Memoria limpiada.', false);
    }
}

function exportMemory() {
    const memoryData = {
        learnedData: STATE.learnedData,
        blockedWords: STATE.blockedWords,
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(memoryData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `stroburry-memory-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    addMessage('📤 Memoria exportada exitosamente.', false);
}

function importMemory() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);
                
                if (data.learnedData) {
                    STATE.learnedData = { ...STATE.learnedData, ...data.learnedData };
                }
                if (data.blockedWords) {
                    STATE.blockedWords = [...new Set([...STATE.blockedWords, ...data.blockedWords])];
                    updateBlockedWordsList();
                }
                
                saveState();
                addMessage('📥 Memoria importada exitosamente.', false);
            } catch (error) {
                addMessage('❌ Error al importar memoria: archivo inválido.', false);
            }
        };
        
        reader.readAsText(file);
    };
    
    input.click();
}

function viewUnknownQuestions() {
    const container = document.getElementById('unknownQuestionsList');
    
    if (!STATE.unknownQuestions || STATE.unknownQuestions.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary); font-size: 12px; padding: 8px; text-align: center;">No hay preguntas sin respuesta.</p>';
        return;
    }
    
    // Sort by count (most asked first)
    const sorted = [...STATE.unknownQuestions].sort((a, b) => b.count - a.count);
    
    container.innerHTML = sorted.map((item, index) => `
        <div class="unknown-item">
            <div style="flex: 1;">
                <div class="unknown-question">${item.question}</div>
                <div class="unknown-meta">Preguntado ${item.count} ${item.count === 1 ? 'vez' : 'veces'}</div>
            </div>
            <div class="unknown-actions">
                <button class="teach-btn-mini" onclick="teachFromUnknown(${index})">
                    <i class="fas fa-graduation-cap"></i> Enseñar
                </button>
                <button class="delete-btn-mini" onclick="deleteUnknownQuestion(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function teachFromUnknown(index) {
    const sorted = [...STATE.unknownQuestions].sort((a, b) => b.count - a.count);
    const question = sorted[index].question;
    
    // Auto-fill the teach form
    document.getElementById('teachQuestion').value = question;
    document.getElementById('teachAnswer').focus();
    
    // Scroll to teach section
    document.getElementById('teachAnswer').scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    addMessage(`💡 Ahora puedes enseñarme la respuesta para: "${question}"`, false);
}

function deleteUnknownQuestion(index) {
    const sorted = [...STATE.unknownQuestions].sort((a, b) => b.count - a.count);
    const questionToDelete = sorted[index].question;
    
    // Find and remove from original array
    const originalIndex = STATE.unknownQuestions.findIndex(q => q.question === questionToDelete);
    if (originalIndex !== -1) {
        STATE.unknownQuestions.splice(originalIndex, 1);
        saveState();
        viewUnknownQuestions();
        addMessage(`🗑️ Pregunta eliminada de la lista.`, false);
    }
}

function clearUnknownQuestions() {
    if (confirm('¿Estás seguro de que quieres limpiar todas las preguntas sin respuesta?')) {
        STATE.unknownQuestions = [];
        saveState();
        viewUnknownQuestions();
        addMessage('🗑️ Lista de preguntas sin respuesta limpiada.', false);
    }
}

function saveState() {
    localStorage.setItem('stroburry_state', JSON.stringify(STATE));
}

function loadState() {
    const savedState = localStorage.getItem('stroburry_state');
    if (savedState) {
        const loaded = JSON.parse(savedState);
        Object.assign(STATE, loaded);
    }

    const savedMemory = localStorage.getItem('stroburry_memory');
    if (savedMemory) {
        const memory = JSON.parse(savedMemory);
        STATE.learnedData = memory.learnedData || {};
        STATE.blockedWords = memory.blockedWords || [];
    }

    // Apply saved state to UI
    document.getElementById('languageSelect').value = STATE.currentLanguage;
    document.getElementById('modeSelect').value = STATE.currentMode;
    
    if (STATE.isDarkMode) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }

    translate(STATE.currentLanguage);
    switchSpecialty(STATE.currentSpecialty);
    
    if (STATE.isAdminActive) {
        document.getElementById('adminPanel').style.display = 'block';
        updateBlockedWordsList();
        viewUnknownQuestions(); // Load unknown questions if admin is active
    }
    
    updateBlockedWordsList();
}

// ========================================
// EVENT LISTENERS
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    loadState();

    // Specialty tabs
    document.querySelectorAll('.specialty-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            switchSpecialty(tab.dataset.specialty);
        });
    });

    // Language selector
    document.getElementById('languageSelect').addEventListener('change', (e) => {
        translate(e.target.value);
    });

    // Mode selector
    document.getElementById('modeSelect').addEventListener('change', (e) => {
        STATE.currentMode = e.target.value;
        saveState();
        
        const status = e.target.value === 'internet' ? 
            'Stroburry IA (Modo Internet Activo)' : 
            'Stroburry IA (Offline + Internet Mode)';
        document.getElementById('statusText').textContent = status;
    });

    // Admin activation
    document.getElementById('activateAdmin').addEventListener('click', activateAdmin);
    document.getElementById('deactivateAdmin').addEventListener('click', deactivateAdmin);
    document.getElementById('adminCode').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') activateAdmin();
    });

    // Admin features
    document.getElementById('teachBtn').addEventListener('click', teachStroburry);
    document.getElementById('addBlockBtn').addEventListener('click', addBlockedWord);
    document.getElementById('viewBlockBtn').addEventListener('click', viewBlockedWords);
    document.getElementById('clearBlockBtn').addEventListener('click', clearBlockedWords);
    document.getElementById('saveMemoryBtn').addEventListener('click', saveMemory);
    document.getElementById('clearMemoryBtn').addEventListener('click', clearMemory);
    document.getElementById('exportMemoryBtn').addEventListener('click', exportMemory);
    document.getElementById('importMemoryBtn').addEventListener('click', importMemory);
    document.getElementById('viewUnknownBtn').addEventListener('click', viewUnknownQuestions);
    document.getElementById('clearUnknownBtn').addEventListener('click', clearUnknownQuestions);

    // Action buttons
    document.getElementById('darkModeBtn').addEventListener('click', toggleDarkMode);
    document.getElementById('clearChatBtn').addEventListener('click', clearChat);
    document.getElementById('downloadChatBtn').addEventListener('click', downloadChat);

    // Chat input
    const chatInput = document.getElementById('chatInput');
    chatInput.addEventListener('input', () => {
        chatInput.style.height = 'auto';
        chatInput.style.height = Math.min(chatInput.scrollHeight, 150) + 'px';
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Send button
    document.getElementById('sendBtn').addEventListener('click', sendMessage);

    // Menu toggle for mobile
    document.getElementById('menuToggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('active');
    });

    // Calculator modal controls
    document.getElementById('calcFloatingBtn').addEventListener('click', () => {
        document.getElementById('calcModal').classList.add('active');
    });

    document.getElementById('closeCalc').addEventListener('click', () => {
        document.getElementById('calcModal').classList.remove('active');
    });

    document.getElementById('calcModal').addEventListener('click', (e) => {
        if (e.target.id === 'calcModal') {
            document.getElementById('calcModal').classList.remove('active');
        }
    });

    // Translator modal controls
    document.getElementById('translateFloatingBtn').addEventListener('click', () => {
        document.getElementById('translateModal').classList.add('active');
    });

    document.getElementById('closeTranslate').addEventListener('click', () => {
        document.getElementById('translateModal').classList.remove('active');
    });

    document.getElementById('translateModal').addEventListener('click', (e) => {
        if (e.target.id === 'translateModal') {
            document.getElementById('translateModal').classList.remove('active');
        }
    });

    // Auto-translate on input (with debounce)
    let translateTimeout;
    document.getElementById('translateInput').addEventListener('input', () => {
        clearTimeout(translateTimeout);
        translateTimeout = setTimeout(() => {
            translateText();
        }, 1000);
    });

    // Globe modal controls
    document.getElementById('globeFloatingBtn').addEventListener('click', () => {
        console.log('🌍 Botón globo clickeado');
        const modal = document.getElementById('globeModal');
        modal.classList.add('active');
        console.log('📦 Modal activado');
        
        setTimeout(() => {
            console.log('⏰ Iniciando globo...');
            initGlobe();
        }, 100);
    });

    document.getElementById('closeGlobe').addEventListener('click', () => {
        console.log('❌ Cerrando globo');
        document.getElementById('globeModal').classList.remove('active');
        stopGlobeAnimation();
    });

    document.getElementById('globeModal').addEventListener('click', (e) => {
        if (e.target.id === 'globeModal') {
            console.log('❌ Click fuera del globo - cerrando');
            document.getElementById('globeModal').classList.remove('active');
            stopGlobeAnimation();
        }
    });

    console.log('🍓 Stroburry IA initialized successfully!');
    console.log('🤖 Claude API integration active!');
    console.log('💬 Modo Internet = Respuestas con IA real de Claude');
    
    // API Test Button
    const testApiBtn = document.getElementById('testApiBtn');
    const apiTestResult = document.getElementById('apiTestResult');
    
    if (testApiBtn && apiTestResult) {
        testApiBtn.addEventListener('click', async () => {
            console.log('🧪 Testing Claude API...');
            
            // Show loading
            apiTestResult.className = 'loading';
            apiTestResult.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Probando conexión con Claude API...';
            apiTestResult.style.display = 'block';
            
            try {
                const testMessage = "Di 'Hola' en una palabra";
                const response = await callClaudeAPI(testMessage, 'Responde solo con "Hola"');
                
                console.log('✅ API Test Response:', response);
                
                // Show success
                apiTestResult.className = 'success';
                apiTestResult.innerHTML = `
                    <strong>✅ ¡API Funcionando!</strong><br>
                    <small>Modelo: ${ANTHROPIC_CONFIG.MODEL}</small><br>
                    <small>Respuesta: "${response.substring(0, 50)}${response.length > 50 ? '...' : ''}"</small>
                `;
                
            } catch (error) {
                console.error('❌ API Test Failed:', error);
                
                // Show error
                apiTestResult.className = 'error';
                apiTestResult.innerHTML = `
                    <strong>❌ Error de API</strong><br>
                    <small>${error.message}</small><br>
                    <small>Verifica tu API key en la consola</small>
                `;
            }
        });
    }
    
    // Show welcome message with Claude integration
    const welcomeMsg = `¡Hola! Soy Stroburry IA 🍓 

🤖 **Ahora potenciado con Claude AI** de Anthropic!

En modo Internet, usaré inteligencia artificial real para responder tus preguntas de forma más inteligente y natural.

¿En qué puedo ayudarte hoy?`;
    
    if (document.getElementById('chatMessages').children.length === 0) {
        addMessage(welcomeMsg, false);
    }
});

// ========================================
// SCIENTIFIC CALCULATOR FUNCTIONS
// ========================================

let calcCurrentValue = '0';
let calcLastAnswer = 0;
let calcAngleMode = 'deg'; // 'deg' or 'rad'

function calcInput(value) {
    // Remove initial zero when first input
    if (calcCurrentValue === '0' && value !== '.') {
        calcCurrentValue = value;
    } else {
        calcCurrentValue += value;
    }
    updateCalcDisplay();
}

function calcFunction(fn) {
    switch(fn) {
        case 'π':
            // Remove initial zero before adding π
            if (calcCurrentValue === '0') {
                calcCurrentValue = 'π';
            } else {
                calcCurrentValue += 'π';
            }
            break;
        case 'e':
            if (calcCurrentValue === '0') {
                calcCurrentValue = 'e';
            } else {
                calcCurrentValue += 'e';
            }
            break;
        case 'sin':
        case 'cos':
        case 'tan':
            if (calcCurrentValue === '0') {
                calcCurrentValue = fn + '(';
            } else {
                calcCurrentValue += fn + '(';
            }
            break;
        case 'sqrt':
            if (calcCurrentValue === '0') {
                calcCurrentValue = '√(';
            } else {
                calcCurrentValue += '√(';
            }
            break;
        case 'ln':
            if (calcCurrentValue === '0') {
                calcCurrentValue = 'ln(';
            } else {
                calcCurrentValue += 'ln(';
            }
            break;
        case 'log':
            if (calcCurrentValue === '0') {
                calcCurrentValue = 'log(';
            } else {
                calcCurrentValue += 'log(';
            }
            break;
        case 'pow':
            calcCurrentValue += '^';
            break;
        case 'ans':
            if (calcCurrentValue === '0') {
                calcCurrentValue = calcLastAnswer.toString();
            } else {
                calcCurrentValue += calcLastAnswer.toString();
            }
            break;
        case 'deg':
            calcAngleMode = 'deg';
            document.querySelector('[onclick="calcFunction(\'deg\')"]').style.background = 'var(--accent-gradient)';
            document.querySelector('[onclick="calcFunction(\'deg\')"]').style.color = 'white';
            document.querySelector('[onclick="calcFunction(\'rad\')"]').style.background = '';
            document.querySelector('[onclick="calcFunction(\'rad\')"]').style.color = '';
            break;
        case 'rad':
            calcAngleMode = 'rad';
            document.querySelector('[onclick="calcFunction(\'rad\')"]').style.background = 'var(--accent-gradient)';
            document.querySelector('[onclick="calcFunction(\'rad\')"]').style.color = 'white';
            document.querySelector('[onclick="calcFunction(\'deg\')"]').style.background = '';
            document.querySelector('[onclick="calcFunction(\'deg\')"]').style.color = '';
            break;
        case 'factorial':
            calcCurrentValue += '!';
            break;
        case 'exp':
            calcCurrentValue += 'e^';
            break;
        case 'inv':
            calcCurrentValue = '1/(' + calcCurrentValue + ')';
            break;
    }
    updateCalcDisplay();
}

function calcClear() {
    calcCurrentValue = '0';
    updateCalcDisplay();
}

function calcEquals() {
    try {
        let expr = calcCurrentValue;
        
        // Handle implicit multiplication: )(  →  )*(
        expr = expr.replace(/\)\(/g, ')*(');
        // Handle implicit multiplication: 2( → 2*(
        expr = expr.replace(/(\d)\(/g, '$1*(');
        // Handle implicit multiplication: )2 → )*2
        expr = expr.replace(/\)(\d)/g, ')*$1');
        
        // Replace symbols
        expr = expr.replace(/π/g, Math.PI);
        expr = expr.replace(/\be\b/g, Math.E);
        expr = expr.replace(/×/g, '*');
        expr = expr.replace(/÷/g, '/');
        expr = expr.replace(/−/g, '-');
        
        // Handle square root
        expr = expr.replace(/√\(([^)]+)\)/g, 'Math.sqrt($1)');
        
        // Handle trig functions (convert to radians if needed)
        if (calcAngleMode === 'deg') {
            expr = expr.replace(/sin\(([^)]+)\)/g, 'Math.sin(($1)*Math.PI/180)');
            expr = expr.replace(/cos\(([^)]+)\)/g, 'Math.cos(($1)*Math.PI/180)');
            expr = expr.replace(/tan\(([^)]+)\)/g, 'Math.tan(($1)*Math.PI/180)');
        } else {
            expr = expr.replace(/sin\(([^)]+)\)/g, 'Math.sin($1)');
            expr = expr.replace(/cos\(([^)]+)\)/g, 'Math.cos($1)');
            expr = expr.replace(/tan\(([^)]+)\)/g, 'Math.tan($1)');
        }
        
        // Handle logarithms
        expr = expr.replace(/ln\(([^)]+)\)/g, 'Math.log($1)');
        expr = expr.replace(/log\(([^)]+)\)/g, 'Math.log10($1)');
        
        // Handle power
        expr = expr.replace(/\^/g, '**');
        
        // Handle factorial
        expr = expr.replace(/(\d+)!/g, (match, num) => {
            let n = parseInt(num);
            let result = 1;
            for (let i = 2; i <= n; i++) result *= i;
            return result;
        });
        
        // Evaluate
        const result = eval(expr);
        calcLastAnswer = result;
        calcCurrentValue = result.toString();
        updateCalcDisplay();
        
    } catch (error) {
        calcCurrentValue = 'Error';
        updateCalcDisplay();
        setTimeout(() => {
            calcCurrentValue = '0';
            updateCalcDisplay();
        }, 1500);
    }
}

function updateCalcDisplay() {
    document.getElementById('calcDisplay').textContent = calcCurrentValue;
}

// ========================================
// TRANSLATOR FUNCTIONS
// ========================================

function swapLanguages() {
    const from = document.getElementById('translateFrom');
    const to = document.getElementById('translateTo');
    const input = document.getElementById('translateInput');
    const output = document.getElementById('translateOutput');
    
    // Swap select values
    const tempValue = from.value;
    from.value = to.value;
    to.value = tempValue;
    
    // Swap text content
    const tempText = input.value;
    input.value = output.value;
    output.value = tempText;
}

async function translateText() {
    const from = document.getElementById('translateFrom').value;
    const to = document.getElementById('translateTo').value;
    const text = document.getElementById('translateInput').value.trim();
    const output = document.getElementById('translateOutput');
    
    if (!text) {
        output.value = '';
        return;
    }
    
    output.value = 'Traduciendo...';
    
    try {
        // Using MyMemory Translation API (free, no key needed)
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from === 'auto' ? '' : from}|${to}`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.responseData && data.responseData.translatedText) {
            output.value = data.responseData.translatedText;
        } else {
            output.value = 'Error: No se pudo traducir el texto.';
        }
    } catch (error) {
        console.error('Translation error:', error);
        output.value = 'Error: No se pudo conectar al servicio de traducción.';
    }
}

// ========================================
// 3D GLOBE FUNCTIONS (Canvas 2D)
// ========================================


let globeAnimationId = null;
let autoRotate = false;


function initGlobe() {
    const canvas = document.getElementById('globeCanvas');
    const container = canvas.parentElement;
    canvas.width = container.clientWidth || 650;
    canvas.height = container.clientHeight || 480;
    const ctx = canvas.getContext('2d');

    // Globe state
    let lon0 = 0, lat0 = 0;
    let zoom = 1;
    let isDragging = false;
    let lastX = 0, lastY = 0;

    // =====================================================
    // REAL COUNTRY BORDERS (GeoJSON-style polygon data)
    // Each country: { name, color, flag, capital, tz, pop, shapes: [[[lon,lat],...]] }
    // =====================================================
    const WORLD = [
        // ===== NORTH AMERICA =====
        { name:"Canadá", flag:"🇨🇦", capital:"Ottawa", tz:"America/Toronto", pop:"38M",
          shapes:[[[-141,60],[-136,59],[-130,54],[-124,49],[-95,49],[-83,46],[-77,44],[-75,45],[-72,45],[-67,47],[-64,44],[-60,46],[-64,47],[-66,44],[-60,47],[-53,47],[-56,47],[-59,46],[-64,44],[-66,47],[-63,46],[-62,47],[-64,48],[-68,49],[-70,50],[-72,51],[-79,51],[-79,56],[-83,58],[-85,60],[-90,60],[-96,60],[-100,60],[-110,60],[-120,60],[-129,60],[-135,60],[-140,60],[-141,60]]],
          color:'#2d6a4f'},
        { name:"Estados Unidos", flag:"🇺🇸", capital:"Washington D.C.", tz:"America/New_York", pop:"331M",
          shapes:[[[-124,49],[-117,49],[-111,49],[-104,49],[-100,49],[-97,49],[-91,48],[-87,47],[-83,46],[-77,44],[-75,45],[-72,43],[-70,43],[-67,44],[-67,47],[-70,47],[-72,45],[-75,45],[-77,38],[-76,35],[-78,34],[-80,32],[-81,30],[-82,29],[-84,30],[-87,30],[-88,30],[-89,29],[-91,29],[-94,29],[-96,26],[-97,26],[-97,28],[-100,28],[-103,29],[-106,32],[-108,32],[-111,31],[-114,32],[-117,32],[-117,33],[-120,35],[-122,37],[-124,38],[-124,42],[-124,46],[-124,49]]],
          color:'#1d6fa4'},
        { name:"Alaska", flag:"🇺🇸", capital:"Juneau", tz:"America/Anchorage", pop:"733K",
          shapes:[[[-168,66],[-164,67],[-161,66],[-160,62],[-161,60],[-158,57],[-154,57],[-152,58],[-148,60],[-145,61],[-143,60],[-141,60],[-141,58],[-136,59],[-130,55],[-132,57],[-136,58],[-140,60],[-141,60],[-141,64],[-145,66],[-155,64],[-162,64],[-168,66]]],
          color:'#1d6fa4'},
        { name:"México", flag:"🇲🇽", capital:"Ciudad de México", tz:"America/Mexico_City", pop:"130M",
          shapes:[[[-117,32],[-114,32],[-111,31],[-108,32],[-106,32],[-103,29],[-100,28],[-97,26],[-97,22],[-95,19],[-92,18],[-90,16],[-92,15],[-94,16],[-97,15],[-98,16],[-100,16],[-103,19],[-105,21],[-106,22],[-108,23],[-110,24],[-112,27],[-115,30],[-117,32]]],
          color:'#52b788'},
        { name:"Guatemala", flag:"🇬🇹", capital:"Ciudad de Guatemala", tz:"America/Guatemala", pop:"17M",
          shapes:[[[-92,18],[-90,16],[-89,16],[-89,15],[-90,14],[-92,14],[-93,15],[-92,16],[-92,18]]],
          color:'#40916c'},
        { name:"Belice", flag:"🇧🇿", capital:"Belmopán", tz:"America/Belize", pop:"405K",
          shapes:[[[-89,18],[-89,16],[-89,15],[-88,16],[-88,17],[-89,18]]],
          color:'#74c69d'},
        { name:"Honduras", flag:"🇭🇳", capital:"Tegucigalpa", tz:"America/Tegucigalpa", pop:"10M",
          shapes:[[[-89,16],[-89,15],[-90,14],[-88,14],[-87,14],[-84,15],[-83,15],[-84,16],[-86,16],[-87,16],[-89,16]]],
          color:'#52b788'},
        { name:"El Salvador", flag:"🇸🇻", capital:"San Salvador", tz:"America/El_Salvador", pop:"6.5M",
          shapes:[[[-90,14],[-89,14],[-88,14],[-88,13],[-90,13],[-90,14]]],
          color:'#74c69d'},
        { name:"Nicaragua", flag:"🇳🇮", capital:"Managua", tz:"America/Managua", pop:"6.6M",
          shapes:[[[-87,14],[-84,15],[-83,15],[-83,13],[-84,11],[-87,13],[-87,14]]],
          color:'#40916c'},
        { name:"Costa Rica", flag:"🇨🇷", capital:"San José", tz:"America/Costa_Rica", pop:"5.2M",
          shapes:[[[-84,11],[-83,10],[-83,9],[-84,9],[-85,10],[-84,11]]],
          color:'#52b788'},
        { name:"Panamá", flag:"🇵🇦", capital:"Ciudad de Panamá", tz:"America/Panama", pop:"4.4M",
          shapes:[[[-82,8],[-80,8],[-78,8],[-77,7],[-77,9],[-79,9],[-82,9],[-82,8]]],
          color:'#74c69d'},
        { name:"Cuba", flag:"🇨🇺", capital:"La Habana", tz:"America/Havana", pop:"11M",
          shapes:[[[-85,22],[-82,23],[-80,23],[-75,20],[-75,20],[-77,20],[-80,22],[-83,22],[-85,22]]],
          color:'#1b4332'},
        { name:"Jamaica", flag:"🇯🇲", capital:"Kingston", tz:"America/Jamaica", pop:"3M",
          shapes:[[[-78,18],[-77,18],[-76,17],[-77,17],[-78,18]]],
          color:'#40916c'},
        { name:"Haití", flag:"🇭🇹", capital:"Puerto Príncipe", tz:"America/Port-au-Prince", pop:"11M",
          shapes:[[[-74,19],[-72,19],[-72,18],[-74,18],[-74,19]]],
          color:'#52b788'},
        { name:"Rep. Dominicana", flag:"🇩🇴", capital:"Santo Domingo", tz:"America/Santo_Domingo", pop:"11M",
          shapes:[[[-72,19],[-70,20],[-69,19],[-70,18],[-72,18],[-72,19]]],
          color:'#74c69d'},
        { name:"Colombia", flag:"🇨🇴", capital:"Bogotá", tz:"America/Bogota", pop:"51M",
          shapes:[[[-77,8],[-77,7],[-76,0],[-72,1],[-70,2],[-68,2],[-67,4],[-68,6],[-72,7],[-74,11],[-77,8]]],
          color:'#1d3557'},
        { name:"Venezuela", flag:"🇻🇪", capital:"Caracas", tz:"America/Caracas", pop:"32M",
          shapes:[[[-72,7],[-68,6],[-67,4],[-60,5],[-61,8],[-63,10],[-67,11],[-73,11],[-72,7]]],
          color:'#457b9d'},
        { name:"Guyana", flag:"🇬🇾", capital:"Georgetown", tz:"America/Guyana", pop:"800K",
          shapes:[[[-60,8],[-60,5],[-57,6],[-57,8],[-59,8],[-60,8]]],
          color:'#1d3557'},
        { name:"Surinam", flag:"🇸🇷", capital:"Paramaribo", tz:"America/Paramaribo", pop:"612K",
          shapes:[[[-57,6],[-54,6],[-54,4],[-57,4],[-57,6]]],
          color:'#457b9d'},
        { name:"Brasil", flag:"🇧🇷", capital:"Brasília", tz:"America/Sao_Paulo", pop:"215M",
          shapes:[[[-34,-4],[-35,-9],[-37,-11],[-38,-13],[-39,-16],[-39,-19],[-40,-22],[-44,-23],[-47,-24],[-48,-28],[-51,-30],[-53,-33],[-53,-30],[-51,-28],[-48,-26],[-44,-23],[-43,-21],[-44,-20],[-44,-16],[-43,-13],[-43,-10],[-45,-8],[-48,-6],[-50,-2],[-50,1],[-52,2],[-53,4],[-60,5],[-67,4],[-68,2],[-72,1],[-76,0],[-76,-2],[-73,-6],[-70,-9],[-70,-14],[-68,-14],[-65,-15],[-61,-14],[-60,-14],[-58,-14],[-57,-12],[-57,-10],[-58,-8],[-57,-6],[-54,-4],[-52,-3],[-50,-2],[-48,-1],[-44,-3],[-41,-3],[-38,-3],[-35,-4],[-34,-4]]],
          color:'#2d6a4f'},
        { name:"Ecuador", flag:"🇪🇨", capital:"Quito", tz:"America/Guayaquil", pop:"18M",
          shapes:[[[-80,-2],[-78,-1],[-76,0],[-76,-2],[-77,-4],[-80,-3],[-80,-2]]],
          color:'#40916c'},
        { name:"Perú", flag:"🇵🇪", capital:"Lima", tz:"America/Lima", pop:"33M",
          shapes:[[[-81,-4],[-80,-3],[-77,-4],[-76,-2],[-76,0],[-72,1],[-70,2],[-70,-4],[-70,-9],[-73,-6],[-76,-8],[-78,-8],[-80,-5],[-81,-4]]],
          color:'#52b788'},
        { name:"Bolivia", flag:"🇧🇴", capital:"Sucre", tz:"America/La_Paz", pop:"12M",
          shapes:[[[-70,-9],[-70,-14],[-68,-14],[-65,-15],[-61,-14],[-60,-14],[-60,-16],[-63,-22],[-64,-22],[-68,-22],[-69,-19],[-70,-14],[-70,-9]]],
          color:'#74c69d'},
        { name:"Paraguay", flag:"🇵🇾", capital:"Asunción", tz:"America/Asuncion", pop:"7.4M",
          shapes:[[[-58,-20],[-57,-22],[-58,-22],[-62,-22],[-63,-22],[-60,-16],[-60,-14],[-58,-14],[-57,-14],[-57,-17],[-58,-20]]],
          color:'#1b4332'},
        { name:"Chile", flag:"🇨🇱", capital:"Santiago", tz:"America/Santiago", pop:"19M",
          shapes:[[[-68,-22],[-68,-26],[-70,-27],[-71,-30],[-72,-36],[-72,-40],[-71,-44],[-68,-50],[-70,-55],[-72,-50],[-71,-44],[-72,-40],[-72,-36],[-71,-30],[-70,-27],[-68,-26],[-68,-22]]],
          color:'#2d6a4f'},
        { name:"Argentina", flag:"🇦🇷", capital:"Buenos Aires", tz:"America/Argentina/Buenos_Aires", pop:"45M",
          shapes:[[[-58,-20],[-57,-22],[-63,-22],[-64,-22],[-68,-22],[-68,-26],[-70,-27],[-71,-30],[-65,-28],[-63,-25],[-60,-23],[-58,-22],[-57,-22],[-58,-20],[-58,-18],[-60,-16],[-60,-14],[-62,-12],[-62,-16],[-64,-22],[-68,-22],[-68,-26],[-68,-30],[-66,-32],[-64,-34],[-60,-34],[-58,-34],[-55,-38],[-53,-40],[-65,-44],[-68,-48],[-66,-52],[-68,-54],[-70,-52],[-68,-48],[-65,-44],[-62,-40],[-58,-38],[-55,-38],[-58,-34],[-60,-34],[-64,-34],[-66,-32],[-68,-28],[-68,-22],[-58,-20]]],
          color:'#1d3557'},
        { name:"Uruguay", flag:"🇺🇾", capital:"Montevideo", tz:"America/Montevideo", pop:"3.5M",
          shapes:[[[-58,-33],[-57,-32],[-54,-32],[-54,-34],[-56,-34],[-58,-33]]],
          color:'#457b9d'},

        // ===== EUROPE =====
        { name:"Portugal", flag:"🇵🇹", capital:"Lisboa", tz:"Europe/Lisbon", pop:"10.3M",
          shapes:[[[-9,42],[-9,39],[-7,37],[-7,39],[-9,40],[-9,42]]],
          color:'#e63946'},
        { name:"España", flag:"🇪🇸", capital:"Madrid", tz:"Europe/Madrid", pop:"47M",
          shapes:[[[-9,44],[-1,44],[3,43],[3,42],[1,41],[0,39],[-1,37],[-3,36],[-5,36],[-6,37],[-7,37],[-9,39],[-9,44]]],
          color:'#f4a261'},
        { name:"Francia", flag:"🇫🇷", capital:"París", tz:"Europe/Paris", pop:"68M",
          shapes:[[[-4,47],[-2,49],[2,51],[3,50],[5,49],[7,48],[7,47],[6,44],[3,43],[0,43],[-1,44],[-4,47]]],
          color:'#e9c46a'},
        { name:"Alemania", flag:"🇩🇪", capital:"Berlín", tz:"Europe/Berlin", pop:"84M",
          shapes:[[[6,51],[7,53],[9,54],[12,54],[14,54],[15,51],[14,51],[12,48],[10,48],[8,48],[6,49],[6,51]]],
          color:'#264653'},
        { name:"Italia", flag:"🇮🇹", capital:"Roma", tz:"Europe/Rome", pop:"60M",
          shapes:[[[7,44],[8,46],[10,47],[13,46],[14,44],[16,42],[16,40],[18,40],[16,38],[15,37],[13,38],[13,40],[12,38],[11,38],[10,43],[7,44]],
                  [[12,38],[13,38],[12,37],[12,38]]],
          color:'#2a9d8f'},
        { name:"Reino Unido", flag:"🇬🇧", capital:"Londres", tz:"Europe/London", pop:"67M",
          shapes:[[[-6,58],[-3,58],[-2,57],[0,53],[-1,51],[-3,50],[-5,50],[-5,52],[-4,54],[-6,56],[-6,58]],
                  [[-6,56],[-5,57],[-3,58],[-4,57],[-6,56]]],
          color:'#e76f51'},
        { name:"Irlanda", flag:"🇮🇪", capital:"Dublín", tz:"Europe/Dublin", pop:"5M",
          shapes:[[[-10,54],[-8,55],[-6,55],[-6,53],[-8,52],[-10,54]]],
          color:'#52b788'},
        { name:"Países Bajos", flag:"🇳🇱", capital:"Ámsterdam", tz:"Europe/Amsterdam", pop:"17.8M",
          shapes:[[[4,53],[5,52],[6,51],[6,53],[5,53],[4,53]]],
          color:'#f4a261'},
        { name:"Bélgica", flag:"🇧🇪", capital:"Bruselas", tz:"Europe/Brussels", pop:"11.6M",
          shapes:[[[3,51],[4,51],[6,51],[5,49],[3,50],[3,51]]],
          color:'#e9c46a'},
        { name:"Suiza", flag:"🇨🇭", capital:"Berna", tz:"Europe/Zurich", pop:"8.7M",
          shapes:[[[6,47],[8,47],[10,48],[10,46],[8,46],[6,46],[6,47]]],
          color:'#e63946'},
        { name:"Austria", flag:"🇦🇹", capital:"Viena", tz:"Europe/Vienna", pop:"9M",
          shapes:[[[10,48],[13,48],[17,48],[17,47],[15,47],[12,47],[10,47],[10,48]]],
          color:'#2a9d8f'},
        { name:"Polonia", flag:"🇵🇱", capital:"Varsovia", tz:"Europe/Warsaw", pop:"38M",
          shapes:[[[14,54],[18,55],[24,54],[23,51],[22,49],[18,49],[14,51],[14,54]]],
          color:'#264653'},
        { name:"Chequia", flag:"🇨🇿", capital:"Praga", tz:"Europe/Prague", pop:"10.9M",
          shapes:[[[13,51],[15,51],[18,50],[18,49],[15,49],[13,50],[13,51]]],
          color:'#e76f51'},
        { name:"Eslovaquia", flag:"🇸🇰", capital:"Bratislava", tz:"Europe/Bratislava", pop:"5.5M",
          shapes:[[[18,49],[22,49],[22,48],[18,48],[17,48],[18,49]]],
          color:'#e9c46a'},
        { name:"Hungría", flag:"🇭🇺", capital:"Budapest", tz:"Europe/Budapest", pop:"10M",
          shapes:[[[17,48],[22,48],[22,47],[18,46],[16,46],[15,47],[17,48]]],
          color:'#f4a261'},
        { name:"Rumania", flag:"🇷🇴", capital:"Bucarest", tz:"Europe/Bucharest", pop:"19M",
          shapes:[[[22,48],[26,48],[30,45],[29,44],[25,44],[22,45],[22,48]]],
          color:'#e63946'},
        { name:"Bulgaria", flag:"🇧🇬", capital:"Sofía", tz:"Europe/Sofia", pop:"6.5M",
          shapes:[[[22,44],[25,44],[28,44],[28,42],[26,42],[22,42],[22,44]]],
          color:'#264653'},
        { name:"Serbia", flag:"🇷🇸", capital:"Belgrado", tz:"Europe/Belgrade", pop:"7M",
          shapes:[[[20,46],[22,46],[22,44],[22,42],[20,43],[19,44],[20,46]]],
          color:'#2a9d8f'},
        { name:"Grecia", flag:"🇬🇷", capital:"Atenas", tz:"Europe/Athens", pop:"10.7M",
          shapes:[[[20,42],[22,42],[26,42],[28,42],[28,40],[25,37],[22,37],[21,38],[20,40],[20,42]]],
          color:'#52b788'},
        { name:"Ucrania", flag:"🇺🇦", capital:"Kiev", tz:"Europe/Kiev", pop:"43M",
          shapes:[[[22,52],[26,52],[32,52],[38,50],[38,47],[33,46],[30,46],[26,48],[22,48],[22,52]]],
          color:'#f4a261'},
        { name:"Bielorrusia", flag:"🇧🇾", capital:"Minsk", tz:"Europe/Minsk", pop:"9.4M",
          shapes:[[[24,52],[28,54],[32,54],[32,52],[28,51],[24,52]]],
          color:'#e9c46a'},
        { name:"Suecia", flag:"🇸🇪", capital:"Estocolmo", tz:"Europe/Stockholm", pop:"10.5M",
          shapes:[[[12,56],[14,60],[18,68],[20,68],[22,66],[24,66],[22,64],[18,62],[14,58],[12,56]]],
          color:'#264653'},
        { name:"Noruega", flag:"🇳🇴", capital:"Oslo", tz:"Europe/Oslo", pop:"5.4M",
          shapes:[[[5,58],[8,58],[12,65],[15,70],[18,70],[24,70],[28,72],[30,72],[28,70],[24,68],[20,68],[18,68],[14,60],[12,58],[8,58],[5,58]]],
          color:'#e63946'},
        { name:"Finlandia", flag:"🇫🇮", capital:"Helsinki", tz:"Europe/Helsinki", pop:"5.5M",
          shapes:[[[24,60],[26,66],[28,72],[30,70],[28,68],[28,64],[26,62],[24,60]]],
          color:'#2a9d8f'},
        { name:"Dinamarca", flag:"🇩🇰", capital:"Copenhague", tz:"Europe/Copenhagen", pop:"5.9M",
          shapes:[[[8,56],[8,58],[10,58],[12,56],[10,55],[8,55],[8,56]]],
          color:'#e76f51'},
        { name:"Islandia", flag:"🇮🇸", capital:"Reikiavik", tz:"Atlantic/Reykjavik", pop:"370K",
          shapes:[[[-24,64],[-22,66],[-16,66],[-14,64],[-18,63],[-22,63],[-24,64]]],
          color:'#2d6a4f'},
        { name:"Rusia", flag:"🇷🇺", capital:"Moscú", tz:"Europe/Moscow", pop:"145M",
          shapes:[[[32,70],[60,74],[90,74],[120,72],[140,72],[168,70],[180,68],[168,64],[140,60],[130,50],[128,44],[130,42],[138,46],[138,50],[130,50],[120,52],[110,54],[100,56],[90,56],[82,54],[78,52],[66,52],[62,56],[60,60],[56,58],[52,54],[46,46],[44,42],[42,42],[38,44],[38,50],[32,52],[30,58],[28,70],[32,70]]],
          color:'#2d4a8a'},
        { name:"Turquía", flag:"🇹🇷", capital:"Ankara", tz:"Europe/Istanbul", pop:"85M",
          shapes:[[[26,42],[36,42],[44,42],[44,38],[36,36],[28,36],[26,38],[26,42]]],
          color:'#e63946'},

        // ===== AFRICA =====
        { name:"Marruecos", flag:"🇲🇦", capital:"Rabat", tz:"Africa/Casablanca", pop:"37M",
          shapes:[[[-6,36],[-2,35],[2,34],[2,32],[0,28],[-6,28],[-8,30],[-10,30],[-6,32],[-6,36]]],
          color:'#e63946'},
        { name:"Argelia", flag:"🇩🇿", capital:"Argel", tz:"Africa/Algiers", pop:"45M",
          shapes:[[[2,34],[8,37],[8,34],[8,28],[4,22],[0,20],[-2,20],[0,28],[2,32],[2,34]]],
          color:'#2d6a4f'},
        { name:"Túnez", flag:"🇹🇳", capital:"Túnez", tz:"Africa/Tunis", pop:"12M",
          shapes:[[[8,37],[10,37],[10,32],[8,34],[8,37]]],
          color:'#e9c46a'},
        { name:"Libia", flag:"🇱🇾", capital:"Trípoli", tz:"Africa/Tripoli", pop:"7M",
          shapes:[[[8,34],[14,32],[20,32],[25,22],[20,20],[15,20],[10,22],[8,28],[8,34]]],
          color:'#264653'},
        { name:"Egipto", flag:"🇪🇬", capital:"El Cairo", tz:"Africa/Cairo", pop:"104M",
          shapes:[[[25,22],[32,22],[36,22],[34,28],[32,30],[28,30],[25,26],[25,22]]],
          color:'#f4a261'},
        { name:"Mauritania", flag:"🇲🇷", capital:"Nuakchot", tz:"Africa/Nouakchott", pop:"4.5M",
          shapes:[[[-6,28],[-4,22],[-6,16],[-8,16],[-10,16],[-16,16],[-16,20],[-8,22],[-6,28]]],
          color:'#52b788'},
        { name:"Malí", flag:"🇲🇱", capital:"Bamako", tz:"Africa/Bamako", pop:"22M",
          shapes:[[[-4,22],[0,20],[4,22],[8,18],[4,14],[0,12],[-4,12],[-8,12],[-8,16],[-6,16],[-4,22]]],
          color:'#2d6a4f'},
        { name:"Níger", flag:"🇳🇪", capital:"Niamey", tz:"Africa/Niamey", pop:"25M",
          shapes:[[[4,22],[8,18],[14,18],[14,22],[12,22],[8,22],[4,22]]],
          color:'#e63946'},
        { name:"Chad", flag:"🇹🇩", capital:"Yamena", tz:"Africa/Ndjamena", pop:"17M",
          shapes:[[[14,22],[20,22],[24,20],[24,14],[22,10],[18,10],[14,12],[14,18],[14,22]]],
          color:'#264653'},
        { name:"Sudán", flag:"🇸🇩", capital:"Jartum", tz:"Africa/Khartoum", pop:"45M",
          shapes:[[[25,22],[36,22],[38,18],[38,14],[34,10],[30,8],[28,10],[24,14],[24,20],[25,22]]],
          color:'#2a9d8f'},
        { name:"Etiopía", flag:"🇪🇹", capital:"Adís Abeba", tz:"Africa/Addis_Ababa", pop:"120M",
          shapes:[[[38,14],[42,12],[44,10],[44,8],[40,4],[38,4],[34,6],[34,10],[38,14]]],
          color:'#e9c46a'},
        { name:"Somalia", flag:"🇸🇴", capital:"Mogadiscio", tz:"Africa/Mogadishu", pop:"17M",
          shapes:[[[44,10],[50,12],[52,10],[52,4],[46,0],[42,2],[40,4],[44,8],[44,10]]],
          color:'#f4a261'},
        { name:"Kenia", flag:"🇰🇪", capital:"Nairobi", tz:"Africa/Nairobi", pop:"55M",
          shapes:[[[34,-4],[40,-4],[42,0],[38,4],[34,6],[34,0],[34,-4]]],
          color:'#e76f51'},
        { name:"Tanzania", flag:"🇹🇿", capital:"Dodoma", tz:"Africa/Dar_es_Salaam", pop:"63M",
          shapes:[[[30,-12],[34,-12],[40,-10],[40,-4],[34,-4],[34,0],[30,0],[30,-4],[28,-8],[30,-12]]],
          color:'#2d6a4f'},
        { name:"Mozambique", flag:"🇲🇿", capital:"Maputo", tz:"Africa/Maputo", pop:"33M",
          shapes:[[[34,-12],[36,-14],[40,-16],[36,-22],[34,-26],[32,-26],[32,-20],[34,-14],[34,-12]]],
          color:'#52b788'},
        { name:"Sudáfrica", flag:"🇿🇦", capital:"Pretoria", tz:"Africa/Johannesburg", pop:"60M",
          shapes:[[[18,-34],[22,-34],[28,-30],[32,-28],[32,-30],[28,-34],[20,-36],[18,-34]]],
          color:'#264653'},
        { name:"Angola", flag:"🇦🇴", capital:"Luanda", tz:"Africa/Luanda", pop:"35M",
          shapes:[[[12,-6],[14,-4],[18,-4],[24,-6],[24,-14],[20,-18],[16,-18],[12,-16],[12,-6]]],
          color:'#e63946'},
        { name:"Nigeria", flag:"🇳🇬", capital:"Abuja", tz:"Africa/Lagos", pop:"220M",
          shapes:[[[4,8],[8,10],[12,10],[14,12],[14,8],[10,6],[6,4],[4,6],[4,8]]],
          color:'#2a9d8f'},
        { name:"Ghana", flag:"🇬🇭", capital:"Acra", tz:"Africa/Accra", pop:"33M",
          shapes:[[[-2,8],[0,8],[2,8],[2,6],[0,4],[-2,4],[-4,6],[-2,8]]],
          color:'#e9c46a'},
        { name:"Camerún", flag:"🇨🇲", capital:"Yaundé", tz:"Africa/Douala", pop:"27M",
          shapes:[[[8,8],[12,8],[14,8],[14,6],[12,4],[10,2],[8,4],[8,8]]],
          color:'#40916c'},
        { name:"R.D. del Congo", flag:"🇨🇩", capital:"Kinshasa", tz:"Africa/Kinshasa", pop:"100M",
          shapes:[[[12,-6],[18,-4],[24,-6],[24,-14],[30,-12],[30,-6],[28,-2],[26,0],[24,2],[20,4],[18,4],[14,4],[12,4],[12,-2],[12,-6]]],
          color:'#1d3557'},
        { name:"Etiopía", flag:"🇪🇹", capital:"Addis Abeba", tz:"Africa/Addis_Ababa", pop:"120M",
          shapes:[[[38,14],[44,10],[46,8],[46,4],[42,2],[38,4],[34,6],[34,10],[38,14]]],
          color:'#f4a261'},
        { name:"Madagascar", flag:"🇲🇬", capital:"Antananarivo", tz:"Indian/Antananarivo", pop:"28M",
          shapes:[[[44,-12],[50,-14],[50,-24],[44,-26],[44,-16],[44,-12]]],
          color:'#e76f51'},
        { name:"Zambia", flag:"🇿🇲", capital:"Lusaka", tz:"Africa/Lusaka", pop:"19M",
          shapes:[[[24,-14],[28,-10],[30,-12],[30,-18],[26,-18],[24,-16],[24,-14]]],
          color:'#52b788'},
        { name:"Zimbabue", flag:"🇿🇼", capital:"Harare", tz:"Africa/Harare", pop:"15M",
          shapes:[[[26,-18],[30,-18],[32,-20],[32,-24],[28,-22],[26,-20],[26,-18]]],
          color:'#2d6a4f'},

        // ===== ASIA =====
        { name:"China", flag:"🇨🇳", capital:"Pekín", tz:"Asia/Shanghai", pop:"1.4B",
          shapes:[[[74,40],[78,42],[80,44],[80,50],[90,50],[100,52],[110,52],[120,52],[130,48],[130,44],[120,40],[116,40],[110,36],[110,28],[106,24],[100,22],[98,22],[96,24],[90,28],[86,28],[80,32],[76,34],[74,36],[74,40]]],
          color:'#e63946'},
        { name:"India", flag:"🇮🇳", capital:"Nueva Delhi", tz:"Asia/Kolkata", pop:"1.4B",
          shapes:[[[68,24],[72,24],[78,30],[80,32],[86,28],[90,26],[92,22],[88,20],[80,14],[78,10],[76,8],[74,14],[68,24]]],
          color:'#f4a261'},
        { name:"Pakistán", flag:"🇵🇰", capital:"Islamabad", tz:"Asia/Karachi", pop:"225M",
          shapes:[[[62,26],[66,30],[68,30],[68,24],[72,24],[74,34],[70,36],[66,34],[62,30],[62,26]]],
          color:'#2d6a4f'},
        { name:"Afganistán", flag:"🇦🇫", capital:"Kabul", tz:"Asia/Kabul", pop:"40M",
          shapes:[[[62,36],[66,38],[72,38],[74,36],[68,30],[66,30],[62,30],[60,34],[62,36]]],
          color:'#264653'},
        { name:"Irán", flag:"🇮🇷", capital:"Teherán", tz:"Asia/Tehran", pop:"87M",
          shapes:[[[44,38],[48,40],[54,40],[60,38],[60,34],[58,28],[56,24],[52,26],[46,28],[44,30],[44,36],[44,38]]],
          color:'#2a9d8f'},
        { name:"Iraq", flag:"🇮🇶", capital:"Bagdad", tz:"Asia/Baghdad", pop:"42M",
          shapes:[[[38,38],[42,38],[48,40],[46,34],[46,30],[44,30],[38,32],[38,36],[38,38]]],
          color:'#e9c46a'},
        { name:"Arabia Saudita", flag:"🇸🇦", capital:"Riad", tz:"Asia/Riyadh", pop:"35M",
          shapes:[[[36,30],[44,30],[52,26],[56,24],[58,22],[50,18],[44,18],[36,20],[36,24],[38,28],[36,30]]],
          color:'#52b788'},
        { name:"Kazajistán", flag:"🇰🇿", capital:"Astana", tz:"Asia/Almaty", pop:"19M",
          shapes:[[[52,46],[60,46],[66,52],[78,52],[80,50],[80,44],[76,40],[68,40],[62,40],[52,42],[52,46]]],
          color:'#2d4a8a'},
        { name:"Mongolia", flag:"🇲🇳", capital:"Ulán Bator", tz:"Asia/Ulaanbaatar", pop:"3.4M",
          shapes:[[[80,50],[90,50],[100,52],[110,52],[116,50],[116,44],[110,44],[100,44],[90,48],[82,48],[80,50]]],
          color:'#e76f51'},
        { name:"Japón", flag:"🇯🇵", capital:"Tokio", tz:"Asia/Tokyo", pop:"125M",
          shapes:[[[130,32],[132,34],[134,36],[136,38],[138,40],[140,42],[142,44],[142,42],[140,38],[138,34],[136,32],[132,30],[130,32]],
                  [[142,44],[144,44],[144,42],[142,42],[142,44]]],
          color:'#e63946'},
        { name:"Corea del Sur", flag:"🇰🇷", capital:"Seúl", tz:"Asia/Seoul", pop:"52M",
          shapes:[[[126,34],[128,38],[130,38],[130,34],[128,34],[126,34]]],
          color:'#264653'},
        { name:"Corea del Norte", flag:"🇰🇵", capital:"Pionyang", tz:"Asia/Pyongyang", pop:"25M",
          shapes:[[[124,38],[128,42],[130,40],[130,38],[128,38],[126,38],[124,38]]],
          color:'#2d6a4f'},
        { name:"Vietnam", flag:"🇻🇳", capital:"Hanói", tz:"Asia/Ho_Chi_Minh", pop:"98M",
          shapes:[[[102,22],[106,22],[108,18],[108,14],[106,10],[104,10],[102,14],[102,22]]],
          color:'#e63946'},
        { name:"Tailandia", flag:"🇹🇭", capital:"Bangkok", tz:"Asia/Bangkok", pop:"70M",
          shapes:[[[98,20],[102,22],[102,16],[100,12],[98,8],[96,6],[98,8],[100,10],[100,14],[98,18],[98,20]]],
          color:'#2a9d8f'},
        { name:"Myanmar", flag:"🇲🇲", capital:"Naipidó", tz:"Asia/Rangoon", pop:"55M",
          shapes:[[[92,28],[96,28],[100,22],[98,20],[96,16],[98,14],[96,14],[94,20],[92,24],[92,28]]],
          color:'#e9c46a'},
        { name:"Indonesia", flag:"🇮🇩", capital:"Yakarta", tz:"Asia/Jakarta", pop:"275M",
          shapes:[[[96,4],[100,6],[104,2],[106,0],[106,-6],[100,-8],[96,-6],[96,0],[96,4]],
                  [[106,-6],[112,-6],[116,-8],[120,-8],[122,-8],[124,-6],[120,-4],[112,-4],[108,-4],[106,-6]],
                  [[124,-8],[130,-4],[136,-4],[140,-6],[136,-8],[130,-8],[124,-8]]],
          color:'#f4a261'},
        { name:"Filipinas", flag:"🇵🇭", capital:"Manila", tz:"Asia/Manila", pop:"115M",
          shapes:[[[118,16],[122,18],[126,14],[124,10],[122,8],[120,8],[118,10],[118,16]]],
          color:'#e63946'},
        { name:"Malasia", flag:"🇲🇾", capital:"Kuala Lumpur", tz:"Asia/Kuala_Lumpur", pop:"33M",
          shapes:[[[100,6],[104,6],[104,4],[102,2],[100,4],[100,6]],
                  [[110,6],[116,6],[118,6],[116,4],[110,4],[110,6]]],
          color:'#2d6a4f'},
        { name:"Israel", flag:"🇮🇱", capital:"Jerusalén", tz:"Asia/Jerusalem", pop:"9.3M",
          shapes:[[[34,32],[36,32],[36,30],[34,30],[34,32]]],
          color:'#264653'},
        { name:"Siria", flag:"🇸🇾", capital:"Damasco", tz:"Asia/Damascus", pop:"20M",
          shapes:[[[36,36],[42,36],[46,34],[44,32],[38,32],[36,34],[36,36]]],
          color:'#2a9d8f'},
        { name:"Jordania", flag:"🇯🇴", capital:"Amán", tz:"Asia/Amman", pop:"10.3M",
          shapes:[[[36,32],[38,32],[38,30],[36,30],[34,32],[36,32]]],
          color:'#e76f51'},
        { name:"Yemen", flag:"🇾🇪", capital:"Saná", tz:"Asia/Aden", pop:"33M",
          shapes:[[[44,18],[52,20],[56,18],[54,14],[46,14],[44,16],[44,18]]],
          color:'#52b788'},
        { name:"EAU", flag:"🇦🇪", capital:"Abu Dabi", tz:"Asia/Dubai", pop:"9.9M",
          shapes:[[[54,24],[58,24],[58,22],[56,24],[54,22],[54,24]]],
          color:'#2d6a4f'},
        { name:"Bangladesh", flag:"🇧🇩", capital:"Daca", tz:"Asia/Dhaka", pop:"170M",
          shapes:[[[88,24],[92,24],[92,22],[90,22],[88,22],[88,24]]],
          color:'#2a9d8f'},
        { name:"Uzbekistán", flag:"🇺🇿", capital:"Taskent", tz:"Asia/Tashkent", pop:"35M",
          shapes:[[[56,38],[62,42],[66,42],[68,40],[64,36],[60,36],[56,38]]],
          color:'#e9c46a'},

        // ===== OCEANIA =====
        { name:"Australia", flag:"🇦🇺", capital:"Canberra", tz:"Australia/Sydney", pop:"26M",
          shapes:[[[114,-22],[118,-18],[122,-14],[126,-14],[130,-12],[136,-12],[140,-16],[144,-18],[148,-20],[152,-24],[152,-28],[148,-30],[144,-32],[138,-36],[130,-34],[122,-30],[116,-26],[114,-22]]],
          color:'#f4a261'},
        { name:"Nueva Zelanda", flag:"🇳🇿", capital:"Wellington", tz:"Pacific/Auckland", pop:"5.1M",
          shapes:[[[168,-46],[170,-44],[172,-42],[174,-40],[172,-38],[170,-40],[168,-42],[168,-46]],
                  [[172,-36],[176,-36],[176,-38],[174,-40],[172,-38],[172,-36]]],
          color:'#2d6a4f'},
        { name:"Papúa N. Guinea", flag:"🇵🇬", capital:"Port Moresby", tz:"Pacific/Port_Moresby", pop:"9.5M",
          shapes:[[[140,-8],[144,-6],[148,-6],[150,-8],[148,-8],[144,-8],[140,-8]]],
          color:'#52b788'},
    ];

    // All country centers for labels and search
    const COUNTRY_CENTERS = WORLD.map(c => {
        // Compute centroid from first shape
        const pts = c.shapes[0];
        const lon = pts.reduce((s,p)=>s+p[0],0)/pts.length;
        const lat = pts.reduce((s,p)=>s+p[1],0)/pts.length;
        return {...c, lon, lat};
    });

    let hoveredCountry = null;
    let selectedCountry = null;

    // ===== SEARCH =====
    const searchInput = document.getElementById('globeSearchInput');
    const searchDropdown = document.getElementById('globeSearchResults');
    const searchBtn = document.getElementById('globeSearchBtn');

    function normStr(s){ return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""); }

    function doSearch(q){
        if(!q||q.length<1){ searchDropdown.classList.remove('open'); return; }
        const nq=normStr(q);
        const res=COUNTRY_CENTERS.filter(c=>normStr(c.name).includes(nq)||normStr(c.capital).includes(nq)).slice(0,7);
        if(!res.length){ searchDropdown.classList.remove('open'); return; }
        searchDropdown.innerHTML=res.map(c=>`<div class="globe-dropdown-item" onclick="globeGoTo('${c.name}')"><span style="font-size:20px">${c.flag}</span><div><div style="font-weight:600">${c.name}</div><div style="font-size:11px;color:var(--text-secondary)">🏛️ ${c.capital}</div></div></div>`).join('');
        searchDropdown.classList.add('open');
    }

    window.globeGoTo = function(name){
        const c = COUNTRY_CENTERS.find(x=>x.name===name);
        if(!c) return;
        searchInput.value = c.name;
        searchDropdown.classList.remove('open');
        lon0 = -c.lon * Math.PI/180;
        lat0 = Math.max(-1, Math.min(1, c.lat * Math.PI/180 * 0.7));
        autoRotate = false;
        selectedCountry = c;
        showPanel(c);
    };

    if(searchInput){
        searchInput.addEventListener('input',()=>doSearch(searchInput.value));
        searchInput.addEventListener('keydown',e=>{ if(e.key==='Enter'){ const f=searchDropdown.querySelector('.globe-dropdown-item'); if(f)f.click(); }});
        document.addEventListener('click',e=>{ if(!e.target.closest('.globe-search-bar')) searchDropdown.classList.remove('open'); });
    }
    if(searchBtn) searchBtn.addEventListener('click',()=>doSearch(searchInput.value));

    // ===== INFO PANEL =====
    function showPanel(c){
        const panel=document.getElementById('countryInfoPanel');
        const content=document.getElementById('countryInfoContent');
        if(!panel||!content) return;
        let t='—',d='—';
        try{ t=new Date().toLocaleTimeString('es-ES',{timeZone:c.tz,hour:'2-digit',minute:'2-digit',second:'2-digit'});
             d=new Date().toLocaleDateString('es-ES',{timeZone:c.tz,weekday:'long',day:'numeric',month:'long'}); }catch(e){}
        const tid='lt_'+c.name.replace(/\W/g,'');
        content.innerHTML=`
          <div class="country-flag-header">
            <span class="country-flag-emoji">${c.flag}</span>
            <div class="country-name-big">${c.name}</div>
          </div>
          <div class="country-local-time">
            <div class="time-label">⏰ Hora Local</div>
            <div class="time-value" id="${tid}">${t}</div>
            <div class="date-value">${d}</div>
          </div>
          <div class="country-info-section">
            <div class="country-info-row"><span class="country-info-label">🏛️ Capital</span><span class="country-info-value">${c.capital}</span></div>
            <div class="country-info-row"><span class="country-info-label">👥 Población</span><span class="country-info-value">${c.pop}</span></div>
            <div class="country-info-row"><span class="country-info-label">📍 Coordenadas</span><span class="country-info-value">${c.lat.toFixed(1)}°, ${c.lon.toFixed(1)}°</span></div>
            <div class="country-info-row"><span class="country-info-label">🕐 Zona horaria</span><span class="country-info-value" style="font-size:10px">${c.tz}</span></div>
          </div>`;
        panel.style.display='block';
        // Live clock
        const el=document.getElementById(tid);
        if(el){ const intv=setInterval(()=>{ const e2=document.getElementById(tid); if(!e2){clearInterval(intv);return;} try{e2.textContent=new Date().toLocaleTimeString('es-ES',{timeZone:c.tz,hour:'2-digit',minute:'2-digit',second:'2-digit'});}catch(e){} },1000); }
    }

    // ===== PROJECTION =====
    function project(lon,lat){
        const cx=canvas.width/2, cy=canvas.height/2;
        const R=Math.min(canvas.width,canvas.height)*0.42*zoom;
        const lam=lon*Math.PI/180+lon0;
        const phi=lat*Math.PI/180;
        const x=cx+R*Math.cos(phi)*Math.sin(lam);
        const y=cy-R*(Math.sin(phi)*Math.cos(lat0)-Math.cos(phi)*Math.cos(lam)*Math.sin(lat0));
        const z=Math.cos(phi)*Math.cos(lam)*Math.cos(lat0)+Math.sin(phi)*Math.sin(lat0);
        return {x,y,z,R,visible:z>0};
    }

    // ===== CONTROLS =====
    canvas.addEventListener('mousedown',e=>{isDragging=true;lastX=e.clientX;lastY=e.clientY;autoRotate=false;});
    canvas.addEventListener('mousemove',e=>{
        if(isDragging){
            const R=Math.min(canvas.width,canvas.height)*0.42*zoom;
            lon0+=(e.clientX-lastX)/R;
            lat0=Math.max(-Math.PI/2.2,Math.min(Math.PI/2.2,lat0-(e.clientY-lastY)/R));
            lastX=e.clientX; lastY=e.clientY;
        } else { checkHover(e); }
    });
    canvas.addEventListener('mouseup',()=>isDragging=false);
    canvas.addEventListener('mouseleave',()=>{isDragging=false;hoveredCountry=null;});
    canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(0.7,Math.min(4,zoom+e.deltaY*-0.001));},{passive:false});
    canvas.addEventListener('click',e=>{ if(hoveredCountry){selectedCountry=hoveredCountry;showPanel(hoveredCountry);} });
    let tx=0,ty=0;
    canvas.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;autoRotate=false;});
    canvas.addEventListener('touchmove',e=>{
        e.preventDefault();
        const R=Math.min(canvas.width,canvas.height)*0.42*zoom;
        lon0+=(e.touches[0].clientX-tx)/R;
        lat0=Math.max(-Math.PI/2.2,Math.min(Math.PI/2.2,lat0-(e.touches[0].clientY-ty)/R));
        tx=e.touches[0].clientX;ty=e.touches[0].clientY;
    },{passive:false});
    window.addEventListener('resize',()=>{canvas.width=container.clientWidth;canvas.height=container.clientHeight;});

    function checkHover(e){
        const rect=canvas.getBoundingClientRect();
        const mx=e.clientX-rect.left, my=e.clientY-rect.top;
        hoveredCountry=null;
        for(const c of COUNTRY_CENTERS){
            const p=project(c.lon,c.lat);
            if(p.visible&&Math.hypot(mx-p.x,my-p.y)<Math.max(5,8*zoom)){
                hoveredCountry=c; canvas.style.cursor='pointer'; return;
            }
        }
        canvas.style.cursor=isDragging?'grabbing':'grab';
    }

    // ===== FIXED STARS =====
    const STARS=Array.from({length:200},(_,i)=>({
        x:((i*2381)%1000)/10, y:((i*1447)%1000)/10,
        r:((i*337)%10)/10*1.5+0.3, a:((i*197)%10)/10*0.5+0.2
    }));

    // ===== DRAW =====
    function draw(){
        const W=canvas.width, H=canvas.height;
        const cx=W/2, cy=H/2;
        const R=Math.min(W,H)*0.42*zoom;

        // Space bg
        const bg=ctx.createRadialGradient(cx,cy*0.6,0,cx,cy,Math.max(W,H)*0.8);
        bg.addColorStop(0,'#001030');bg.addColorStop(1,'#000005');
        ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);

        // Stars
        STARS.forEach(s=>{ ctx.fillStyle=`rgba(255,255,255,${s.a})`; ctx.beginPath(); ctx.arc(s.x*W/100,s.y*H/100,s.r,0,Math.PI*2); ctx.fill(); });

        // Atmosphere glow
        const glow=ctx.createRadialGradient(cx,cy,R*0.96,cx,cy,R*1.16);
        glow.addColorStop(0,'rgba(80,160,255,0)');
        glow.addColorStop(0.7,'rgba(60,140,255,0.35)');
        glow.addColorStop(1,'rgba(30,100,220,0)');
        ctx.fillStyle=glow; ctx.beginPath(); ctx.arc(cx,cy,R*1.16,0,Math.PI*2); ctx.fill();

        // Clip to sphere
        ctx.save();
        ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.clip();

        // Ocean gradient
        const ocean=ctx.createRadialGradient(cx-R*0.25,cy-R*0.25,0,cx,cy,R);
        ocean.addColorStop(0,'#7ec8e3');
        ocean.addColorStop(0.35,'#1a9dc8');
        ocean.addColorStop(0.7,'#0c6a9a');
        ocean.addColorStop(1,'#083a56');
        ctx.fillStyle=ocean; ctx.fillRect(cx-R-2,cy-R-2,R*2+4,R*2+4);

        // ---- DRAW COUNTRY POLYGONS ----
        for(const country of WORLD){
            for(const shape of country.shapes){
                if(shape.length<3) continue;

                // Check if any point is visible
                let anyVisible=false;
                for(const [lon,lat] of shape){
                    if(project(lon,lat).z>0){ anyVisible=true; break; }
                }
                if(!anyVisible) continue;

                ctx.beginPath();
                let first=true;
                let prevVisible=false;
                for(let i=0;i<=shape.length;i++){
                    const [lon,lat]=shape[i%shape.length];
                    const p=project(lon,lat);
                    if(p.z>-0.1){
                        if(first||!prevVisible){ ctx.moveTo(p.x,p.y); first=false; }
                        else { ctx.lineTo(p.x,p.y); }
                        prevVisible=true;
                    } else { prevVisible=false; }
                }
                ctx.closePath();

                const isHov=hoveredCountry&&hoveredCountry.name===country.name;
                const isSel=selectedCountry&&selectedCountry.name===country.name;

                ctx.fillStyle=isHov||isSel ? '#5ec57a' : country.color;
                ctx.globalAlpha=0.88;
                ctx.fill();
                ctx.globalAlpha=1;

                // Country border
                ctx.strokeStyle=isHov||isSel ? '#ffffff' : 'rgba(255,255,255,0.55)';
                ctx.lineWidth=isHov||isSel ? 1.5 : 0.8;
                ctx.stroke();
            }
        }

        ctx.restore(); // end clip

        // Sphere edge
        ctx.strokeStyle='rgba(200,230,255,0.3)';
        ctx.lineWidth=2;
        ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.stroke();

        // Grid
        ctx.strokeStyle='rgba(255,255,255,0.08)';
        ctx.lineWidth=0.5;
        for(let lat=-75;lat<=75;lat+=15){
            ctx.beginPath(); let f=true;
            for(let lon=-180;lon<=180;lon+=3){
                const p=project(lon,lat);
                if(p.z>0){ if(f){ctx.moveTo(p.x,p.y);f=false;}else{ctx.lineTo(p.x,p.y);} }
            }
            ctx.stroke();
        }
        for(let lon=-180;lon<180;lon+=30){
            ctx.beginPath(); let f=true;
            for(let lat=-88;lat<=88;lat+=2){
                const p=project(lon,lat);
                if(p.z>0){ if(f){ctx.moveTo(p.x,p.y);f=false;}else{ctx.lineTo(p.x,p.y);} }
            }
            ctx.stroke();
        }

        // Country dots & labels
        for(const c of COUNTRY_CENTERS){
            const p=project(c.lon,c.lat);
            if(!p.visible) continue;
            const isH=hoveredCountry&&hoveredCountry.name===c.name;
            const isS=selectedCountry&&selectedCountry.name===c.name;
            const sz=isH||isS ? 7*Math.min(zoom,2) : 4*Math.min(zoom,2);
            ctx.shadowColor=isH||isS?'#fff':'rgba(0,0,0,0.8)';
            ctx.shadowBlur=isH||isS?12:3;
            ctx.fillStyle=isH||isS?'#FFD700':'rgba(255,60,60,0.9)';
            ctx.beginPath(); ctx.arc(p.x,p.y,sz,0,Math.PI*2); ctx.fill();
            ctx.shadowBlur=0;
            if(isH||isS||zoom>2.5){
                ctx.save();
                ctx.font=`bold ${Math.max(10,10*Math.min(zoom,2))}px Poppins`;
                ctx.textAlign='center';
                ctx.shadowColor='#000'; ctx.shadowBlur=5;
                ctx.fillStyle='#fff';
                ctx.fillText(c.name,p.x,p.y-sz-5);
                ctx.shadowBlur=0; ctx.restore();
            }
        }

        // Info bar
        const infoEl=document.getElementById('locationInfo');
        if(infoEl){
            let txt=`🌍 ${COUNTRY_CENTERS.length} países • Zoom ${Math.round(zoom*100)}% • Hover=ver país • Click=info`;
            if(hoveredCountry) txt=`${hoveredCountry.flag} <b>${hoveredCountry.name}</b> — 🏛️ ${hoveredCountry.capital} | Click para ver info`;
            if(selectedCountry&&!hoveredCountry) txt=`${selectedCountry.flag} <b>${selectedCountry.name}</b> seleccionado`;
            infoEl.innerHTML=`<span style="font-size:12px">${txt}</span>`;
        }

        if(autoRotate) lon0+=0.002;
    }

    function animate(){ globeAnimationId=requestAnimationFrame(animate); draw(); }
    animate();
    console.log(`✅ Globo con fronteras reales: ${WORLD.length} países`);
}
function stopGlobeAnimation() {
    if (globeAnimationId) { cancelAnimationFrame(globeAnimationId); globeAnimationId = null; }
}

function resetGlobeView() {
    autoRotate = false;
    const btn = document.getElementById('rotateText');
    if (btn) btn.textContent = 'Auto-rotar';
}

function toggleGlobeRotation() {
    autoRotate = !autoRotate;
    const btn = document.getElementById('rotateText');
    if (btn) btn.textContent = autoRotate ? 'Detener' : 'Auto-rotar';
}