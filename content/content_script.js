
function createGremlinSVG(variant) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 32 32');
    svg.setAttribute('class', 'gremlin-svg');

    const root = document.createElementNS(ns, 'g');
    root.setAttribute('class', 'gremlin-root');

    const body = document.createElementNS(ns, 'ellipse');
    body.setAttribute('cx', '16'); body.setAttribute('cy', '16');
    body.setAttribute('rx', '10'); body.setAttribute('ry', '9');
    body.setAttribute('class', 'gremlin-body');
    if (variant && variant.body) body.setAttribute('style', `fill:${variant.body}`);

    const belly = document.createElementNS(ns, 'ellipse');
    belly.setAttribute('cx', '16'); belly.setAttribute('cy', '18');
    belly.setAttribute('rx', '6'); belly.setAttribute('ry', '5');
    belly.setAttribute('class', 'gremlin-belly');
    if (variant && variant.belly) belly.setAttribute('style', `fill:${variant.belly}`);

    const hornL = document.createElementNS(ns, 'path');
    hornL.setAttribute('d', 'M10,6 C9,3 12,3 12,6');
    hornL.setAttribute('class', 'gremlin-horn');
    if (variant && variant.horn) hornL.setAttribute('style', `fill:${variant.horn}`);
    const hornR = document.createElementNS(ns, 'path');
    hornR.setAttribute('d', 'M20,6 C21,3 18,3 18,6');
    hornR.setAttribute('class', 'gremlin-horn');
    if (variant && variant.horn) hornR.setAttribute('style', `fill:${variant.horn}`);

    const eyeL = document.createElementNS(ns, 'circle');
    eyeL.setAttribute('cx', '13'); eyeL.setAttribute('cy', '14'); eyeL.setAttribute('r', '3');
    eyeL.setAttribute('class', 'gremlin-eye');
    const pupilL = document.createElementNS(ns, 'circle');
    pupilL.setAttribute('cx', '13.5'); pupilL.setAttribute('cy', '14.2'); pupilL.setAttribute('r', '1.3');
    pupilL.setAttribute('class', 'gremlin-pupil');

    const eyeR = document.createElementNS(ns, 'circle');
    eyeR.setAttribute('cx', '19'); eyeR.setAttribute('cy', '14'); eyeR.setAttribute('r', '3');
    eyeR.setAttribute('class', 'gremlin-eye');
    const pupilR = document.createElementNS(ns, 'circle');
    pupilR.setAttribute('cx', '19.5'); pupilR.setAttribute('cy', '14.2'); pupilR.setAttribute('r', '1.3');
    pupilR.setAttribute('class', 'gremlin-pupil');

    const mouth = document.createElementNS(ns, 'path');
    mouth.setAttribute('d', 'M12,21 Q16,23 20,21');
    mouth.setAttribute('class', 'gremlin-mouth');

    const legL = document.createElementNS(ns, 'rect');
    legL.setAttribute('x', '11'); legL.setAttribute('y', '24'); legL.setAttribute('width', '3'); legL.setAttribute('height', '5');
    legL.setAttribute('rx', '1'); legL.setAttribute('class', 'gremlin-leg leg-left');
    const legR = document.createElementNS(ns, 'rect');
    legR.setAttribute('x', '18'); legR.setAttribute('y', '24'); legR.setAttribute('width', '3'); legR.setAttribute('height', '5');
    legR.setAttribute('rx', '1'); legR.setAttribute('class', 'gremlin-leg leg-right');

    const armL = document.createElementNS(ns, 'rect');
    armL.setAttribute('x', '7'); armL.setAttribute('y', '16'); armL.setAttribute('width', '3'); armL.setAttribute('height', '5');
    armL.setAttribute('rx', '1'); armL.setAttribute('class', 'gremlin-arm arm-left');
    const armR = document.createElementNS(ns, 'rect');
    armR.setAttribute('x', '22'); armR.setAttribute('y', '16'); armR.setAttribute('width', '3'); armR.setAttribute('height', '5');
    armR.setAttribute('rx', '1'); armR.setAttribute('class', 'gremlin-arm arm-right');

    root.append(body, belly, hornL, hornR, eyeL, pupilL, eyeR, pupilR, mouth, legL, legR, armL, armR);
    svg.appendChild(root);
    return svg;
}

class Gremlin {
    constructor() {
        this.div = document.createElement('div');
        this.div.className = 'gremlin-container anim-idle';
        this.variant = randomVariant();
        this.div.appendChild(createGremlinSVG(this.variant));
        document.body.appendChild(this.div);

        this.x = Math.random() * (window.innerWidth - 32);
        this.y = Math.random() * (window.innerHeight - 32);
        this.updatePosition();

        this.state = 'idle'; 
        this.stateTimer = 3000; 

        this.targetX = this.x;
        this.targetY = this.y;
        this.speed = 1.5;

        this.animation = 'idle';
        this.frameTimer = 0; 

        this.mischiefTarget = null;
        this.heldItem = null;
        this.mischiefTimer = 0;

        this.direction = 1;
        this.currentScale = 1;
    }

    updatePosition() {
        this.div.style.transform = `translate(${this.x}px, ${this.y}px) scale(${this.currentScale})`;
    }

    update(deltaTime) {
        this.stateTimer -= deltaTime;
        this.frameTimer -= deltaTime;

        if (this.stateTimer <= 0) {
            this.changeState();
        }

        switch (this.state) {
            case 'idle':
                this.runIdle();
                break;
            case 'wandering':
                this.runWandering(deltaTime);
                break;
            case 'targeting':
                this.runTargeting(deltaTime);
                break;
            case 'mischief':
                this.runMischief(deltaTime);
                break;
        }

    }

    changeState() {
        switch (this.state) {
            case 'idle':
                if (Math.random() < 0.5) {
                    this.setState('wandering');
                } else {
                    this.setState('targeting');
                }
                break;
            case 'wandering':
                this.setState('idle');
                break;
            case 'targeting':
                this.setState('idle');
                break;
            case 'mischief':
                this.setState('idle');
                break;
        }
    }

    setState(newState) {
        this.state = newState;
        this.stateTimer = this.getStateDuration(newState);
        this.setAnimation(this.getStateAnimation(newState));
    }

    getStateDuration(state) {
        switch (state) {
            case 'idle': return 800 + Math.random() * 600;
            case 'wandering': return 1200 + Math.random() * 900;
            case 'targeting': return 400;
            case 'mischief': return 2500;
            default: return 2000;
        }
    }

    getStateAnimation(state) {
        switch (state) {
            case 'idle': return 'idle';
            case 'wandering': return 'walk';
            case 'targeting': return 'idle';
            case 'mischief': return 'grab';
            default: return 'idle';
        }
    }

    runIdle() {
        this.applyAnimationClass('idle');
    }

    runWandering(deltaTime) {
        if (this.targetX === this.x && this.targetY === this.y) {
            this.targetX = Math.random() * (window.innerWidth - 32);
            this.targetY = Math.random() * (window.innerHeight - 32);
        }

        const dx = this.targetX - this.x;
        const dy = this.targetY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 2) {
            this.direction = dx > 0 ? 1 : -1;
            
            this.x += (dx / distance) * this.speed;
            this.y += (dy / distance) * this.speed;
            
            this.x = Math.max(0, Math.min(this.x, window.innerWidth - 32));
            this.y = Math.max(0, Math.min(this.y, window.innerHeight - 32));
            
            this.updatePosition();
            this.applyAnimationClass('walk');
        } else {
            this.targetX = this.x;
            this.targetY = this.y;
            if (this.mischiefTarget) {
                this.setState('mischief');
            }
        }
    }

    runTargeting(deltaTime) {
        const victims = this.findVictims();
        
        if (victims.length > 0) {
            const victim = victims[Math.floor(Math.random() * victims.length)];
            this.mischiefTarget = victim;
            
            const rect = victim.getBoundingClientRect();
            this.targetX = rect.left + (rect.width / 2) - 16; 
            this.targetY = rect.top + (rect.height / 2) - 16;
            
            this.setState('wandering');
        }
    }

    runMischief(deltaTime) {
        if (!this.mischiefTarget) return;
        this.applyAnimationClass('idle');

        const rect = this.mischiefTarget.getBoundingClientRect();
        const targetX = rect.left + (rect.width / 2) - 16;
        const targetY = rect.top + (rect.height / 2) - 16;
        
        const distance = Math.sqrt(
            Math.pow(this.x - targetX, 2) + Math.pow(this.y - targetY, 2)
        );

        if (distance < 20) {
            this.performMischief();
            this.mischiefTarget = null;
        } else {
            this.targetX = targetX;
            this.targetY = targetY;
        }
    }

    findVictims() {
        const allVictims = document.querySelectorAll('img, a, button, input[type="button"], input[type="submit"], video, picture img, figure img, p, h1, h2, h3');
        const validVictims = [];

        allVictims.forEach(victim => {
            const rect = victim.getBoundingClientRect();
            
            if (this.isValidVictim(victim, rect)) {
                validVictims.push(victim);
            }
        });

        return validVictims;
    }

    isValidVictim(element, rect) {
        if (element.tagName.toLowerCase() === 'a') {
            if (rect.width < 20 || rect.height < 10) return false;
        } else if (element.tagName.toLowerCase() === 'button' || (element.tagName.toLowerCase() === 'input' && (element.type === 'button' || element.type === 'submit'))) {
            if (rect.width < 20 || rect.height < 16) return false;
        } else {
            if (rect.width < 20 || rect.height < 20) return false;
        }
        
        if (rect.bottom < 0 || rect.top > window.innerHeight) return false;
        if (rect.right < 0 || rect.left > window.innerWidth) return false;
        
        const style = window.getComputedStyle(element);
        if (style.visibility === 'hidden' || style.display === 'none') return false;
        
        if (element.classList.contains('gremlin-container')) return false;
        
        if (element.dataset.gremlinTargeted === 'true') return false;
        
        return true;
    }

    performMischief() {
        if (!this.mischiefTarget) return;

        const tagName = this.mischiefTarget.tagName.toLowerCase();
        if (tagName === 'img') {
            const r = Math.random();
            if (r < 0.4) this.performImageSwapTheme(); 
            else if (r < 0.7) this.performSpinElement(); 
            else this.performImageGrab();
        } else if (tagName === 'a') {
            this.performLinkGrab();
        } else if (tagName === 'button' || (tagName === 'input' && (this.mischiefTarget.type === 'button' || this.mischiefTarget.type === 'submit'))) {
            const r2 = Math.random();
            if (r2 < 0.2) this.performButtonClick();
        } else if (['p', 'h1', 'h2', 'h3'].includes(tagName)) {
            const r3 = Math.random();
            if (r3 < 0.6) this.performTextJumble(); else this.performFontChaos();
        } else {
            const rect = this.mischiefTarget.getBoundingClientRect();
            this.targetX = rect.left + (rect.width / 2) - 16;
            this.targetY = rect.top + (rect.height / 2) - 16;
        }
    }

    performImageGrab() {
        const img = this.mischiefTarget;

        img.dataset.gremlinTargeted = 'true';
        
        img.style.visibility = 'hidden';
        
        const clone = img.cloneNode(true);
        clone.style.cssText = 'width: 25px; height: 25px; position: absolute; top: -10px; left: 0px; z-index: -1;';
        clone.className = 'held-item';
        
        this.div.appendChild(clone);
        this.heldItem = { clone: clone, original: img };
        
        this.createConfetti();
        this.screenShake();
        this.currentScale = 1.3;
        this.updatePosition();
        
        setTimeout(() => {
            this.dropItem();
            this.currentScale = 1;
            this.updatePosition();
        }, 5000);
    }

    performLinkGrab() {
        const link = this.mischiefTarget;
        link.dataset.gremlinTargeted = 'true';
        link.style.visibility = 'hidden';
        const clone = link.cloneNode(true);
        clone.removeAttribute('href');
        clone.style.cssText = 'position: absolute; top: -10px; left: 0px; z-index: -1; font-size: 10px; max-width: 60px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; background: rgba(255,255,255,0.8); padding: 1px 2px; border-radius: 2px;';
        clone.className = 'held-item';
        this.div.appendChild(clone);
        this.heldItem = { clone: clone, original: link, kind: 'link' };
        
        this.createConfetti();
        this.screenShake();
        this.currentScale = 1.3;
        this.updatePosition();
        
        setTimeout(() => {
            this.dropItem();
            this.currentScale = 1;
            this.updatePosition();
        }, 5000);
    }

    performImageSwapTheme() {
        const img = this.mischiefTarget;
        img.dataset.gremlinTargeted = 'true';
        if (!img.dataset.gremlinOriginalSrc) img.dataset.gremlinOriginalSrc = img.src || '';
        img.src = themeDataUrl(currentTheme);
        
        this.createConfetti();
        this.screenShake();
        this.currentScale = 1.3;
        this.updatePosition();
        
        setTimeout(() => {
            if (img.dataset.gremlinOriginalSrc !== undefined) img.src = img.dataset.gremlinOriginalSrc;
            img.dataset.gremlinTargeted = 'false';
            this.currentScale = 1;
            this.updatePosition();
        }, 5000);
    }

    performTextJumble() {
        const element = this.mischiefTarget;
        const originalText = element.innerText;
        
        if (originalText.length < 3) return;
        
        element.dataset.gremlinTargeted = 'true';
        
        const jumbledText = originalText.split('').sort(() => 0.5 - Math.random()).join('');
        element.innerText = jumbledText;
        
        this.createConfetti();
        this.screenShake();
        this.currentScale = 1.2;
        this.updatePosition();
        
        setTimeout(() => {
            element.innerText = originalText;
            element.dataset.gremlinTargeted = 'false';
            this.currentScale = 1;
            this.updatePosition();
        }, 5000);
    }

    performSpinElement() {
        const el = this.mischiefTarget;
        el.dataset.gremlinTargeted = 'true';
        const original = el.style.transform || '';
        const originalTransition = el.style.transition || '';
        el.style.transition = 'transform 1.5s ease-in-out';
        el.style.transform = 'rotate(720deg)';
        this.createConfetti();
        this.currentScale = 1.2;
        this.updatePosition();
        setTimeout(() => {
            el.style.transform = original;
            el.style.transition = originalTransition;
            el.dataset.gremlinTargeted = 'false';
            this.currentScale = 1;
            this.updatePosition();
        }, 1800);
    }

    performButtonClick() {
        const el = this.mischiefTarget;
        el.dataset.gremlinTargeted = 'true';
        this.createConfetti();
        this.screenShake();
        this.currentScale = 1.2;
        this.updatePosition();
        try { el.click(); } catch (e) {}
        setTimeout(() => {
            el.dataset.gremlinTargeted = 'false';
            this.currentScale = 1;
            this.updatePosition();
        }, 800);
    }

    performFontChaos() {
        const el = this.mischiefTarget;
        el.dataset.gremlinTargeted = 'true';
        const original = el.style.fontFamily || '';
        const originalLS = el.style.letterSpacing || '';
        el.style.fontFamily = '"Comic Sans MS", cursive, sans-serif';
        el.style.letterSpacing = (Math.random() * 4 - 2) + 'px';
        this.createConfetti();
        this.screenShake();
        this.currentScale = 1.2;
        this.updatePosition();
        setTimeout(() => {
            el.style.fontFamily = original;
            el.style.letterSpacing = originalLS;
            el.dataset.gremlinTargeted = 'false';
            this.currentScale = 1;
            this.updatePosition();
        }, 5000);
    }

    dropItem() {
        if (!this.heldItem) return;
        
        this.heldItem.original.style.visibility = 'visible';
        this.heldItem.original.dataset.gremlinTargeted = 'false';
        
        this.div.removeChild(this.heldItem.clone);
        
        this.heldItem = null;
    }

    setAnimation(animationName) {
        this.animation = animationName;
        this.applyAnimationClass(animationName);
    }

    applyAnimationClass(kind) {
        this.div.classList.remove('anim-idle', 'anim-walk');
        if (kind === 'walk') {
            this.div.classList.add('anim-walk');
        } else {
            this.div.classList.add('anim-idle');
        }
    }

    createConfetti() {
        const startX = this.x + 16;
        const startY = this.y + 16;
        
        for (let i = 0; i < 20; i++) {
            const confetti = document.createElement('div');
            const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.cssText = `
                position: fixed;
                width: 8px;
                height: 8px;
                background: ${color};
                left: ${startX}px;
                top: ${startY}px;
                z-index: 100000;
                pointer-events: none;
                border-radius: 50%;
            `;
            document.body.appendChild(confetti);
            
            const angle = Math.random() * Math.PI * 2;
            const velocity = 80 + Math.random() * 120;
            const gravity = 0.8;
            let vx = Math.cos(angle) * velocity;
            let vy = Math.sin(angle) * velocity;
            let x = startX;
            let y = startY;
            
            const animateConfetti = () => {
                x += vx * 0.02;
                y += vy * 0.02;
                vy += gravity;
                confetti.style.left = x + 'px';
                confetti.style.top = y + 'px';
                const distance = y - startY;
                confetti.style.opacity = Math.max(0, 1 - distance / 300);
                
                if (y < window.innerHeight + 50 && confetti.parentNode) {
                    requestAnimationFrame(animateConfetti);
                } else {
                    if (confetti.parentNode) confetti.remove();
                }
            };
            requestAnimationFrame(animateConfetti);
        }
    }
    
    screenShake() {
        if (lastShakeTime && (Date.now() - lastShakeTime < 2000)) return;
        lastShakeTime = Date.now();
        document.body.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 500);
    }

    destroy() {
        if (this.heldItem) {
            this.dropItem();
        }
        
        if (this.div && this.div.parentNode) {
            this.div.parentNode.removeChild(this.div);
        }
    }
}

let gremlins = [];
let animationId = null;
let lastTime = 0;
let currentTheme = 'halloween';
let lastShakeTime = 0;
let savedScrollPosition = { x: 0, y: 0 };

function randomVariant() {
    const palettes = [
        { body: '#6f4caf', belly: '#9f82d8', horn: '#ffd166' },
        { body: '#2b9348', belly: '#55a630', horn: '#e9c46a' },
        { body: '#e76f51', belly: '#f4a261', horn: '#2a9d8f' },
        { body: '#457b9d', belly: '#a8dadc', horn: '#ffca3a' }
    ];
    return palettes[Math.floor(Math.random()*palettes.length)];
}

function themeDataUrl(kind) {
    if (kind === 'halloween') {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" fill="transparent"/><circle cx="32" cy="36" r="18" fill="#ff7f11"/><path d="M28 14 C30 10 34 10 36 14" stroke="#7a5c00" stroke-width="4" fill="none"/><circle cx="26" cy="34" r="3" fill="#2d2d2d"/><circle cx="38" cy="34" r="3" fill="#2d2d2d"/><path d="M24 42 Q32 48 40 42" stroke="#2d2d2d" stroke-width="4" fill="none"/></svg>`;
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }
    if (kind === 'carnival') {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" fill="transparent"/><circle cx="22" cy="26" r="10" fill="#ff595e"/><circle cx="42" cy="22" r="10" fill="#8ac926"/><circle cx="36" cy="40" r="10" fill="#1982c4"/><path d="M22 36 L22 54" stroke="#555"/><path d="M42 32 L42 54" stroke="#555"/><path d="M36 50 L36 60" stroke="#555"/></svg>`;
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }
    if (kind === 'gremlin') {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 32 32"><ellipse cx="16" cy="16" rx="10" ry="9" fill="#6f4caf"/><ellipse cx="16" cy="18" rx="6" ry="5" fill="#9f82d8"/><path d="M10,6 C9,3 12,3 12,6" fill="#ffd166"/><path d="M20,6 C21,3 18,3 18,6" fill="#ffd166"/><circle cx="13" cy="14" r="3" fill="#fff"/><circle cx="13.5" cy="14.2" r="1.3" fill="#222"/><circle cx="19" cy="14" r="3" fill="#fff"/><circle cx="19.5" cy="14.2" r="1.3" fill="#222"/></svg>`;
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }
    return '';
}

function initGremlins() {
    if (gremlins.length > 0) {
        return;
    }
    
    savedScrollPosition = { x: window.scrollX, y: window.scrollY };
    
    for (let i = 0; i < 6; i++) {
        gremlins.push(new Gremlin());
    }
    
    startAnimationLoop();
    
    console.log('Gremlins unleashed!');
}

function startAnimationLoop() {
    if (animationId) return;
    
    function animate(currentTime) {
        const deltaTime = currentTime - lastTime;
        lastTime = currentTime;
        
        gremlins.forEach(gremlin => {
            gremlin.update(deltaTime);
        });
        
        animationId = requestAnimationFrame(animate);
    }
    
    lastTime = performance.now();
    animationId = requestAnimationFrame(animate);
}

function cleanupGremlins() {
    if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }
    
    gremlins.forEach(gremlin => {
        gremlin.destroy();
    });
    
    gremlins = [];
    
    window.scrollTo(savedScrollPosition.x, savedScrollPosition.y);
    
    console.log('Gremlins recalled!');
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'recall') {
        cleanupGremlins();
        sendResponse({ success: true });
    }
});

initGremlins();
