
// Preguntas educativas sobre Google Cloud Platform

const questions = [
    {
        question: "¿Qué es Google Cloud Platform?",
        options: [
            "Un sistema operativo",
            "Una plataforma de servicios de computación en la nube",
            "Un lenguaje de programación",
            "Un navegador web"
        ],
        correct: 1,
        explanation: "Google Cloud Platform ofrece servicios de procesamiento, almacenamiento, bases de datos, inteligencia artificial y otras soluciones en la nube."
    },
    {
        question: "¿Qué servicio permite crear máquinas virtuales en Google Cloud?",
        options: [
            "Cloud Storage",
            "BigQuery",
            "Compute Engine",
            "Cloud SQL"
        ],
        correct: 2,
        explanation: "Compute Engine permite crear y administrar máquinas virtuales con diferentes configuraciones de procesamiento, memoria y almacenamiento."
    },
    {
        question: "¿Cuál es la función principal de Cloud Storage?",
        options: [
            "Almacenar archivos y objetos en la nube",
            "Crear máquinas virtuales",
            "Diseñar páginas web",
            "Administrar contenedores"
        ],
        correct: 0,
        explanation: "Cloud Storage permite almacenar objetos como imágenes, videos, documentos y copias de seguridad."
    },
    {
        question: "¿Qué servicio se utiliza para administrar bases de datos relacionales?",
        options: [
            "Cloud Run",
            "Compute Engine",
            "Cloud Storage",
            "Cloud SQL"
        ],
        correct: 3,
        explanation: "Cloud SQL es un servicio administrado compatible con MySQL, PostgreSQL y SQL Server."
    },
    {
        question: "¿Para qué se utiliza principalmente BigQuery?",
        options: [
            "Editar imágenes",
            "Analizar grandes volúmenes de datos",
            "Enviar correos electrónicos",
            "Crear sistemas operativos"
        ],
        correct: 1,
        explanation: "BigQuery permite almacenar y analizar grandes volúmenes de información mediante consultas SQL."
    },
    {
        question: "¿Qué beneficio permite aumentar o disminuir los recursos según la demanda?",
        options: [
            "Escalabilidad",
            "Compresión",
            "Fragmentación",
            "Virtualización local"
        ],
        correct: 0,
        explanation: "La escalabilidad permite adaptar los recursos tecnológicos a las necesidades de una aplicación u organización."
    },
    {
        question: "¿Qué servicio permite desplegar aplicaciones en contenedores sin administrar directamente servidores?",
        options: [
            "Cloud SQL",
            "BigQuery",
            "Cloud Run",
            "Cloud Storage"
        ],
        correct: 2,
        explanation: "Cloud Run es una plataforma administrada que permite ejecutar aplicaciones en contenedores y escalar según la demanda."
    },
    {
        question: "¿Qué significa GKE?",
        options: [
            "Google Kernel Extension",
            "Global Knowledge Environment",
            "Google Key Encryption",
            "Google Kubernetes Engine"
        ],
        correct: 3,
        explanation: "Google Kubernetes Engine facilita el despliegue, la administración y el escalamiento de aplicaciones mediante Kubernetes."
    },
    {
        question: "¿Cuál es una ventaja del modelo de pago por consumo?",
        options: [
            "Permite pagar según los recursos utilizados",
            "Todos los servicios son gratuitos",
            "Elimina cualquier riesgo de seguridad",
            "Obliga a comprar servidores físicos"
        ],
        correct: 0,
        explanation: "El pago por consumo ayuda a optimizar los costos al relacionar el gasto con los recursos utilizados."
    },
    {
        question: "¿Qué significa PaaS en computación en la nube?",
        options: [
            "Programación como sistema",
            "Procesamiento como software",
            "Plataforma como servicio",
            "Protección como almacenamiento"
        ],
        correct: 2,
        explanation: "PaaS significa Platform as a Service y proporciona un entorno para desarrollar y desplegar aplicaciones sin administrar toda la infraestructura subyacente."
    }
];

// Referencias a los elementos del HTML

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");

const questionCounter = document.getElementById("question-counter");
const scoreElement = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");

// Variables del cuestionario

let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let answered = false;

// Eventos de los botones

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

// Iniciar o reiniciar el cuestionario

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    answered = false;

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
}

// Mostrar la pregunta actual

function showQuestion() {
    answered = false;

    const current = questions[currentQuestion];

    questionCounter.textContent =
        `Pregunta ${currentQuestion + 1} de ${questions.length}`;

    scoreElement.textContent = `Puntuación: ${score}`;

    updateProgress(
        (currentQuestion / questions.length) * 100
    );

    questionElement.textContent = current.question;

    answersElement.innerHTML = "";

    feedbackElement.className = "feedback hidden";
    feedbackElement.textContent = "";

    nextBtn.disabled = true;

    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "Ver resultados →"
            : "Siguiente pregunta →";

    const letters = ["A", "B", "C", "D"];

    current.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = `${letters[index]}. ${option}`;

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        answersElement.appendChild(button);
    });
}

// Validar la respuesta seleccionada

function selectAnswer(selectedIndex) {
    if (answered) {
        return;
    }

    answered = true;

    const current = questions[currentQuestion];
    const buttons = answersElement.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === current.correct) {
            button.classList.add("correct");
        }

        if (
            index === selectedIndex &&
            selectedIndex !== current.correct
        ) {
            button.classList.add("incorrect");
        }
    });

    if (selectedIndex === current.correct) {
        correctAnswers++;
        score += 10;

        feedbackElement.className = "feedback success";

        feedbackElement.textContent =
            `✓ ¡Respuesta correcta! ${current.explanation}`;

    } else {
        feedbackElement.className = "feedback error";

        feedbackElement.textContent =
            `✗ Respuesta incorrecta. ${current.explanation}`;
    }

    scoreElement.textContent = `Puntuación: ${score}`;

    updateProgress(
        ((currentQuestion + 1) / questions.length) * 100
    );

    nextBtn.disabled = false;
}

// Actualizar la barra de progreso

function updateProgress(value) {
    progressBar.style.width = `${value}%`;

    progressBar.parentElement.setAttribute(
        "aria-valuenow",
        Math.round(value)
    );
}

// Avanzar a la siguiente pregunta

function nextQuestion() {
    if (!answered) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

// Mostrar los resultados finales

function showResults() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    const percentage = Math.round(
        (correctAnswers / questions.length) * 100
    );

    document.getElementById("percentage").textContent =
        `${percentage}%`;

    document.getElementById("correct-count").textContent =
        correctAnswers;

    document.getElementById("incorrect-count").textContent =
        questions.length - correctAnswers;

    document.getElementById("final-score").textContent =
        score;

    const resultTitle = document.getElementById("result-title");
    const resultMessage = document.getElementById("result-message");

    if (percentage === 100) {
        resultTitle.textContent = "¡Experto en Google Cloud!";

        resultMessage.textContent =
            "Excelente trabajo. Has respondido correctamente todas las preguntas.";

    } else if (percentage >= 80) {
        resultTitle.textContent = "¡Excelente desempeño!";

        resultMessage.textContent =
            "Demuestras muy buenos conocimientos sobre Google Cloud Platform.";

    } else if (percentage >= 60) {
        resultTitle.textContent = "¡Buen trabajo!";

        resultMessage.textContent =
            "Tienes una buena base. Continúa aprendiendo para mejorar tus resultados.";

    } else {
        resultTitle.textContent = "¡Sigue aprendiendo!";

        resultMessage.textContent =
            "Visita las secciones educativas de Cloud Explorer y vuelve a intentarlo.";
    }
}
