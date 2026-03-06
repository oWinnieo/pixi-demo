import * as PIXI from 'pixi.js';
import * as marchingSquares from 'marchingsquares';

async function getSpriteContour_backup(sprite, alphaThreshold = 20) {
  return new Promise((resolve, reject) => {
    try {
      const baseTexture = sprite.texture.baseTexture;
      const resource = baseTexture.resource;
      const image = resource.source; // 图片元素

      if (!image || !image.width || !image.height) {
        reject(new Error('图片资源未加载或无效'));
        return;
      }

      // 创建离屏 canvas 获取像素数据
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(image, 0, 0);

      const imgData = ctx.getImageData(0, 0, image.width, image.height).data;

      // 构造 alpha 二值矩阵
      const alphaMatrix = [];
      for (let y = 0; y < image.height; y++) {
        const row = [];
        for (let x = 0; x < image.width; x++) {
          const alpha = imgData[(y * image.width + x) * 4 + 3];
          row.push(alpha > alphaThreshold ? 1 : 0);
        }
        alphaMatrix.push(row);
      }

      // 用 marchingSquares 计算轮廓，threshold用0.5，返回的是点数组的数组
      const contours = marchingSquares.isoContours(alphaMatrix, 0.5);

      resolve(contours);
    } catch (error) {
      reject(error);
    }
  });
}

async function getSpriteContour(sprite, alphaThreshold = 20, edgeMargin = 1) {
  return new Promise((resolve, reject) => {
    try {
      const baseTexture = sprite.texture.baseTexture;
      const resource = baseTexture.resource;
      const image = resource.source;

      if (!image || !image.width || !image.height) {
        reject(new Error('图片资源未加载或无效'));
        return;
      }

      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(image, 0, 0);

      const imgData = ctx.getImageData(0, 0, image.width, image.height).data;

      const alphaMatrix = [];
      for (let y = 0; y < image.height; y++) {
        const row = [];
        for (let x = 0; x < image.width; x++) {
          const alpha = imgData[(y * image.width + x) * 4 + 3];
          row.push(alpha > alphaThreshold ? 1 : 0);
        }
        alphaMatrix.push(row);
      }

      // 获取所有轮廓
      const rawContours = marchingSquares.isoContours(alphaMatrix, 0.5);

      // 排除贴近边缘的轮廓
      const filteredContours = rawContours.filter(path =>
        !path.some(([x, y]) =>
          x <= edgeMargin ||
          y <= edgeMargin ||
          x >= image.width - 1 - edgeMargin ||
          y >= image.height - 1 - edgeMargin
        )
      );

      resolve(filteredContours);
    } catch (error) {
      reject(error);
    }
  });
}

// ~~~~~~~~~~~~~~~~~~~~
// async function getContourAndDraw({ app, sprite, x=0, y=0, color = '0xff0000' }) {
//     const contours = await getSpriteContour(sprite);
//     console.log('轮廓点:', contours);

//     const graphics = new PIXI.Graphics();
//     graphics.lineStyle(20, color);

//     contours.forEach(path => {
//         graphics.moveTo(path[0][0], path[0][1]);
//         for (let i = 1; i < path.length; i++) {
//         graphics.lineTo(path[i][0], path[i][1]);
//         }
//     });

//     graphics.position.set(x, y);

//     console.log('graphics', graphics)
//     return graphics
// }





/**
 * 提取 sprite 的非透明部分轮廓图形
 * @param {Object} options
 * @param {PIXI.Application} options.app - PIXI app 实例
 * @param {PIXI.Sprite} options.sprite - 要处理的 sprite
 * @param {number} [options.x=0] - 放置 x 坐标
 * @param {number} [options.y=0] - 放置 y 坐标
 * @param {number} [options.color=0xff0000] - 边框颜色
 * @returns {Promise<{ maskGraphics: PIXI.Graphics, outlineGraphics: PIXI.Graphics }>}
 */
async function getContourGraphics({ app, sprite, x = 0, y = 0, color = 0xff0000 }) {
  return new Promise(async (resolve, reject) => {
    const contours = await getSpriteContour(sprite); // 用 marchingSquares 获取非透明区域轮廓

    const maskGraphics = new PIXI.Graphics();
    const outlineGraphics = new PIXI.Graphics();

    maskGraphics.beginFill(0x000000); // 颜色无关，仅用于 mask
    outlineGraphics.lineStyle(20, color);

    contours.forEach(path => {
      if (path.length < 2) return;

      // 填充区域
      maskGraphics.moveTo(path[0][0], path[0][1]);
      for (let i = 1; i < path.length; i++) {
        maskGraphics.lineTo(path[i][0], path[i][1]);
      }
      maskGraphics.closePath();

      // 轮廓线
      outlineGraphics.moveTo(path[0][0], path[0][1]);
      for (let i = 1; i < path.length; i++) {
        outlineGraphics.lineTo(path[i][0], path[i][1]);
      }
      outlineGraphics.closePath();
    });

    maskGraphics.endFill();

    // 设置位置
    maskGraphics.position.set(x, y);
    outlineGraphics.position.set(x, y);
    resolve({ maskGraphics, outlineGraphics, contours })
    // return ;
  })
  
}

async function drawAnimation_backup ({ app, sprite, x = 0, y = 0, color = 0xff0000, speed = 2 }) {
    // const contours = await getSpriteContour(sprite);
    const contours = sprite
    const graphics = new PIXI.Graphics();
    graphics.position.set(x, y);
    app.stage.addChild(graphics);

    let allPoints = [];

    // 将多个 path 的点拼成一条大路径（你也可以只处理第一个轮廓）
    contours.forEach(path => {
        allPoints.push(...path);
    });

    let index = 0;
    graphics.lineStyle(3, color);
    graphics.moveTo(allPoints[0][0], allPoints[0][1]);

    const drawTicker = new PIXI.Ticker();
    drawTicker.add(() => {
        for (let i = 0; i < speed && index < allPoints.length; i++, index++) {
            const [x, y] = allPoints[index];
            graphics.lineTo(x, y);
        }
        if (index >= allPoints.length) {
            drawTicker.stop();
            drawTicker.destroy();
        }
    });
    drawTicker.start();

    return graphics;
}



// async function drawAnimation ({
//   app,
//   sprite,
//   color = 0xff0000,
//   lineWidth = 3,
//   speed = 2,
//   isClosed = true,
//   x = 0,
//   y = 0
// }) {


async function onTextureReady({ app, sprite, x, y, color }) {
  return new Promise((resolve, reject) => {
    let res
    if (!sprite.texture.baseTexture.valid) {
        // 还没准备好，监听一次 update 事件
        sprite.texture.baseTexture.once('update', async () => {
            getContourGraphics({ app, sprite, x, y, color })
              .then((res) => {
                resolve(res)
                // return res ? res : null
              });
            
        });
    } else {
        getContourGraphics({ app, sprite, x, y, color })
          .then((res) => {
            resolve(res)
            // return res ? res : null
          });
        // app.stage.addChild('res2', res2);
    }
  })
}


export {
  onTextureReady,
  // drawAnimation
}