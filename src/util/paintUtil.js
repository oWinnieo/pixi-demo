import * as PIXI from 'pixi.js';
function calculatePaintedArea_backup({ app, drawingLayer, renderTexture }) {
    // 渲染到离屏纹理
    app.renderer.render(drawingLayer, { renderTexture });

    // 使用 PIXI 的 extract 工具获取 Canvas
    const canvas = app.renderer.extract.canvas(renderTexture);
    const ctx = canvas.getContext('2d');

    // 获取像素数据
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    let paintedPixels = 0;

    // 分析像素（蓝色像素表示已涂抹）
    for (let i = 0; i < data.length; i += 4) {
        // 检查是否为蓝色像素且不透明
        if (data[i] < 50 && data[i+1] < 50 && data[i+2] > 200 && data[i+3] > 100) {
            paintedPixels++;
        }
    }
    return paintedPixels
}

function calculateTotalArea_backup({ app, shape, renderTexture }) {
        // 渲染mask到离屏纹理
        app.renderer.render(shape, { renderTexture });
        
        // 转换为Canvas进行像素分析
        const canvas = document.createElement('canvas');
        canvas.width = renderTexture.width;
        canvas.height = renderTexture.height;
        const ctx = canvas.getContext('2d');
        
        // 绘制mask到Canvas
        // ctx.drawImage(renderTexture.texture.source, 0, 0);
        // // 修复：使用 extract.canvas() 获取纹理内容
        const textureCanvas = app.renderer.extract.canvas(renderTexture);
        ctx.drawImage(textureCanvas, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        let validPixels = 0;
        for (let i = 0; i < data.length; i += 4) {
            // 假设mask为黑色填充（RGB接近0,0,0）
            const isMaskPixel = data[i] < 50 && data[i+1] < 50 && data[i+2] < 50 && data[i+3] > 100;
            if (isMaskPixel) {
                validPixels++;
            }
        }
        
        return validPixels;
}

export function calculateTotalArea({ app, shape, renderTexture }) {
    app.renderer.render(shape, { renderTexture });

    const canvas = document.createElement('canvas');
    canvas.width = renderTexture.width;
    canvas.height = renderTexture.height;
    const ctx = canvas.getContext('2d');

    const textureCanvas = app.renderer.extract.canvas(renderTexture);
    ctx.drawImage(textureCanvas, 0, 0);

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    let validPixels = 0;
    for (let i = 0; i < data.length; i += 4) {
        const isMaskPixel = data[i] < 50 && data[i+1] < 50 && data[i+2] < 50 && data[i+3] > 100;
        if (isMaskPixel) {
            validPixels++;
        }
    }

    return validPixels;
}

export function calculatePaintedArea({ app, drawingLayer, renderTexture, color }) {
    app.renderer.render(drawingLayer, { renderTexture });

    const canvas = app.renderer.extract.canvas(renderTexture);
    const ctx = canvas.getContext('2d');

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    let paintedPixels = 0;

    const r = (color >> 16) & 0xFF;
    const g = (color >> 8) & 0xFF;
    const b = color & 0xFF;

    for (let i = 0; i < data.length; i += 4) {
        const isColorMatch =
            Math.abs(data[i] - r) < 30 &&
            Math.abs(data[i + 1] - g) < 30 &&
            Math.abs(data[i + 2] - b) < 30 &&
            data[i + 3] > 100;

        if (isColorMatch) {
            paintedPixels++;
        }
    }

    return paintedPixels;
}

export const drawPart2 = ({ app, color, drawingLayer, callback }) => {
    let isDrawing = false;
    let lastPos = null;

    drawingLayer.lineStyle({
        width: 200,
        color,
        cap: PIXI.LINE_CAP.ROUND
    });

    app.stage.interactive = true;

    app.stage.on('pointerdown', (event) => {
        isDrawing = true;
        const pos = event.data.getLocalPosition(drawingLayer);
        lastPos = pos;
    });

    app.stage.on('pointerup', () => {
        isDrawing = false;
        lastPos = null;
    });

    app.stage.on('pointerupoutside', () => {
        isDrawing = false;
        lastPos = null;
    });

    app.stage.on('pointermove', (event) => {
        if (!isDrawing || !lastPos) return;

        const pos = event.data.getLocalPosition(drawingLayer);
        drawingLayer.moveTo(lastPos.x, lastPos.y);
        drawingLayer.lineTo(pos.x, pos.y);
        lastPos = pos;

        callback?.();
    });
}