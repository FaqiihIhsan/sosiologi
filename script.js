const startScreen = document.getElementById("start-screen");
const quizContent = document.getElementById("quiz-content");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const exitBtn = document.getElementById("exit-btn");

const nameInput = document.getElementById("student-name");
const classInput = document.getElementById("student-class");

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const scoreBox = document.getElementById("score-box");
const finalScore = document.getElementById("final-score");

let currentQuestion = 0;
let score = 0;

const questions = [
    {
        question: "Konflik sosial dapat diartikan sebagai …",
        options: [
            "A. Kerja sama antara individu dan kelompok",
            "B. Proses sosial yang menimbulkan keharmonisan",
            "C. Pertentangan atau perbedaan kepentingan antara individu atau kelompok",
            "D. Interaksi sosial yang selalu berdampak positif"
        ],
        answer: 2
    },
    {
        question: "Menurut Karl Marx, konflik dalam masyarakat terjadi karena adanya …",
        options: [
            "A. Perbedaan budaya antarindividu",
            "B. Dua kelas sosial dengan kepentingan yang saling bertentangan",
            "C. Kurangnya solidaritas sosial",
            "D. Perbedaan pendapat dalam kelompok kecil"
        ],
        answer: 1
    },
    {
        question: "Salah satu faktor penyebab terjadinya konflik menurut Soerjono Soekanto adalah perbedaan antarindividu. Perbedaan tersebut dapat berupa …",
        options: [
            "A. Kesamaan tujuan dan kepentingan",
            "B. Perbedaan karakter, kebiasaan, dan cara pandang",
            "C. Persamaan latar belakang sosial",
            "D. Kesamaan nilai dan norma"
        ],
        answer: 1
    },
    {
        question: "Contoh konflik yang terjadi karena perbedaan kepentingan ditunjukkan oleh peristiwa …",
        options: [
            "A. Amir dan Luki berasal dari suku berbeda",
            "B. Risa dan Rina memiliki kebiasaan berbeda",
            "C. Rai dan Raka yang berebut penggunaan motor pada waktu yang sama",
            "D. Masyarakat yang menjalankan protokol kesehatan saat pandemi"
        ],
        answer: 2
    },
    {
        question: "Menurut Lewis A. Coser, konflik yang muncul akibat rasa kekecewaan individu atau kelompok terhadap suatu sistem sosial dan memiliki tujuan yang jelas disebut konflik ….",
        options: [
            "A. Konflik Nonrealistis",
            "B. Konflik Destruktif",
            "C. Konflik Realistis",
            "D. Konflik Laten"
        ],
        answer: 2
    },
    {
        question: "Konflik yang bersifat tersembunyi, tidak tampak di permukaan, namun sebenarnya terus berlangsung menurut Novi Susan disebut konflik …",
        options: [
            "A. Pra konflik",
            "B. Konflik permukaan (emerging)",
            "C. Konflik terbuka (manifest)",
            "D. Konflik tertutup (laten)"
        ],
        answer: 3
    },
    {
        question: "Salah satu dampak positif terjadinya konflik dalam masyarakat adalah …",
        options: [
            "A. Menimbulkan gangguan psikologis dan trauma", 
            "B. Terjadinya kerusakan fisik dan materi",
            "C. Bertambahnya solidaritas dalam kelompok (in-group)",
            "D. Munculnya kebencian dan sikap temperamental"
        ],
        answer: 2
    },
    {
        question: "Berikut yang termasuk dampak negatif dari terjadinya konflik sosial adalah …",
        options: [
            "A. Konflik memunculkan akomodasi",
            "B. Konflik menciptakan keseimbangan dalam masyarakat",
            "C. Konflik memperjelas persoalan yang belum jelas",
            "D. Terjadinya kerenggangan hubungan antarindividu maupun kelompok"
        ],
        answer: 3
    },
    {
        question: "Tokoh sosiologi yang berpendapat bahwa konflik sosial terjadi karena pertentangan kelas antara pemilik modal dan kelas buruh adalah …",
        options: [
            "A. Lewis A. Coser",
            "B. Ralf Dahrendorf",
            "C. Karl Marx",
            "D. Max Weber"
        ],
        answer: 2
    },
    {
        question: "Teori konflik yang memandang konflik sebagai sesuatu yang dapat mempererat hubungan sosial jika dikelola dengan baik dikemukakan oleh …",
        options: [
            "A. Karl Marx",
            "B. Ralf Dahrendorf",
            "C. Emile Durkheim",
            "D. Lewis A. Coser"
        ],
        answer: 3
    }
];

// TOMBOL MULAI
startBtn.addEventListener("click", () => {
    const studentName = nameInput.value.trim();
    const studentClass = classInput.value.trim();

    if (studentName === "" || studentClass === "") {
        alert("Nama dan kelas harus diisi!");
        return;
    }

    startScreen.style.display = "none";
    quizContent.style.display = "block";

    currentQuestion = 0;
    score = 0;
    scoreBox.textContent = "Skor: 0";

    showQuestion();
});

function showQuestion() {

    // animasi keluar
    quizContent.classList.add("fade-out");

    setTimeout(() => {
        answersEl.innerHTML = "";
        questionEl.textContent = questions[currentQuestion].question;

        questions[currentQuestion].options.forEach((option, index) => {
            const btn = document.createElement("button");
            btn.textContent = option;
            btn.className = "answer-btn";
            btn.onclick = () => checkAnswer(index);
            answersEl.appendChild(btn);
        });

        // animasi masuk
        quizContent.classList.remove("fade-out");
        quizContent.classList.add("fade-in");

    }, 300);
}


function checkAnswer(selectedIndex) {
    const buttons = document.querySelectorAll(".answer-btn");
    const correctIndex = questions[currentQuestion].answer;

    // kunci semua tombol
    buttons.forEach(btn => btn.disabled = true);

    if (selectedIndex === correctIndex) {
        buttons[selectedIndex].classList.add("correct");
        score++;
    } else {
        buttons[selectedIndex].classList.add("wrong");
        buttons[correctIndex].classList.add("correct");
    }

    scoreBox.textContent = "Skor: " + score;

    // delay 1 detik sebelum lanjut
    setTimeout(() => {
        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 1000);
}

function showResult() {
    questionEl.textContent = "🎉 Quiz Selesai!";
    
    answersEl.innerHTML = `
        <p>Skor akhir kamu: <strong>${score} / ${questions.length}</strong></p>
        
        <button class="result-btn" onclick="restartQuiz()">🔁 Main Lagi</button>
        <button class="result-btn exit" onclick="exitQuiz()">❌ Keluar</button>
    `;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    scoreBox.textContent = "Skor: 0";
    showQuestion();
}

function exitQuiz() {
    currentQuestion = 0;
    score = 0;
    scoreBox.textContent = "Skor: 0";
    answersEl.innerHTML = "";
    questionEl.textContent = "Tekan tombol Mulai";
    startBtn.style.display = "block";
}

exitBtn.onclick = () => {
    // reset data
    currentQuestion = 0;
    score = 0;

    // reset skor
    scoreBox.textContent = "Skor: 0";

    // TAMPILKAN FORM NAMA & KELAS
    startScreen.style.display = "flex";

    // SEMBUNYIKAN QUIZ & RESULT
    quizContent.style.display = "none";
    resultScreen.classList.add("hidden");

    // reset teks
    questionEl.textContent = "Tekan tombol Mulai";

    // kosongkan input
    nameInput.value = "";
    classInput.value = "";
};

