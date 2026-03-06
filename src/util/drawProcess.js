import * as PIXI from 'pixi.js';
import { calculateTotalArea, calculatePaintedArea, drawPart2 } from './paintUtil'

const contourArr2contourObj = (arr, x, y) => {
    return [
        arr[0] + x,
        arr[1] + y
    ]
}

function drawWithBrush ({
    app,
    contours,
    color,
    lineWidth,
    speed,
    x,
    y,
    onDrawOK
}) {
    const contoursForDraw = contours.map(arr => contourArr2contourObj(arr, x, y))

    // 创建Graphics对象
    const outline = new PIXI.Graphics();
    app.stage.addChild(outline);

    // 动画参数
    let currentPoint = 0;
    let animationSpeed = speed; // 每帧绘制的点数
    let isAnimating = true;

    // 动画循环
    app.ticker.add(() => {
        if (!isAnimating) return;
        
        // 清除之前的绘制
        outline.clear();
        outline.lineStyle(lineWidth, color, 1);
        
        // 绘制已完成的路径
        if (currentPoint > 0) {
            outline.moveTo(contoursForDraw[0][0], contoursForDraw[0][1]);
            
            for (let i = 1; i < currentPoint; i++) {
                outline.lineTo(contoursForDraw[i][0], contoursForDraw[i][1]);
            }
            
            // 如果完成一圈，闭合路径
            if (currentPoint >= contoursForDraw.length) {
                outline.lineTo(contoursForDraw[0][0], contoursForDraw[0][1]);
            }
        }
        
        // 更新当前绘制点
        currentPoint += animationSpeed;
        
        // 循环动画
        if (currentPoint >= contoursForDraw.length + 1) {
            // currentPoint = 0;
            isAnimating = false;
            onDrawOK?.(outline)
        }
    });
}

const areaDraw = async ({ app, shape, color, onSuccess, onProgress }) => {
    const drawingLayer = new PIXI.Graphics();
    app.stage.addChild(drawingLayer);
    
    // 创建离屏渲染目标（用于面积计算）
    const renderTexture = PIXI.RenderTexture.create({
        width: app.view.width,
        height: app.view.height
    });
    
    // 存储已绘制区域的像素数据
    let pixelData = null;
    // 总面积（椭圆区域）
    // const totalArea = Math.PI * 300 * 180; // 椭圆面积: π*a*b (600/2=300, 360/2=180)
    // 已涂抹面积
    let paintedArea = 0;
    // 计算不规则区域的总面积
    
    

    // 初始化时计算不规则区域的总面积
    
    let totalArea = calculateTotalArea({ app, shape, renderTexture });
    // wtest console.log(`不规则区域总面积: ${totalArea} 像素²`);
    // 面积更新阈值（避免频繁计算）
    const updateThreshold = 500; // 500ms更新一次
    let lastUpdateTime = 0;

    /* wtest compare */
    app.stage.addChild(shape);
    // console.log('shape', shape)
    /* /wtest compare */

    // 设置绘图图层的遮罩
    drawingLayer.mask = shape;

    drawPart2({
        app,
        color,
        drawingLayer,
        callback: () => {
            const now = Date.now();
            if (now - lastUpdateTime > updateThreshold) {
                paintedArea = calculatePaintedArea({
                    app,
                    drawingLayer,
                    renderTexture,
                    color
                });
                const percentage = (paintedArea / totalArea) * 100;

                lastUpdateTime = now;
                const tools = {
                    getPaintedArea: () => paintedArea,
                    getPercentage: () => (paintedArea / totalArea) * 100,
                    destroy: () => {
                        renderTexture.destroy();
                        // drawingLayer.destroy(); // 这层可以遮住黑色
                        app.stage.off('pointerdown');
                        app.stage.off('pointerup');
                        app.stage.off('pointerupoutside');
                        app.stage.off('pointermove');
                    },
                    clear: () => {
                        drawingLayer.clear();
                        drawingLayer.lineStyle({
                            width: 100,
                            color,
                            cap: PIXI.LINE_CAP.ROUND
                        });
                        paintedArea = 0;
                        onProgress?.(tools);
                    }
                }

                if (percentage >= 60) { // wtest backup 70/99
                    onSuccess?.({
                        paintedArea,
                        totalArea,
                        percentage,
                        ...tools
                    });
                }
                onProgress?.(tools)
            }
        }
    });
}

export {
    drawWithBrush,
    areaDraw
}

