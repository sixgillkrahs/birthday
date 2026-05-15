/**
 * Character Customization Module
 */

const CharacterCreator = {
    state: {
        hair: 'short',
        hairColor: '#2c2c2c',
        shirtColor: '#FF6B6B',
        pantsColor: '#2C3E50',
        shoesColor: '#2c2c2c',
        name: ''
    },
    
    init() {
        this.setupHairOptions();
        this.setupColorOptions();
        this.setupNameInput();
        this.updatePreview();
    },
    
    setupHairOptions() {
        const hairBtns = document.querySelectorAll('#hair-options .opt-btn');
        hairBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                hairBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.state.hair = btn.dataset.value;
                this.updatePreview();
            });
        });
        
        const hairColors = document.querySelectorAll('#hair-colors .color-btn');
        hairColors.forEach(btn => {
            btn.addEventListener('click', () => {
                hairColors.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.state.hairColor = btn.dataset.color;
                this.updatePreview();
            });
        });
    },
    
    setupColorOptions() {
        // Shirt colors
        const shirtColors = document.querySelectorAll('#shirt-colors .color-btn');
        shirtColors.forEach(btn => {
            btn.addEventListener('click', () => {
                shirtColors.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.state.shirtColor = btn.dataset.color;
                this.updatePreview();
            });
        });
        
        // Pants colors
        const pantsColors = document.querySelectorAll('#pants-colors .color-btn');
        pantsColors.forEach(btn => {
            btn.addEventListener('click', () => {
                pantsColors.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.state.pantsColor = btn.dataset.color;
                this.updatePreview();
            });
        });
        
        // Shoes colors
        const shoesColors = document.querySelectorAll('#shoes-colors .color-btn');
        shoesColors.forEach(btn => {
            btn.addEventListener('click', () => {
                shoesColors.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.state.shoesColor = btn.dataset.color;
                this.updatePreview();
            });
        });
    },
    
    setupNameInput() {
        const nameInput = document.getElementById('player-name');
        const startBtn = document.getElementById('btn-start');
        
        nameInput.addEventListener('input', () => {
            this.state.name = nameInput.value.trim();
            startBtn.disabled = this.state.name.length === 0;
        });
    },
    
    updatePreview() {
        const hair = document.getElementById('preview-hair');
        const body = document.getElementById('preview-body');
        const legs = document.getElementById('preview-legs');
        const shoes = document.getElementById('preview-shoes');
        
        // Update hair
        hair.className = 'char-hair ' + this.state.hair;
        hair.style.background = this.state.hairColor;
        
        // Update body
        body.style.background = this.state.shirtColor;
        
        // Update legs color using CSS custom property trick
        legs.style.setProperty('--leg-color', this.state.pantsColor);
        const legStyle = document.createElement('style');
        legStyle.id = 'dynamic-legs';
        const existing = document.getElementById('dynamic-legs');
        if (existing) existing.remove();
        legStyle.textContent = `
            .char-legs::before, .char-legs::after { background: ${this.state.pantsColor} !important; }
            .char-shoes::before, .char-shoes::after { background: ${this.state.shoesColor} !important; }
        `;
        document.head.appendChild(legStyle);
    },
    
    getState() {
        return { ...this.state };
    }
};
