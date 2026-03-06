import * as PIXI from 'pixi.js';
let pSprite = PIXI.Sprite
const BasicEl = ({
    app,
    el,
    width,
    height,
    x,
    y,
    onCreateComplete,
    selfCenter,
    alpha
}) => {
    const bgElement = pSprite.from(el);
    bgElement.width = width ? width : bgElement.width;
    bgElement.height = height ? height : bgElement.height;
    
    bgElement.x = x;
    bgElement.y = y;
    if (alpha) {
        bgElement.alpha = alpha
    }
    if (selfCenter) {
        bgElement.x = x - bgElement.width / 2
        bgElement.y = y - bgElement.height / 2
    }
    if (onCreateComplete) {
        onCreateComplete(bgElement)
    }
    // app.stage.addChild(bgElement);
    return bgElement
}



export {
    // bgEl,
    BasicEl
}