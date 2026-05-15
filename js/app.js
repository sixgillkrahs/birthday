/**
 * Main App Controller
 */

const App = {
    currentScreen: 'welcome',
    questsCompleted: [false, false, false],
    
    init() {
        CharacterCreator.init();
        ResultScreen.init();
        this.setupNavigation();
        this.setupQuestMap();
    },
    
    setupNavigation() {
        const startBtn = document.getElementById('btn-start');
        startBtn.addEventListener('click', () => {
            if (CharacterCreator.state.name) {
                this.goToScreen('quest-map');
                this.updatePlayerInfo();
            }
        });
    },
    
    setupQuestMap() {
        // Quest nodes click handlers
        document.querySelectorAll('.quest-node').forEach(node => {
            node.addEventListener('click', () => {
                const quest = node.dataset.quest;
                if (quest && !node.classList.contains('locked')) {
                    this.startQuest(parseInt(quest));
                }
                if (node.id === 'quest-node-treasure' && !node.classList.contains('locked')) {
                    this.goToScreen('result');
                }
            });
        });
    },
    
    updatePlayerInfo() {
        document.getElementById('display-name').textContent = CharacterCreator.state.name;
        this.updateProgress();
    },
    
    updateProgress() {
        const completed = this.questsCompleted.filter(Boolean).length;
        const fill = document.getElementById('progress-fill');
        const text = document.getElementById('progress-text');
        
        fill.style.width = `${(completed / 3) * 100}%`;
        text.textContent = `${completed}/3`;
        
        // Update quest nodes
        this.questsCompleted.forEach((done, index) => {
            const node = document.getElementById(`quest-node-${index + 1}`);
            if (done) {
                node.classList.add('completed');
                node.classList.remove('locked');
            }
        });
        
        // Unlock next quest
        for (let i = 0; i < 3; i++) {
            if (!this.questsCompleted[i]) {
                document.getElementById(`quest-node-${i + 1}`).classList.remove('locked');
                break;
            }
        }
        
        // Always unlock quest 1
        document.getElementById('quest-node-1').classList.remove('locked');
        
        // Unlock treasure if all quests done
        if (completed === 3) {
            const treasure = document.getElementById('quest-node-treasure');
            treasure.classList.remove('locked');
            treasure.style.animation = 'glow 1.5s infinite, bounce 1s infinite';
        }
    },
    
    startQuest(questNumber) {
        switch (questNumber) {
            case 1:
                this.goToScreen('quest-1');
                QuizQuest.init();
                break;
            case 2:
                this.goToScreen('quest-2');
                BalloonQuest.init();
                break;
            case 3:
                this.goToScreen('quest-3');
                MemoryQuest.init();
                break;
        }
    },
    
    completeQuest(questNumber) {
        this.questsCompleted[questNumber - 1] = true;
        this.goToScreen('quest-map');
        this.updateProgress();
        
        // Update quest description
        const completed = this.questsCompleted.filter(Boolean).length;
        const desc = document.getElementById('quest-description');
        
        if (completed === 3) {
            desc.innerHTML = '<p>🎉 Tất cả quest đã hoàn thành! Nhấn vào Kho Báu để mở!</p>';
        } else {
            desc.innerHTML = `<p>✅ ${completed}/3 quest hoàn thành. Tiếp tục nào!</p>`;
        }
    },
    
    goToScreen(screenId) {
        // Cleanup previous screen
        if (this.currentScreen === 'quest-2') {
            BalloonQuest.cleanup();
        }
        
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        const target = document.getElementById(`screen-${screenId}`);
        if (target) {
            target.classList.add('active');
            this.currentScreen = screenId;
        }
    }
};

// Quest Complete Overlay (shared by all quests)
function showQuestComplete(title, message, questNumber) {
    const overlay = document.createElement('div');
    overlay.className = 'quest-complete-overlay';
    overlay.innerHTML = `
        <div class="quest-complete-box">
            <h2>${title}</h2>
            <p>${message}</p>
            <button class="btn-primary" id="btn-quest-continue">👉 Tiếp Tục</button>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    overlay.querySelector('#btn-quest-continue').addEventListener('click', () => {
        overlay.remove();
        App.completeQuest(questNumber);
    });
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
