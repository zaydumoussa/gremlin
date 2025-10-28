
function createGremlinSVG() {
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

    const belly = document.createElementNS(ns, 'ellipse');
    belly.setAttribute('cx', '16'); belly.setAttribute('cy', '18');
    belly.setAttribute('rx', '6'); belly.setAttribute('ry', '5');
    belly.setAttribute('class', 'gremlin-belly');

    const hornL = document.createElementNS(ns, 'path');
    hornL.setAttribute('d', 'M10,6 C9,3 12,3 12,6');
    hornL.setAttribute('class', 'gremlin-horn');
    const hornR = document.createElementNS(ns, 'path');
    hornR.setAttribute('d', 'M20,6 C21,3 18,3 18,6');
    hornR.setAttribute('class', 'gremlin-horn');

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
        this.div.appendChild(createGremlinSVG());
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
    }

    updatePosition() {
        this.div.style.transform = `translate(${this.x}px, ${this.y}px)`;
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
                if (Math.random() < 0.7) {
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
            case 'idle': return 2000 + Math.random() * 2000;
            case 'wandering': return 3000 + Math.random() * 2000;
            case 'targeting': return 1000;
            case 'mischief': return 5000;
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
        const allVictims = document.querySelectorAll('img, p, h1, h2, h3');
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
      
        if (rect.width < 20 || rect.height < 20) return false;
        
        if (rect.bottom < 0 || rect.top > window.innerHeight) return false;
        if (rect.right < 0 || rect.left > window.innerWidth) return false;
        
        const style = window.getComputedStyle(element);
        if (style.position === 'fixed' || style.position === 'absolute') return false;
        
        if (element.classList.contains('gremlin-container')) return false;
        
        if (element.dataset.gremlinTargeted === 'true') return false;
        
        return true;
    }

    performMischief() {
        if (!this.mischiefTarget) return;

        const tagName = this.mischiefTarget.tagName.toLowerCase();
        
        if (tagName === 'img') {
            this.performImageGrab();
        } else if (['p', 'h1', 'h2', 'h3'].includes(tagName)) {
            this.performTextJumble();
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
        
        setTimeout(() => {
            this.dropItem();
        }, 5000);
    }

    performTextJumble() {
        const element = this.mischiefTarget;
        const originalText = element.innerText;
        
        if (originalText.length < 3) return;
        
        element.dataset.gremlinTargeted = 'true';
        
        const jumbledText = originalText.split('').sort(() => 0.5 - Math.random()).join('');
        element.innerText = jumbledText;
        
        setTimeout(() => {
            element.innerText = originalText;
            element.dataset.gremlinTargeted = 'false';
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

function initGremlins() {
    if (gremlins.length > 0) {
        return;
    }
    
    for (let i = 0; i < 3; i++) {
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
    
    console.log('Gremlins recalled!');
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'recall') {
        cleanupGremlins();
        sendResponse({ success: true });
    }
});

initGremlins();
