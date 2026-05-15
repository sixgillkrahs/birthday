/**
 * Result Screen - Treasure Reveal
 */

const ResultScreen = {
    init() {
        this.setupTreasureClick();
        this.setupWishForm();
    },
    
    setupTreasureClick() {
        const treasureClosed = document.getElementById('treasure-closed');
        treasureClosed.addEventListener('click', () => {
            this.openTreasure();
        });
    },
    
    openTreasure() {
        const closed = document.getElementById('treasure-closed');
        const opened = document.getElementById('treasure-opened');
        
        // Hide closed state
        closed.classList.add('hidden');
        
        // Show opened state
        opened.classList.remove('hidden');
        
        // Set birthday info
        document.getElementById('birthday-date').textContent = BIRTHDAY_CONFIG.date;
        document.getElementById('birthday-name').textContent = BIRTHDAY_CONFIG.name;
        document.getElementById('wish-from-name').textContent = CharacterCreator.state.name || 'Người chơi';
        
        // Launch confetti!
        this.launchConfetti();
    },
    
    launchConfetti() {
        const container = document.getElementById('confetti-container');
        container.innerHTML = '';
        
        const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#FF69B4', '#9B59B6', '#45B7D1', '#96CEB4', '#F39C12'];
        
        for (let i = 0; i < 100; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.width = (5 + Math.random() * 10) + 'px';
                confetti.style.height = (5 + Math.random() * 10) + 'px';
                confetti.style.animationDuration = (2 + Math.random() * 3) + 's';
                confetti.style.animationDelay = Math.random() * 0.5 + 's';
                container.appendChild(confetti);
                
                // Remove after animation
                setTimeout(() => confetti.remove(), 5000);
            }, i * 30);
        }
        
        // Continue confetti for a while
        setTimeout(() => this.launchConfetti(), 5000);
    },
    
    setupWishForm() {
        const btnSend = document.getElementById('btn-send-wish');
        const btnRestart = document.getElementById('btn-restart');
        
        btnSend.addEventListener('click', () => {
            const wishText = document.getElementById('wish-text').value.trim();
            if (!wishText) {
                document.getElementById('wish-text').style.borderColor = '#e74c3c';
                document.getElementById('wish-text').placeholder = 'Hãy viết lời chúc nhé! 💝';
                return;
            }
            
            this.sendWish(wishText);
        });
        
        btnRestart.addEventListener('click', () => {
            location.reload();
        });
    },
    
    sendWish(text) {
        const wishSection = document.querySelector('.wish-section');
        const wishSent = document.getElementById('wish-sent');
        
        // Animate send
        wishSection.style.opacity = '0';
        wishSection.style.transform = 'translateY(-20px)';
        wishSection.style.transition = 'all 0.5s ease';
        
        setTimeout(() => {
            wishSection.classList.add('hidden');
            wishSent.classList.remove('hidden');
            
            document.getElementById('final-player-name').textContent = CharacterCreator.state.name || 'bạn';
            
            // Save wish to localStorage (could be sent to server in future)
            const wishes = JSON.parse(localStorage.getItem('birthday_wishes') || '[]');
            wishes.push({
                from: CharacterCreator.state.name,
                text: text,
                to: BIRTHDAY_CONFIG.name,
                date: new Date().toISOString()
            });
            localStorage.setItem('birthday_wishes', JSON.stringify(wishes));
        }, 500);
    }
};
