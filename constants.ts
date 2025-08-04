
import { Module } from './types';

export const MODULES: Module[] = [
    {
        id: "m1",
        title: "MÓDULO 1: COMUNICACIÓN",
        description: "Fundamentos del proceso comunicativo, argumentación y el uso correcto del lenguaje.",
        units: [
            { id: "u1_1", title: "La Comunicación", description: "Conceptos, elementos y funciones del lenguaje.", theory: "Explora los conceptos fundamentales del proceso comunicativo, sus elementos (emisor, receptor, mensaje, código, canal, contexto, ruido) y las funciones del lenguaje (informativa, emotiva, apelativa, poética, fática, metalingüística)." },
            { id: "u1_2", title: "Juicio, Razonamiento y Argumentación", description: "Estructura y características de los procesos del pensamiento.", theory: "Define y distingue la estructura y características de estos procesos clave del pensamiento lógico." },
            { id: "u1_3", title: "La Argumentación", description: "Elementos, tipos, silogismos y falacias.", theory: "Analiza los elementos clave (apertura, desarrollo, cierre), tipos de argumentación, silogismos y las falacias más comunes." },
            { id: "u1_4", title: "Vicios de Dicción", description: "Reconocimiento y corrección de errores comunes.", theory: "Aprende a identificar, definir y corregir los vicios de dicción, sustituyéndolos por las formas correctas." },
            { id: "u1_5", title: "El Discurso", description: "Fases y clases del discurso.", theory: "Estudia las fases del discurso (introducción, desarrollo, conclusión) y sus distintas clasificaciones según estructura y enfoque." },
        ]
    },
    {
        id: "m2",
        title: "MÓDULO 2: LENGUAJE",
        description: "Diferencias entre lenguaje, lengua y habla, el signo lingüístico y los niveles de la lengua.",
        units: [
            { id: "u2_1", title: "Lenguaje, Lengua, Dialecto y Habla", description: "Definición y diferenciación.", theory: "Establece las diferencias fundamentales entre estos cuatro conceptos clave de la lingüística." },
            { id: "u2_2", title: "El Signo Lingüístico", description: "Definición y características.", theory: "Analiza el signo lingüístico, sus componentes y sus características: arbitrariedad, linealidad, doble articulación, e inmutabilidad vs. mutabilidad." },
            { id: "u2_3", title: "Tipos de Lenguaje", description: "Verbal y no verbal.", theory: "Diferencia entre el lenguaje verbal y las diversas formas del lenguaje no verbal (auditivo, visual, gestual)." },
            { id: "u2_4", title: "Códigos Gestuales e Iconográficos", description: "Signo, señal y símbolo.", theory: "Interpreta y diferencia entre signo, señal y símbolo en la comunicación." },
            { id: "u2_5", "title": "Denotación y Connotación", description: "Significados literales y figurados.", theory: "Identifica y diferencia el significado literal (denotación) del significado figurado o subjetivo (connotación)." },
            { id: "u2_6", title: "Niveles de la Lengua", description: "Estándar, coloquial, culto, etc.", theory: "Diferencia las características de los distintos niveles de la lengua: estándar, coloquial, vulgar, culta, profesional, etc." },
            { id: "u2_7", title: "Disciplinas que Estudian la Lengua", description: "Gramática, morfología, semántica, etc.", theory: "Define y caracteriza las principales disciplinas que estudian la lengua, como la gramática, morfología, semántica, y sintaxis." },
        ]
    },
    {
        id: "m3",
        title: "MÓDULO 3: ORTOGRAFÍA",
        description: "Normas de escritura, puntuación, acentuación y uso de mayúsculas y minúsculas.",
        units: [
            { id: "u3_1", title: "Ortografía Literal", description: "Uso de B, V, G, J, H, C, Z, S, etc.", theory: "Estudia las normas de uso de letras que presentan dificultades ortográficas comunes." },
            { id: "u3_2", title: "Signos Utilizados en la Escritura", description: "Puntuación, entonación y auxiliares.", theory: "Aprende el uso correcto de los signos de puntuación, entonación (interrogación, admiración) y auxiliares (comillas, paréntesis)." },
            { id: "u3_3", title: "Acentuación", description: "Reglas generales y especiales de la tilde.", theory: "Define el acento, las reglas generales de acentuación (agudas, graves, esdrújulas) y los casos especiales como la tilde diacrítica." },
            { id: "u3_4", title: "Escritura de Mayúsculas y Minúsculas", description: "Normas de uso.", theory: "Repasa las reglas para el uso correcto de las mayúsculas y minúsculas en diferentes contextos." },
            { id: "u3_5", title: "Abreviaturas, Siglas y Acrónimos", description: "Escritura y uso correcto.", theory: "Diferencia y aprende a escribir correctamente abreviaturas, siglas y acrónimos." },
            { id: "u3_6", title: "Los Números", description: "Cardinales, ordinales, romanos y mayas.", theory: "Estudia la escritura correcta de los diferentes tipos de números." },
        ]
    },
    {
        id: "m4",
        title: "MÓDULO 4: GRAMÁTICA Y VOCABULARIO",
        description: "Estructura de la oración, categorías gramaticales y enriquecimiento del vocabulario.",
        units: [
            { id: "u4_1", title: "La Oración", description: "Sujeto, predicado y sintagmas.", theory: "Reconoce los elementos de la oración simple y compuesta, identificando sujeto, predicado y los diferentes tipos de sintagmas." },
            { id: "u4_2", title: "Categorías Gramaticales", description: "Sustantivo, adjetivo, verbo, etc.", theory: "Define y clasifica todas las categorías gramaticales, identificando sus funciones y cambios morfológicos." },
            { id: "u4_11", title: "Formación de Palabras", description: "Derivación, composición y parasíntesis.", theory: "Analiza cómo se forman nuevas palabras a través de la derivación, composición y parasíntesis, identificando prefijos, sufijos y raíces." },
            { id: "u4_12", title: "Vocabulario", description: "Sinónimos, antónimos, parónimos, homónimos.", theory: "Explora estrategias para ampliar el vocabulario y diferencia entre sinónimos, antónimos, parónimos y homónimos." },
        ]
    },
    {
        id: "m5",
        title: "MÓDULO 5: EXPOSICIÓN ORAL Y ESCRITA",
        description: "Técnicas de redacción, tipos de textos y organización de la información.",
        units: [
            { id: "u5_1", title: "Redacción de Textos", description: "Adecuación, cohesión y coherencia.", theory: "Aprende los principios de una buena redacción: adecuación, coherencia, cohesión, claridad y precisión." },
            { id: "u5_2", title: "El Párrafo", description: "Estructura, tipos y características.", theory: "Estudia la definición, características y estructura del párrafo como unidad fundamental del texto." },
            { id: "u5_4", title: "Textos Narrativos", description: "Elementos y tipos.", theory: "Analiza las características, estructura y elementos de los textos narrativos como el cuento, la novela y la fábula." },
            { id: "u5_12", title: "Organizadores Gráficos", description: "Mapas mentales, esquemas, etc.", theory: "Utiliza diferentes organizadores gráficos (mapas conceptuales, cuadros sinópticos) para estructurar y presentar información." },
        ]
    },
    {
        id: "m6",
        title: "MÓDULO 6: COMPRENSIÓN LECTORA",
        description: "Estrategias para entender, interpretar y analizar textos de manera efectiva.",
        units: [
            { id: "u6_1", title: "Detalles Importantes", description: "Identificación de datos clave.", theory: "Practica la identificación de detalles cruciales en un texto: personajes, eventos, fechas y lugares." },
            { id: "u6_2", title: "Idea Principal e Ideas Secundarias", description: "Diferenciación e identificación.", theory: "Aprende a diferenciar la idea principal de las secundarias para captar la esencia de un texto." },
            { id: "u6_4", title: "El Contexto", description: "Uso de claves de contexto.", theory: "Utiliza el contexto para interpretar el significado de palabras o frases desconocidas." },
            { id: "u6_9", title: "Estrategias de Comprensión Lectora", description: "Análisis, inferencia y conclusiones.", theory: "Aplica diversas estrategias como la correlación con conocimientos previos, el análisis de la estructura del texto y la realización de inferencias." },
            { id: "u6_10", title: "Figuras Literarias", description: "Metáfora, símil, hipérbole, etc.", theory: "Identifica y analiza el uso de las principales figuras literarias para enriquecer la interpretación de textos." },
        ]
    }
];
