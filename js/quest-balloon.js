/**
 * Quest 2: Balloon Catch Game
 */

const BalloonQuest = {
    score: 0,
    target: 10,
    timer: 20,
    interval: null,
    spawnInterval: null,
    isRunning: false,
    
    balloons: ['🎈', '🎈', '🎈', '🎈', '🎈', '🎈', '🎈', '🎈', '🎈', '🎈', '🟡', '🟢', '🔵', '🟣', '⭐', '🌟', '💫'],
    
    init() {
        this.score = 0;
        this.timer = 25; // Give 25 seconds
        this.target = 10;
        this.isRunning = true;
        
        document.getElementById('balloon-score').textContent = '0';
        document.getElementById('balloon-target').textContent = this.target;
        document.getElementById('balloon-timer').textContent = this.timer;
        document.getElementById('balloon-area').innerHTML = '';
        
        // Start timer
        this.interval = setInterval(() => {
            this.timer--;
            document.getElementById('balloon-timer').textContent = this.timer;
            
            if (this.timer <= 0) {
                this.endGame();
            }
        }, 1000);
        
        // Spawn balloons
        this.spawnBalloon();
        this.spawnInterval = setInterval(() => {
            if (this.isRunning) {
                this.spawnBalloon();
            }
        }, 700);
    },
    
    spawnBalloon() {
        if (!this.isRunning) return;
        
        const area = document.getElementById('balloon-area');
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        
        // Random balloon emoji
        const emoji = this.balloons[Math.floor(Math.random() * this.balloons.length)];
        balloon.textContent = emoji;
        
        // Random position
        const left = Math.random() * (area.offsetWidth - 50);
        balloon.style.left = left + 'px';
        balloon.style.bottom = '0px';
        
        // Random speed
        const duration = 3 + Math.random() * 3; // 3-6 seconds
        balloon.style.animationDuration = duration + 's';
        
        // Random size
        const size = 1.8 + Math.random() * 1.5;
        balloon.style.fontSize = size + 'rem';
        
        // Click/tap handler
        const handlePop = (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (!this.isRunning) return;
            
            balloon.classList.add('popped');
            this.score++;
            document.getElementById('balloon-score').textContent = this.score;
            
            // Create pop effect
            this.createPopEffect(e.clientX || e.touches?.[0]?.clientX, e.clientY || e.touches?.[0]?.clientY);
            
            setTimeout(() => {
                if (balloon.parentNode) balloon.remove();
            }, 300);
            
            // Check win
            if (this.score >= this.target) {
                this.winGame();
            }
        };
        
        balloon.addEventListener('click', handlePop);
        balloon.addEventListener('touchstart', handlePop, { passive: false });
        
        area.appendChild(balloon);
        
        // Remove balloon when animation ends
        setTimeout(() => {
            if (balloon.parentNode && !balloon.classList.contains('popped')) {
                balloon.remove();
            }
        }, duration * 1000);
    },
    
    createPopEffect(x, y) {
        const area = document.getElementById('balloon-area');
        const rect = area.getBoundingClientRect();
        
        for (let i = 0; i < 5; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.left = (x - rect.left) + 'px';
            particle.style.top = (y - rect.top) + 'px';
            particle.style.width = '8px';
            particle.style.height = '8px';
            particle.style.borderRadius = '50%';
            particle.style.background = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#FF69B4', '#9B59B6'][i];
            particle.style.transition = 'all 0.5s ease-out';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '10';
            area.appendChild(particle);
            
            setTimeout(() => {
                const angle = (i / 5) * Math.PI * 2;
                particle.style.transform = `translate(${Math.cos(angle) * 30}px, ${Math.sin(angle) * 30}px)`;
                particle.style.opacity = '0';
            }, 10);
            
            setTimeout(() => particle.remove(), 500);
        }
    },
    
    winGame() {
        this.isRunning = false;
        clearInterval(this.interval);
        clearInterval(this.spawnInterval);
        
        setTimeout(() => {
            showQuestComplete(
                "🎈 Quest 2 Hoàn Thành!",
                `Tuyệt vời! Bạn đã bắt được ${this.score} bóng bay! Manh mối thứ 2 đã mở!`,
                2
            );
        }, 500);
    },
    
    endGame() {
        this.isRunning = false;
        clearInterval(this.interval);
        clearInterval(this.spawnInterval);
        
        if (this.score >= this.target) {
            this.winGame();
        } else {
            // Still complete the quest (it's a birthday game, be kind!)
            setTimeout(() => {
                showQuestComplete(
                    "🎈 Quest 2 Hoàn Thành!",
                    `Bạn bắt được ${this.score}/${this.target} bóng bay! Không sao, manh mối vẫn mở cho bạn! 🎉`,
                    2
                );
            }, 500);
        }
    },
    
    cleanup() {
        clearInterval(this.interval);
        clearInterval(this.spawnInterval);
        this.isRunning = false;
    }
};
