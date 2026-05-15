/**
 * Quest 3: Memory Match Game
 */

const MemoryQuest = {
    cards: [],
    flippedCards: [],
    matchedPairs: 0,
    totalPairs: 6,
    moves: 0,
    isLocked: false,
    
    emojis: ['🎂', '🎁', '🎈', '🎉', '🌟', '💖', '🎵', '🦋', '🌈', '🍰', '🎪', '🎭'],
    
    init() {
        this.matchedPairs = 0;
        this.moves = 0;
        this.flippedCards = [];
        this.isLocked = false;
        
        document.getElementById('memory-moves').textContent = '0';
        document.getElementById('memory-pairs').textContent = '0';
        
        // Pick 6 random emoji pairs
        const shuffledEmojis = [...this.emojis].sort(() => Math.random() - 0.5);
        const selectedEmojis = shuffledEmojis.slice(0, this.totalPairs);
        
        // Create pairs and shuffle
        this.cards = [...selectedEmojis, ...selectedEmojis]
            .sort(() => Math.random() - 0.5)
            .map((emoji, index) => ({
                id: index,
                emoji: emoji,
                isFlipped: false,
                isMatched: false
            }));
        
        this.renderGrid();
    },
    
    renderGrid() {
        const grid = document.getElementById('memory-grid');
        grid.innerHTML = '';
        
        this.cards.forEach((card, index) => {
            const cardEl = document.createElement('div');
            cardEl.className = 'memory-card';
            cardEl.dataset.index = index;
            
            cardEl.innerHTML = `
                <div class="card-front">❓</div>
                <div class="card-back">${card.emoji}</div>
            `;
            
            const handleFlip = (e) => {
                e.preventDefault();
                this.flipCard(index, cardEl);
            };
            
            cardEl.addEventListener('click', handleFlip);
            cardEl.addEventListener('touchend', handleFlip, { passive: false });
            
            grid.appendChild(cardEl);
        });
    },
    
    flipCard(index, cardEl) {
        if (this.isLocked) return;
        if (this.cards[index].isFlipped) return;
        if (this.cards[index].isMatched) return;
        if (this.flippedCards.length >= 2) return;
        
        // Flip the card
        this.cards[index].isFlipped = true;
        cardEl.classList.add('flipped');
        this.flippedCards.push({ index, element: cardEl });
        
        // Check for match when 2 cards are flipped
        if (this.flippedCards.length === 2) {
            this.moves++;
            document.getElementById('memory-moves').textContent = this.moves;
            this.checkMatch();
        }
    },
    
    checkMatch() {
        this.isLocked = true;
        
        const [card1, card2] = this.flippedCards;
        const isMatch = this.cards[card1.index].emoji === this.cards[card2.index].emoji;
        
        if (isMatch) {
            // Match found!
            this.cards[card1.index].isMatched = true;
            this.cards[card2.index].isMatched = true;
            card1.element.classList.add('matched');
            card2.element.classList.add('matched');
            
            this.matchedPairs++;
            document.getElementById('memory-pairs').textContent = this.matchedPairs;
            
            this.flippedCards = [];
            this.isLocked = false;
            
            // Check win
            if (this.matchedPairs >= this.totalPairs) {
                setTimeout(() => this.complete(), 500);
            }
        } else {
            // No match - flip back
            setTimeout(() => {
                this.cards[card1.index].isFlipped = false;
                this.cards[card2.index].isFlipped = false;
                card1.element.classList.remove('flipped');
                card2.element.classList.remove('flipped');
                
                this.flippedCards = [];
                this.isLocked = false;
            }, 1000);
        }
    },
    
    complete() {
        showQuestComplete(
            "🔮 Quest 3 Hoàn Thành!",
            `Xuất sắc! Bạn tìm hết ${this.totalPairs} cặp trong ${this.moves} lượt! Kho báu đã sẵn sàng!`,
            3
        );
    }
};
