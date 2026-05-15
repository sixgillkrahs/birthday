/**
 * Quest 1: Quiz / Riddle Game
 */

const QuizQuest = {
    questions: [
        {
            question: "Bạn bè là gì? 🤔",
            answers: ["Kho báu quý giá", "Chỉ là người quen", "Wifi miễn phí", "ATM di động"],
            correct: 0,
            feedback: "Đúng rồi! Bạn bè chính là kho báu quý giá nhất! 💎"
        },
        {
            question: "Món quà sinh nhật tuyệt nhất là gì?",
            answers: ["Tiền mặt 💰", "Tình yêu thương ❤️", "Ngày nghỉ 😴", "Pizza 🍕"],
            correct: 1,
            feedback: "Chính xác! Tình yêu thương là món quà ý nghĩa nhất! 💝"
        },
        {
            question: "Điều gì làm sinh nhật trở nên đặc biệt?",
            answers: ["Bánh kem to", "Quà đắt tiền", "Có người quan tâm", "Được nghỉ học/làm"],
            correct: 2,
            feedback: "Tuyệt vời! Có người quan tâm chính là điều đặc biệt nhất! 🌟"
        },
        {
            question: "Tuổi thơ đẹp nhất khi có gì?",
            answers: ["Nhiều đồ chơi", "Kỷ niệm vui", "Điểm cao", "Tiền tiêu vặt"],
            correct: 1,
            feedback: "Đúng! Kỷ niệm vui là thứ quý giá nhất của tuổi thơ! 🎈"
        },
        {
            question: "Lời chúc sinh nhật hay nhất là?",
            answers: ["Chúc giàu có", "Chúc hạnh phúc & khỏe mạnh", "Chúc ăn nhiều", "Chúc trẻ mãi"],
            correct: 1,
            feedback: "Xuất sắc! Hạnh phúc và sức khỏe là điều quan trọng nhất! ✨"
        }
    ],
    
    currentQuestion: 0,
    correctAnswers: 0,
    selectedQuestions: [],
    isAnswering: false,
    
    init() {
        // Pick 3 random questions
        const shuffled = [...this.questions].sort(() => Math.random() - 0.5);
        this.selectedQuestions = shuffled.slice(0, 3);
        this.currentQuestion = 0;
        this.correctAnswers = 0;
        this.isAnswering = false;
        this.showQuestion();
    },
    
    showQuestion() {
        const q = this.selectedQuestions[this.currentQuestion];
        document.getElementById('q-counter').textContent = `Câu ${this.currentQuestion + 1}/3`;
        document.getElementById('question-text').textContent = q.question;
        document.getElementById('quiz-feedback').textContent = '';
        document.getElementById('quiz-feedback').className = 'quiz-feedback';
        
        const grid = document.getElementById('answers-grid');
        grid.innerHTML = '';
        
        q.answers.forEach((answer, index) => {
            const btn = document.createElement('button');
            btn.className = 'answer-btn';
            btn.textContent = answer;
            btn.addEventListener('click', () => this.selectAnswer(index, btn));
            grid.appendChild(btn);
        });
        
        this.isAnswering = false;
    },
    
    selectAnswer(index, btn) {
        if (this.isAnswering) return;
        this.isAnswering = true;
        
        const q = this.selectedQuestions[this.currentQuestion];
        const allBtns = document.querySelectorAll('.answer-btn');
        const feedback = document.getElementById('quiz-feedback');
        
        if (index === q.correct) {
            btn.classList.add('correct');
            feedback.textContent = q.feedback;
            feedback.className = 'quiz-feedback correct';
            this.correctAnswers++;
        } else {
            btn.classList.add('wrong');
            allBtns[q.correct].classList.add('correct');
            feedback.textContent = `Gần đúng rồi! ${q.feedback}`;
            feedback.className = 'quiz-feedback wrong';
        }
        
        // Disable all buttons
        allBtns.forEach(b => b.style.pointerEvents = 'none');
        
        // Next question after delay
        setTimeout(() => {
            this.currentQuestion++;
            if (this.currentQuestion < 3) {
                this.showQuestion();
            } else {
                this.complete();
            }
        }, 2000);
    },
    
    complete() {
        // Quest always completes (it's for fun!)
        showQuestComplete(
            "🧩 Quest 1 Hoàn Thành!",
            `Bạn trả lời đúng ${this.correctAnswers}/3 câu! Manh mối đầu tiên đã được mở khóa!`,
            1
        );
    }
};
