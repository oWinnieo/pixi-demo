import * as PIXI from 'pixi.js';

const drawBasicRect = ({
  color,
  border,
  borderWidth,
  borderNum,
  x,
  y,
  width,
  height,
  radius,
}) => {
  const rectangle = new PIXI.Graphics();

  // 线条样式：线宽 4 像素，黑色边框
  rectangle.lineStyle(borderWidth, border, borderNum);

  // 填充颜色：白色填充（0xFFFFFF）
  rectangle.beginFill(color);

  // 画矩形：x, y, 宽, 高
  rectangle.drawRoundedRect(x, y, width, height, radius);

  // 结束填充
  rectangle.endFill();
  // rectangle.width = 1600
  // rectangle.height = 1000
  // rectangle.x = 0;
  // rectangle.y = 0;
  console.log('rectangle', rectangle)
  // app.stage.addChild(rectangle);
  return rectangle
}

const whilePanel = () => {
  return drawBasicRect({
    color: '0xFFFFFF',
    border: '0x000000',
    borderWidth: 2,
    borderNum: 1,
    x: 500,
    y: 100,
    width: 1600,
    height: 1000,
    radius: 0
  })
}

const brownSling = ({
  x,
  y
}) => {
  return drawBasicRect({
    color: '0x9f7a68',
    border: '0x000000',
    borderWidth: 0,
    borderNum: 0,
    x: x ? x : 1200,
    y: y ? y : -20,
    width: 32,
    height: 160,
    radius: 16
  })
}

const BasicCircle = ({
  color,
  x,
  y,
  r,
  id,
  onClick
}) => {
  const circle = new PIXI.Graphics();

  // 开始填充颜色（#fa0 是 #ffaa00 的缩写）
  circle.beginFill(color);

  // 画一个圆圈：中心点(400, 300)，半径50
  circle.drawCircle(x, y, r);

  // 结束填充
  circle.endFill();

  circle.interactive = true;
  circle.buttonMode = true; // 鼠标悬停变成小手光标
  let hasBorder = false
  circle.on('pointertap', () => {
    onClick?.(id, circle)

    // 可加其他逻辑，例如变色、缩放、发光等
    // 切换边框状态
    if (hasBorder) {
      // 移除边框：重新绘制不带边框的圆形
      // circle.clear();
      // circle.beginFill(color);
      // circle.drawCircle(x, y, r);
      // circle.endFill();
    } else {
      // 添加边框：先绘制边框，再绘制内部
      circle.clear();
      
      // 绘制边框（4px宽，白色）
      circle.lineStyle(4, 0x000000, .5);
      circle.drawCircle(x, y, r);
      
      // 绘制内部填充
      circle.beginFill(color);
      circle.drawCircle(x, y, r - 4); // 稍微缩小内部圆形，避免边框覆盖
      circle.endFill();
    }
    
    hasBorder = !hasBorder; // 更新状态
  });

  // 添加到舞台
  
  return circle
}



export {
  BasicCircle,
  drawBasicRect,
  whilePanel,
  brownSling,
}