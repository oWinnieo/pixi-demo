const BasicCircle = ({
  color,
  x,
  y,
  r,
  id,
  onClick
}) => {
  const circle = new PIXI.Graphics();
  circle.id = id; // 为每个圆圈设置唯一 id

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

const c1 = BasicCircle({
        color: '68ce2d',
        x: positionTiaosepan.x + 380,
        y: positionTiaosepan.y + 100,
        r,
        id: 'green',
        onClick: circleClicked 
    })
    const c2 = BasicCircle({
            color: '247dfd',
            x: positionTiaosepan.x + 200,
            y: positionTiaosepan.y + 150,
            r,
            id: 'blue',
            onClick: circleClicked
        })
        const c3 = BasicCircle({
            color: 'fdeb25',
            x: positionTiaosepan.x + 180,
            y: positionTiaosepan.y + 320,
            r,
            id: 'yellow',
            onClick: circleClicked
        })

        containerTiaosepan.addClild(c1, c2, c3)