// yooo this makes the gremlin look cool 😎
function createGremlinSVG(variant) {
    // idk what this does but it works lol
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 32 32');
    svg.setAttribute('class', 'gremlin-svg');

    // ok so this is like the main container thing
    const root = document.createElementNS(ns, 'g');
    root.setAttribute('class', 'gremlin-root');

    // making the body 👾
    const body = document.createElementNS(ns, 'ellipse');
    body.setAttribute('cx', '16'); body.setAttribute('cy', '16');
    body.setAttribute('rx', '10'); body.setAttribute('ry', '9');
    body.setAttribute('class', 'gremlin-body');
    if (variant && variant.body) body.setAttribute('style', `fill:${variant.body}`); // custom colors go brrrr

    // belly part fr
    const belly = document.createElementNS(ns, 'ellipse');
    belly.setAttribute('cx', '16'); belly.setAttribute('cy', '18');
    belly.setAttribute('rx', '6'); belly.setAttribute('ry', '5');
    belly.setAttribute('class', 'gremlin-belly');
    if (variant && variant.belly) belly.setAttribute('style', `fill:${variant.belly}`);

    // HORNS 🤘 making them look evil lol
    const hornL = document.createElementNS(ns, 'path');
    hornL.setAttribute('d', 'M10,6 C9,3 12,3 12,6');
    hornL.setAttribute('class', 'gremlin-horn');
    if (variant && variant.horn) hornL.setAttribute('style', `fill:${variant.horn}`);
    const hornR = document.createElementNS(ns, 'path');
    hornR.setAttribute('d', 'M20,6 C21,3 18,3 18,6');
    hornR.setAttribute('class', 'gremlin-horn');
    if (variant && variant.horn) hornR.setAttribute('style', `fill:${variant.horn}`);

    // eyes 👀👀 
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

    // evil smile hehe
    const mouth = document.createElementNS(ns, 'path');
    mouth.setAttribute('d', 'M12,21 Q16,23 20,21');
    mouth.setAttribute('class', 'gremlin-mouth');

    // LEGS so they can walk around lmao
    const legL = document.createElementNS(ns, 'rect');
    legL.setAttribute('x', '11'); legL.setAttribute('y', '24'); legL.setAttribute('width', '3'); legL.setAttribute('height', '5');
    legL.setAttribute('rx', '1'); legL.setAttribute('class', 'gremlin-leg leg-left');
    const legR = document.createElementNS(ns, 'rect');
    legR.setAttribute('x', '18'); legR.setAttribute('y', '24'); legR.setAttribute('width', '3'); legR.setAttribute('height', '5');
    legR.setAttribute('rx', '1'); legR.setAttribute('class', 'gremlin-leg leg-right');

    // arms for grabbing stuff 💪
    const armL = document.createElementNS(ns, 'rect');
    armL.setAttribute('x', '7'); armL.setAttribute('y', '16'); armL.setAttribute('width', '3'); armL.setAttribute('height', '5');
    armL.setAttribute('rx', '1'); armL.setAttribute('class', 'gremlin-arm arm-left');
    const armR = document.createElementNS(ns, 'rect');
    armR.setAttribute('x', '22'); armR.setAttribute('y', '16'); armR.setAttribute('width', '3'); armR.setAttribute('height', '5');
    armR.setAttribute('rx', '1'); armR.setAttribute('class', 'gremlin-arm arm-right');

    // put it all together
    root.append(body, belly, hornL, hornR, eyeL, pupilL, eyeR, pupilR, mouth, legL, legR, armL, armR);
    svg.appendChild(root);
    return svg; // done fr fr
}

// 🔥🔥🔥 THE GREMLIN CLASS - THIS IS WHERE THE MAGIC HAPPENS 🔥🔥🔥
class Gremlin {
    constructor() {
        // make the gremlin div
        this.div = document.createElement('div');
        this.div.className = 'gremlin-container anim-idle';
        this.variant = randomVariant(); // random colors ftw
        this.div.appendChild(createGremlinSVG(this.variant));
        document.body.appendChild(this.div); // yeet it onto the page

        // spawn at random spot
        this.x = Math.random() * (window.innerWidth - 32);
        this.y = Math.random() * (window.innerHeight - 32);
        this.updatePosition();

        // state stuff (idle, walking, etc)
        this.state = 'idle'; 
        this.stateTimer = 3000; 

        // movement vars
        this.targetX = this.x;
        this.targetY = this.y;
        this.speed = 1.5; // tried 2 but too fast lol

        // animation stuff
        this.animation = 'idle';
        this.frameTimer = 0; 

        // for causing CHAOS 😈
        this.mischiefTarget = null;
        this.heldItem = null;
        this.mischiefTimer = 0;

        // other random stuff
        this.direction = 1; // 1 = right, -1 = left
        this.currentScale = 1; // size multiplier
        this.trailTimer = 0; // for the trail effect
        this.battleCooldown = 0; // so they dont fight too much
    }

    updatePosition() {
        this.div.style.transform = `translate(${this.x}px, ${this.y}px) scale(${this.currentScale})`;
    }

    // UPDATE METHOD - runs every frame 
    update(deltaTime) {
        // countdown all the timers
        this.stateTimer -= deltaTime;
        this.frameTimer -= deltaTime;
        this.trailTimer -= deltaTime;
        this.battleCooldown -= deltaTime;

        // change state when timer runs out
        if (this.stateTimer <= 0) {
            this.changeState();
        }

        // do different stuff based on state
        switch (this.state) {
            case 'idle':
                this.runIdle(); // just chillin
                break;
            case 'wandering':
                this.runWandering(deltaTime); // walking around
                break;
            case 'targeting':
                this.runTargeting(deltaTime); // looking for victims lol
                break;
            case 'mischief':
                this.runMischief(deltaTime); // CHAOS TIME
                break;
        }
        
        // leave a trail when moving (looks cool ngl)
        if (this.state === 'wandering' && this.trailTimer <= 0) {
            this.createTrail();
            this.trailTimer = 150; // dont spam trails
        }
        
        // check if we can fight other gremlins
        if (this.battleCooldown <= 0) {
            this.checkForBattles();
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

    // DO THE MISCHIEF!!! 😈😈😈
    performMischief() {
        if (!this.mischiefTarget) return; // no target = no fun

        const tagName = this.mischiefTarget.tagName.toLowerCase();
        if (tagName === 'img') { // images are the best lol
            const r = Math.random();
            if (r < 0.4) this.performImageSwapTheme(); // swap to halloween stuff
            else if (r < 0.7) this.performSpinElement(); // SPIN IT
            else this.performImageGrab(); // yoink
        } else if (tagName === 'a') { // links
            this.performLinkGrab(); // steal the link text
        } else if (tagName === 'button' || (tagName === 'input' && (this.mischiefTarget.type === 'button' || this.mischiefTarget.type === 'submit'))) {
            const r2 = Math.random();
            if (r2 < 0.2) this.performButtonClick(); // dont click too much or it breaks stuff lmao
        } else if (['p', 'h1', 'h2', 'h3'].includes(tagName)) { // text elements
            const r3 = Math.random();
            if (r3 < 0.6) this.performTextJumble(); else this.performFontChaos(); // mess with text
        } else {
            // idk what to do with this element just move towards it i guess
            const rect = this.mischiefTarget.getBoundingClientRect();
            this.targetX = rect.left + (rect.width / 2) - 16;
            this.targetY = rect.top + (rect.height / 2) - 16;
        }
    }

    // STEAL AN IMAGE 🖼️ no cap this is hilarious
    performImageGrab() {
        const img = this.mischiefTarget;

        img.dataset.gremlinTargeted = 'true'; // mark it so other gremlins dont target it
        
        img.style.visibility = 'hidden'; // hide the original
        
        // make a smol copy to carry around
        const clone = img.cloneNode(true);
        clone.style.cssText = 'width: 25px; height: 25px; position: absolute; top: -10px; left: 0px; z-index: -1;';
        clone.className = 'held-item';
        
        this.div.appendChild(clone); // attach to gremlin
        this.heldItem = { clone: clone, original: img };
        
        // EFFECTS GO BRRR 🎉
        this.createConfetti();
        this.screenShake();
        this.currentScale = 1.3; // get bigger when holding stuff
        this.updatePosition();
        playSound('giggle'); // hehe
        
        // drop it after 5 seconds
        setTimeout(() => {
            this.dropItem();
            this.currentScale = 1; // back to normal size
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

    // JUMBLE THE TEXT lmaooo people get so confused
    performTextJumble() {
        const element = this.mischiefTarget;
        const originalText = element.innerText;
        
        if (originalText.length < 3) return; // too short = boring
        
        element.dataset.gremlinTargeted = 'true';
        
        // shuffle all the letters randomly (big brain algorithm)
        const jumbledText = originalText.split('').sort(() => 0.5 - Math.random()).join('');
        element.innerText = jumbledText;
        
        // effects n stuff
        this.createConfetti();
        this.screenShake();
        this.currentScale = 1.2;
        this.updatePosition();
        
        // fix it after 5 sec
        setTimeout(() => {
            element.innerText = originalText;
            element.dataset.gremlinTargeted = 'false';
            this.currentScale = 1;
            this.updatePosition();
        }, 5000);
    }

    // SPIN THE ELEMENT 🌀 this one is FIRE
    performSpinElement() {
        const el = this.mischiefTarget;
        el.dataset.gremlinTargeted = 'true';
        const original = el.style.transform || '';
        const originalTransition = el.style.transition || '';
        el.style.transition = 'transform 1.5s ease-in-out';
        el.style.transform = 'rotate(720deg)'; // 2 full rotations lets gooo
        this.createConfetti();
        this.currentScale = 1.2;
        this.updatePosition();
        setTimeout(() => {
            el.style.transform = original; // put it back
            el.style.transition = originalTransition;
            el.dataset.gremlinTargeted = 'false';
            this.currentScale = 1;
            this.updatePosition();
        }, 1800);
    }

    // click buttons for the lolz (but not too much)
    performButtonClick() {
        const el = this.mischiefTarget;
        el.dataset.gremlinTargeted = 'true';
        this.createConfetti();
        this.screenShake();
        this.currentScale = 1.2;
        this.updatePosition();
        try { el.click(); } catch (e) {} // try to click, if it breaks whatever
        setTimeout(() => {
            el.dataset.gremlinTargeted = 'false';
            this.currentScale = 1;
            this.updatePosition();
        }, 800);
    }

    // COMIC SANS THE TEXT 💀💀💀 ultimate troll
    performFontChaos() {
        const el = this.mischiefTarget;
        el.dataset.gremlinTargeted = 'true';
        const original = el.style.fontFamily || '';
        const originalLS = el.style.letterSpacing || '';
        el.style.fontFamily = '"Comic Sans MS", cursive, sans-serif'; // the best font fr fr
        el.style.letterSpacing = (Math.random() * 4 - 2) + 'px'; // random spacing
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

    // CONFETTI EXPLOSION 🎉🎉🎉 straight bussin
    createConfetti() {
        const startX = this.x + 16;
        const startY = this.y + 16;
        
        // spawn 20 confetti particles
        for (let i = 0; i < 20; i++) {
            const confetti = document.createElement('div');
            const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3']; // rainbow colors fr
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
            
            // physics stuff (idk how this works but it looks cool)
            const angle = Math.random() * Math.PI * 2; // random direction
            const velocity = 80 + Math.random() * 120; // speed
            const gravity = 0.8; // makes it fall
            let vx = Math.cos(angle) * velocity; // x velocity
            let vy = Math.sin(angle) * velocity; // y velocity
            let x = startX;
            let y = startY;
            
            // animate the confetti particle
            const animateConfetti = () => {
                x += vx * 0.02; // move x
                y += vy * 0.02; // move y
                vy += gravity; // gravity go down
                confetti.style.left = x + 'px';
                confetti.style.top = y + 'px';
                const distance = y - startY;
                confetti.style.opacity = Math.max(0, 1 - distance / 300); // fade out
                
                // keep animating until off screen
                if (y < window.innerHeight + 50 && confetti.parentNode) {
                    requestAnimationFrame(animateConfetti);
                } else {
                    if (confetti.parentNode) confetti.remove(); // clean up
                }
            };
            requestAnimationFrame(animateConfetti);
        }
    }
    
    // SCREEN SHAKE 📳 but not too much or people get annoyed lol
    screenShake() {
        if (lastShakeTime && (Date.now() - lastShakeTime < 2000)) return; // cooldown
        lastShakeTime = Date.now();
        document.body.style.animation = 'shake 0.5s ease-in-out'; // shake shake shake
        setTimeout(() => {
            document.body.style.animation = ''; // stop shaking
        }, 500);
    }

    // leave a trail behind the gremlin (looks sick)
    createTrail() {
        const trail = document.createElement('div');
        const color = this.variant.body || '#6f4caf'; // match gremlin color
        trail.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: ${color};
            left: ${this.x + 12}px;
            top: ${this.y + 12}px;
            z-index: 99998;
            pointer-events: none;
            border-radius: 50%;
            opacity: 0.5;
        `;
        document.body.appendChild(trail);
        
        // fade out the trail
        setTimeout(() => {
            trail.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
            trail.style.opacity = '0';
            trail.style.transform = 'scale(0.5)';
            setTimeout(() => {
                if (trail.parentNode) trail.remove(); // delete it
            }, 1000);
        }, 50);
    }
    
    // check if gremlins are close enough to FIGHT ⚔️
    checkForBattles() {
        for (let other of gremlins) {
            if (other === this) continue; // dont fight yourself lol
            if (other.battleCooldown > 0) continue; // already fighting someone else
            
            // calculate distance
            const dx = other.x - this.x;
            const dy = other.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy); // pythagoras or whatever
            
            if (distance < 50) { // increased range so they fight more
                this.startBattle(other);
                break; // only fight one at a time
            }
        }
    }
    
    // GREMLIN BATTLE 💥💥💥 THIS IS EPIC
    startBattle(other) {
        console.log('🔥 BATTLE STARTED! 🔥'); // debug so we know its happening
        
        this.battleCooldown = 5000; // dont spam battles
        other.battleCooldown = 5000;
        
        const originalState1 = this.state; // remember what we were doing
        const originalState2 = other.state;
        
        // both stop moving
        this.state = 'idle';
        other.state = 'idle';
        this.applyAnimationClass('idle');
        other.applyAnimationClass('idle');
        
        playSound('battle'); // BOOM sound
        
        // SHAKE THE WHOLE SCREEN (battles are serious business)
        if (!lastShakeTime || (Date.now() - lastShakeTime > 1000)) {
            document.body.style.animation = 'shake 0.5s ease-in-out';
            lastShakeTime = Date.now();
            setTimeout(() => {
                document.body.style.animation = '';
            }, 500);
        }
        
        // find the spot between them
        const midX = (this.x + other.x) / 2 + 16;
        const midY = (this.y + other.y) / 2 + 16;
        
        // MASSIVE EXPLOSION 💥💥💥 (made it HUGE so you cant miss it)
        const explosion = document.createElement('div');
        explosion.style.cssText = `
            position: fixed;
            width: 120px;
            height: 120px;
            background: radial-gradient(circle, #ffff00 0%, #ff4400 40%, #ff0000 70%, transparent 100%);
            left: ${midX - 60}px;
            top: ${midY - 60}px;
            z-index: 100000;
            pointer-events: none;
            border-radius: 50%;
            animation: battleExplosion 0.8s ease-out;
            box-shadow: 0 0 40px #ff8800, 0 0 80px #ff4400;
        `;
        document.body.appendChild(explosion);
        setTimeout(() => { if (explosion.parentNode) explosion.remove(); }, 800); // clean up
        
        // SPARKS FLYING EVERYWHERE ✨✨✨
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const spark = document.createElement('div');
                spark.style.cssText = `
                    position: fixed;
                    width: 8px;
                    height: 8px;
                    background: ${i % 2 === 0 ? '#ffff00' : '#ff6600'}; // yellow and orange
                    left: ${midX + (Math.random() * 40 - 20)}px;
                    top: ${midY + (Math.random() * 40 - 20)}px;
                    z-index: 100001;
                    pointer-events: none;
                    border-radius: 50%;
                    box-shadow: 0 0 8px ${i % 2 === 0 ? '#ffff00' : '#ff6600'};
                `;
                document.body.appendChild(spark);
                
                setTimeout(() => {
                    if (spark.parentNode) spark.remove(); // bye bye spark
                }, 300);
            }, i * 50); // stagger them
        }
        
        // make both gremlins BIGGER and add red glow during battle
        this.currentScale = 1.6; // even bigger
        other.currentScale = 1.6;
        this.div.style.filter = 'drop-shadow(0 0 10px #ff0000) brightness(1.3)'; // red glow
        other.div.style.filter = 'drop-shadow(0 0 10px #ff0000) brightness(1.3)';
        this.updatePosition();
        other.updatePosition();
        
        // shake the gremlins around VIOLENTLY (looks like they fighting fr)
        const shakeCount = 10; // more shakes
        for (let i = 0; i < shakeCount; i++) {
            setTimeout(() => {
                this.x += (Math.random() - 0.5) * 15; // bigger movements
                this.y += (Math.random() - 0.5) * 15;
                other.x += (Math.random() - 0.5) * 15;
                other.y += (Math.random() - 0.5) * 15;
                
                // flash them different colors during battle
                if (i % 2 === 0) {
                    this.div.style.filter = 'drop-shadow(0 0 15px #ff0000) brightness(1.5)';
                    other.div.style.filter = 'drop-shadow(0 0 15px #ffff00) brightness(1.5)';
                } else {
                    this.div.style.filter = 'drop-shadow(0 0 15px #ffff00) brightness(1.5)';
                    other.div.style.filter = 'drop-shadow(0 0 15px #ff0000) brightness(1.5)';
                }
                
                this.updatePosition();
                other.updatePosition();
            }, i * 80); // faster shaking
        }
        
        // after battle, go back to normal
        setTimeout(() => {
            this.currentScale = 1; // normal size
            other.currentScale = 1;
            this.div.style.filter = ''; // remove effects
            other.div.style.filter = '';
            this.updatePosition();
            other.updatePosition();
            
            setTimeout(() => {
                this.state = originalState1; // go back to what we were doing
                other.state = originalState2;
            }, 200);
        }, 1200); // longer battle duration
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

// ═══════════════════════════════════════════════════════
// GLOBAL VARIABLES (basically all the important stuff)
// ═══════════════════════════════════════════════════════
let gremlins = []; // array of all the gremlins
let animationId = null; // for requestAnimationFrame
let lastTime = 0; // timing stuff
let currentTheme = 'halloween'; // halloween mode activated 🎃
let lastShakeTime = 0; // so we dont shake too much
let savedScrollPosition = { x: 0, y: 0 }; // remember where page was
let reproductionTimer = 0; // for making babies lol
let maxGremlins = 12; // dont make too many or it lags
let reproductionInterval = 15000; // 15 seconds between births

let audioContext = null; // for sounds
let audioInitialized = false; // track if we tried to init audio

function initAudio() {
    if (!audioContext && !audioInitialized) {
        try {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            audioInitialized = true;
            // dont log anything, just silently create it
        } catch (e) {
            // browser blocked audio completely
            audioInitialized = true; // dont keep trying
        }
    }
    // try to resume if suspended (this is safe and wont throw errors)
    if (audioContext && audioContext.state === 'suspended') {
        audioContext.resume().catch(e => {}); // silently fail if not allowed yet
    }
}

// SOUND EFFECTS 🔊 (these are procedurally generated no mp3s needed)
function playSound(type) {
    try {
        if (!audioContext) {
            initAudio(); // setup audio if not ready
        }
        
        // if audio still not ready, just bail silently (browser blocked it)
        if (!audioContext) {
            return; // no sound for you (browser security thing)
        }
        
        // try to resume if suspended (user gesture should allow this now)
        if (audioContext.state === 'suspended') {
            audioContext.resume().then(() => {
                // successfully resumed, now play the sound
                playSound(type); // try again now that its resumed
            }).catch(() => {
                // still cant resume, just skip sound
            });
            return;
        }
        
        // audio is ready, play the sound!
        actuallyPlaySound(type);
    } catch (e) {
        // silently fail, audio just wont work
    }
}

// the actual sound generation code (separated so we can call it after resuming)
function actuallyPlaySound(type) {
    try {
        if (!audioContext || audioContext.state !== 'running') return;
        
        // make the oscillator (wave generator)
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        gainNode.gain.value = 0.15; // volume (not too loud)
        
        if (type === 'giggle') {
            oscillator.frequency.value = 800;
            oscillator.type = 'sine';
            oscillator.start();
            setTimeout(() => {
                oscillator.frequency.value = 1000;
            }, 50);
            setTimeout(() => {
                oscillator.frequency.value = 900;
            }, 100);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
            oscillator.stop(audioContext.currentTime + 0.25);
        } else if (type === 'pop') {
            oscillator.frequency.value = 600;
            oscillator.type = 'square';
            oscillator.start();
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            oscillator.stop(audioContext.currentTime + 0.15);
        } else if (type === 'birth') {
            oscillator.frequency.value = 400;
            oscillator.type = 'sine';
            oscillator.start();
            oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.2);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            oscillator.stop(audioContext.currentTime + 0.35);
        } else if (type === 'battle') {
            oscillator.frequency.value = 200;
            oscillator.type = 'sawtooth';
            oscillator.start();
            oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.3);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            oscillator.stop(audioContext.currentTime + 0.35);
        }
    } catch (e) {
        // silently fail
    }
}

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
    
    // dont init audio here - wait until first sound plays (browser security)
    savedScrollPosition = { x: window.scrollX, y: window.scrollY };
    
    for (let i = 0; i < 6; i++) {
        gremlins.push(new Gremlin());
    }
    
    startAnimationLoop();
    
    console.log('Gremlins unleashed! 👾');
    console.log('(Audio will start when gremlins do mischief - browser security thing)');
}

function startAnimationLoop() {
    if (animationId) return;
    
    function animate(currentTime) {
        const deltaTime = currentTime - lastTime;
        lastTime = currentTime;
        
        gremlins.forEach(gremlin => {
            gremlin.update(deltaTime);
        });
        
        reproductionTimer += deltaTime;
        if (reproductionTimer >= reproductionInterval && gremlins.length < maxGremlins) {
            reproduceGremlin();
            reproductionTimer = 0;
        }
        
        animationId = requestAnimationFrame(animate);
    }
    
    lastTime = performance.now();
    animationId = requestAnimationFrame(animate);
}

function reproduceGremlin() {
    if (gremlins.length >= maxGremlins) return;
    
    const parent = gremlins[Math.floor(Math.random() * gremlins.length)];
    if (!parent) return;
    
    const baby = new Gremlin();
    baby.x = parent.x + (Math.random() * 60 - 30);
    baby.y = parent.y + (Math.random() * 60 - 30);
    baby.x = Math.max(0, Math.min(baby.x, window.innerWidth - 32));
    baby.y = Math.max(0, Math.min(baby.y, window.innerHeight - 32));
    baby.updatePosition();
    
    createBirthEffect(baby.x, baby.y);
    gremlins.push(baby);
    playSound('birth');
    console.log(`New gremlin born! Total: ${gremlins.length}`);
}

function createBirthEffect(x, y) {
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        const color = '#ffd700';
        particle.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: ${color};
            left: ${x + 16}px;
            top: ${y + 16}px;
            z-index: 100001;
            pointer-events: none;
            border-radius: 50%;
            box-shadow: 0 0 4px ${color};
        `;
        document.body.appendChild(particle);
        
        const angle = (i / 30) * Math.PI * 2;
        const velocity = 100 + Math.random() * 50;
        let vx = Math.cos(angle) * velocity;
        let vy = Math.sin(angle) * velocity;
        let px = x + 16;
        let py = y + 16;
        
        const animateParticle = () => {
            px += vx * 0.02;
            py += vy * 0.02;
            particle.style.left = px + 'px';
            particle.style.top = py + 'px';
            particle.style.opacity = Math.max(0, particle.style.opacity ? parseFloat(particle.style.opacity) - 0.02 : 1);
            
            if (parseFloat(particle.style.opacity) > 0 && particle.parentNode) {
                requestAnimationFrame(animateParticle);
            } else {
                if (particle.parentNode) particle.remove();
            }
        };
        requestAnimationFrame(animateParticle);
    }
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
