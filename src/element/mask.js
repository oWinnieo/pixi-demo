import * as PIXI from 'pixi.js';

const Mask = ({ app }) => {
    const overlay = new PIXI.Graphics();

    // 设置填充颜色：黑色（0x000000），透明度 0.5
    overlay.beginFill(0x000000, 0.5);
    // 绘制矩形，尺寸与画布一致
    overlay.drawRect(-app.screen.width, -app.screen.height, app.screen.width * 3, app.screen.height * 3);
    // 结束填充
    overlay.endFill();
    // 添加到舞台
    // app.stage.addChild(overlay);
    // overlay.width *= 2
    // overlay.height *= 2
    return overlay
}

export {
    Mask
}