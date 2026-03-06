import gsap from 'gsap';
function animateFlipMoveZoom (container, options = {}) {
    const {
        scale = 1, // wtest 1.5,
        duration = 1,
        posX = 0, // -1550,
        posY = 0, // -900,
        ease = 'power2.out',
        onComplete = () => {}
    } = options

    // container.pivot.set(container.width / 2, container.height / 2)
    gsap.to(container.scale, {
        duration,
        x: scale,
        y: scale,
        ease
    })
    gsap.to(container, {
        duration,
        // x: container.x + posX,
        x: posX,
        // y: container.y + posY,
        y: posY,
        // x: container.scale.x * 1.2,
        ease,
        onComplete
    })
}

function animateOut (container, options = {}) {
    const {
        delta1 = 0,
        delta2 = 0,
        direction = 'x',
        ease = 'power2.out',
        onComplete = () => {}
    } = options
    const timeline = gsap.timeline();
    let opt1, opt2
    if (direction === 'x') {
        opt1 = {
            duration: .2,
            x: container.x + delta1,
            ease
        }
        opt2 = {
            duration: .5,
            x: container.x + delta2,
            ease,
            onComplete
        }
    } else {
        opt1 = {
            duration: .2,
            y: container.y + delta1,
            ease
        }
        opt2 = {
            duration: .5,
            y: container.y + delta2,
            ease,
            onComplete
        }
    }
    timeline.to(container, opt1).to(container, opt2)
}

function animateIn (container, options = {}) {
    const {
        delta = 0, // -1550,
        direction,
        ease = 'power2.out',
        onComplete = () => {}
    } = options
    const timeline = gsap.timeline();
    let opt
    if (direction === 'x') {
        opt = {
            duration: .2,
            x: container.x + delta,
            ease
        }
    } else {
        opt = {
            duration: .2,
            y: container.y + delta,
            ease
        }
    }
    timeline.to(container, opt)
}

function animateListening (container, options = {}) {
    container.pivot.set(300, 300)
    container.scale.set(1)
    container.alpha = 1
    container.position.set(300, 300)
    gsap.to(container.scale, {
        x: 1.5,
        y: 1.5,
        duration: 10.2,
        ease: 'power2.out',
    });

    gsap.to(container, {
        alpha: 0,
        delay: 0.8,
        duration: 10.8,
        ease: 'sine.inOut',
    });

}

function zoomTo({ container, targetX, targetY, zoom = 2, app }) {
    // 获取画布中心点
    const centerX = app.view.width / 2;
    const centerY = app.view.height / 2;

    // 设置缩放
    container.scale.set(zoom);

    // 计算偏移，让目标点在缩放后出现在中心
    container.x = centerX - targetX * zoom;
    container.y = centerY - targetY * zoom;
}


function zoomToAnimated({ container, targetX, targetY, zoom = 2, app, duration = 1, onComplete }) {
    const centerX = app.view.width / 2;
    const centerY = app.view.height / 2;

    const targetScale = zoom;
    const targetPosX = centerX - targetX * zoom;
    const targetPosY = centerY - targetY * zoom;

    gsap.to(container.scale, { x: targetScale, y: targetScale, duration, onComplete });
    gsap.to(container, { x: targetPosX, y: targetPosY, duration });
}

export {
    animateFlipMoveZoom,
    animateOut,
    animateIn,
    animateListening,
    zoomTo,
    zoomToAnimated
}