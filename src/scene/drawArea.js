import * as PIXI from 'pixi.js';

import { SpineEl } from '@/element/spine'
import { Mask } from '@/element/mask'
import { Tiaosepan } from '@/element/tiaosepan'
import { BasicEl } from '@/element/basicEl'
import { onTextureReady } from '@/util/getSpriteContour'
import { drawWithBrush, areaDraw } from '@/util/drawProcess'
import { count } from '@/util/count'

import {
    animateFlipMoveZoom,
    animateOut,
    animateIn
} from '@/util/animation'
import { playSound } from '@/util/soundPlay';

let pContainer = PIXI.Container

function flipHorizontally(container, x, y, width, height) {
  if (!container || !container.width || !container.height) return;

  // 设置 pivot 到中心点（确保原地翻转）
  container.pivot.set(container.width / 2, container.height / 2);

//   // 如果还没设置位置，默认放中心点
//   if (container.x === 0 && container.y === 0) {
    container.x = x
    container.y = y
    // container.x = container.width / 2;
    // container.y = container.height / 2;
//   }
  container.width = width ? width : container.width
  container.height = height ? height : container.height

//   // 水平翻转
  container.scale.x *= -1;
  return container
}



const Draw = async ({
    app,
    Application,
    res,
    x,
    y,
    elPeople,
    wtestFunc, // wtest
    onBgZoom,
    onPaperOpen,
    onDrawComplete,
    onPaperClose,
}) => {
    let ifTapOK = false
    let ifPaintOK = false
    // playSound({ keyPath: 'tip.draw.0' })
    // playSound({ keyPath: 'tip.draw.1' })
    let elClose = null
    let elOK = null
    const elPaperOpen = SpineEl({
        app,
        res,
        id: 'spinePaper',
        animaName: 'paper_come',
        repeat: 1,
        scale: 1,
        x: 100,
        y: 1050
    })
    const elPaperClose = SpineEl({
        app,
        res,
        id: 'spinePaper',
        animaName: 'paper_go',
        repeat: 1,
        scale: 1,
        x: 100,
        y: 1050
    })
    /* Mask */
    const maskEl1 = Mask({ app })
    app.stage.addChild(maskEl1);
    const maskEl2 = Mask({ app })
    app.stage.addChild(maskEl2);
    /* /Mask */

    const rateData = {
        'blue': {
            wRate: 1.3,
            hRate: 1.03,
            xAdapt: -100,
            yAdapt: -10,
        },
        'yellow': {
            wRate: .86,
            hRate: .965,
            xAdapt: -100,
            yAdapt: -10,
        },
        'red': {
            wRate: .83,
            hRate: 1,
            xAdapt: -100,
            yAdapt: -10,
        }
    }
    const shapeData = {
        'green': {
            el: res.spriteGreen1,
            width: res.spriteGreen1.width, // wtest app.screen.width * .265,
            height: res.spriteGreen1.height, // wtest app.screen.height * .561,
            x: 820, // wtest 2230,
            y: 200, // wtest 800,
            color: '0x68ce2d'
        },
        'greenOverlay': {
            el: res.spriteGreen1Overlay,
            width: app.screen.width * .265,
            height: app.screen.height * .561,
            x: 820, // wtest 2230,
            y: 200, // wtest 800,
            // alpha: .5, // wtest backup for test
        },
        'blue': {
            el: res.spriteBlue1,
            width: app.screen.width * .686 * rateData.blue.wRate,
            height: app.screen.height * .876 * rateData.blue.hRate,
            x: 205 + rateData.blue.xAdapt, // wtest 2230,
            y: -38 + rateData.blue.yAdapt, // wtest 800,
            color: '0x247dfd'
        },
        'blueOverlay': {
            el: res.spriteBlue1Overlay,
            width: app.screen.width * .266 * rateData.blue.wRate,
            height: app.screen.height * .561 * rateData.blue.hRate,
            x: 920 + rateData.blue.xAdapt, // wtest 2230,
            y: 205 + rateData.blue.yAdapt, // wtest 800,
        },
        'yellow': {
            el: res.spriteYellow1,
            width: app.screen.width * .28 * rateData.yellow.wRate,
            height: app.screen.height * .6 * rateData.yellow.hRate,
            x: 860, // wtest 2230,
            y: 200, // wtest 800,
            color: '0xfdeb25'
        },
        'yellowOverlay': {
            el: res.spriteYellow1Overlay,
            width: app.screen.width * .275 * rateData.yellow.wRate,
            height: app.screen.height * .6 * rateData.yellow.hRate,
            x: 866, // wtest 2230,
            y: 196, // wtest 800,
        },
        'red': {
            el: res.spriteRed1,
            width: app.screen.width * .266 * rateData.red.wRate,
            height: app.screen.height * .566 * rateData.red.hRate,
            x: 920,
            y: 196,
            color: '0xeb3b2e'
        },
        'redOverlay': {
            el: res.spriteRed1Overlay,
            width: app.screen.width * .265 * rateData.red.wRate,
            height: app.screen.height * .561 * rateData.red.hRate,
            x: 920,
            y: 200,
        },
    }

    const drawOK = {
        // frog, fly, yellow animation file's x and y
        // can't be find out without the original files of spine in a short time,
        // so use image element
        'green': SpineEl({
            app,
            res,
            id: 'spineFrog',
            animaName: 'correct_frog_idle_1', // correct_frog_1 "frog_green_idle_1"
            repeat: -1,
            scale: 3.776,
            x: -4942,
            y: 1100
        }),
        // BasicEl(shapeData['green']),
        // BasicEl(shapeData['green']),
        'blue': BasicEl(shapeData['blue']),
        'yellow': BasicEl(shapeData['yellow']),
        'red': SpineEl({
            app,
            res,
            id: 'spineTree',
            animaName: "idle_hongpingguo_1",
            repeat: -1,
            scale: 6,
            x: 200, // 10, // wtest 600,
            y: 4350, // 10, // wtest  1100
        })
        
    }

    const drawClose = ({ id, colorCount }) => {
        switch (id) {
            case 'green':
                return SpineEl({
                    app,
                    res,
                    id: 'spineFrog',
                    animaName: "frog_born_1", // correct_frog_1 "frog_green_idle_1"
                    repeat: 1,
                    scale: 1.03,
                    x: -50,
                    y: 1070,
                    onAniPlayComplete: ({ self }) => {
                        console.log('colorCount green --->', colorCount)
                        onBgZoom({
                            id: 'green',
                            colorCount,
                            back2Paper
                        })
                    }
                    // play: 10
                })
            case 'blue':
                return SpineEl({
                    app,
                    res,
                    id: 'spineFlower',
                    animaName: 'correct_hua_2',
                    repeat: 1,
                    scale: 1,
                    x: 600,
                    y: 600,
                    onAniPlayComplete: ({ self }) => {
                        console.log('colorCount blue --->', colorCount)
                        onBgZoom({
                            id: 'blue',
                            colorCount,
                            back2Paper
                        })
                    }
                })
            case 'yellow':
                return SpineEl({
                    app,
                    res,
                    id: 'spineFlower',
                    animaName: 'correct_hua_1',
                    repeat: 1,
                    scale: 1,
                    x: 600,
                    y: 600,
                    onAniPlayComplete: ({ self }) => {
                        console.log('colorCount yellow --->', colorCount)
                        onBgZoom({
                            id: 'yellow',
                            colorCount,
                            back2Paper
                        })
                    }
                })
            case 'red':
                return SpineEl({
                    app,
                    res,
                    id: 'spineTree',
                    animaName: "pingguo_born_1", // 'idle_tree',
                    repeat: 1,
                    scale: 1.02,
                    x: 15,
                    y: 1085,
                    // play: 1
                    onAniPlayComplete: ({ self }) => {
                        console.log('colorCount red --->', colorCount)
                        onBgZoom({
                            id: 'red',
                            colorCount,
                            back2Paper
                        })
                    }
                })
                // return SpineEl({
                //     app,
                //     res,
                //     id: 'spineFrog',
                //     animaName: "pingguo_born_1", // correct_frog_1 "frog_green_idle_1"
                //     repeat: -1,
                //     scale: 1.03,
                //     x: -50,
                //     y: 1070,
                    
                //     // play: 10
                // })
        }
    }
    
    const containerDraw = new pContainer();
    const setPaperClose = () => {
        containerDraw.removeChild(elPaperOpen)
        containerDraw.addChild(elPaperClose)
        containerDraw.removeChild(maskEl1)
        containerDraw.removeChild(maskEl2)
    }
    const setPaperOpen = () => {
        containerDraw.addChild(maskEl1)
        containerDraw.addChild(elPaperOpen)
        containerDraw.addChild(maskEl2)
        animateFlipMoveZoom(containerSmallFlip, {
            scale: 1, // wtest 1.5,
            duration: 1, // wtest 1
            posX: 300, // wtest posX -1550,
            posY: 100, // wtest posY -900,
            ease: 'power2.out',
            onComplete: () => {
                app.stage.addChild(containerDraw);
                app.stage.addChild(containerSmallFlip)
                onPaperOpen?.()
            }
        })
    }
    const back2Paper = ({ id }) => {
        console.log('back2Paper')
        containerDraw.addChild(maskEl1)
        containerDraw.addChild(elPaperOpen)
        containerDraw.addChild(maskEl2)
        app.stage.removeChild(containerDraw);
        app.stage.addChild(containerDraw);
        app.stage.removeChild(containerSmallFlip)
        app.stage.addChild(containerSmallFlip)
        animateIn(containerSmallFlip, {
            delta: -2000,
            direction: 'x',
        })
        // setPaperOpen()
    }
    /* Tiaosepan */
    const elTiaosepan = Tiaosepan({app, res,
        onStartDraw: async (id, self, colorCount) => {
            ifTapOK = true
            // console.log('id', id, 'colorCount', colorCount)
            animateOut(containerSmallFlip, {
                delta1: -100,
                delta2: 2000,
                direction: 'x',
                onComplete: () => {}
            })
            maskEl2.visible = false
            const shape2Draw = {
                shape: BasicEl(shapeData[id]),
                overlay: BasicEl(shapeData[id + 'Overlay']),
                x: shapeData[id].x,
                y: shapeData[id].y,
                color: shapeData[id].color
            }
            onTextureReady({
                app,
                sprite: shape2Draw.shape,
                x: shape2Draw.x,
                y: shape2Draw.y,
                color: shape2Draw.color
            }).then((borderOfShape) => {
                console.log('id', id,  `feedback.${id}.0`)
                /* wtest backup */
                playSound({ keyPath: `feedback.${id}.0`, // wtest 'feedback.green.onDrawStart',
                    onComplete: (soundRes1) => {
                        playSound({ keyPath: 'sfx.action.2' })
                        drawWithBrush({
                            app,
                            contours: borderOfShape.contours[0],
                            color: '000000aa', // 'ffaa00', // wtest shape2Draw.color,
                            lineWidth: 20,
                            speed: 200, // wtest backup 12 / 30 / 200
                            x: shape2Draw.x,
                            y: shape2Draw.y,
                            onDrawOK: async (selfOutline) => {
                                count(() => {
                                    console.log('ifPaintOK', ifPaintOK)
                                    if (!ifPaintOK) playSound({ keyPath: `tip.${id}.0` })
                                }, {duration: 5, tip: 'need tap color'})
                                app.stage.addChild(borderOfShape.outlineGraphics); // wtest backup
                                app.stage.addChild(shape2Draw.overlay);
                                
                                // wtest backup
                                const wtest_res = await areaDraw({
                                    app,
                                    shape: borderOfShape.maskGraphics,
                                    color: shape2Draw.color,
                                    onSuccess: (drawSucRes) => {
                                        playSound({ keyPath: 'sfx.action.4',
                                            onComplete: () => {
                                                console.log('ok!', drawSucRes.getPercentage())
        
                                                // console.log(`已绘制面积: ${paintedArea}，完成度: ${percentage.toFixed(2)}%`);
                                                
                                                drawSucRes.destroy()
                                                drawSucRes.clear()
                                                elOK = drawOK[id]
                                                app.stage.addChild(elOK);
                                                elClose = drawClose({ id, colorCount })
                                                app.stage.removeChild(borderOfShape.outlineGraphics); // wtest backup
                                                app.stage.removeChild(shape2Draw.overlay); // wtest backup
                                                app.stage.removeChild(selfOutline)
                                                app.stage.removeChild(elPeople); // wtest
                                                app.stage.addChild(elPeople);
                                                animateIn(elPeople, {
                                                    delta: -1000,
                                                    direction: 'y',
                                                })
                                                console.log('??? 222')
                                                onDrawComplete?.({
                                                    setPaperClose: () => {
                                                        app.stage.removeChild(elOK);
                                                        setPaperClose()
                                                    },
                                                    id,
                                                    elClose
                                                })
                                            }
                                         })
                                        
                                        // app.stage.addChild(shape2Draw.shape)
                                        
                                    },
                                    onProgress: (res) => {
                                        ifPaintOK = true
                                        // console.log('res', res.getPercentage())
                                    }
                                })
                                app.stage.addChild(shape2Draw.overlay); // wtest backup

                            }
                        });
                    }
                })
                
                /* /wtest backup */
            })
            
                
        }
    })
    const containerSmallFlip = flipHorizontally(elTiaosepan, 1490, 890, elTiaosepan.width / 2.2, elTiaosepan.height / 2.2)
    
    app.stage.addChild(containerSmallFlip)
    setPaperOpen()
    count(() => {
        console.log('ifTapOK', ifTapOK)
        if (!ifTapOK) playSound({ keyPath: 'tip.draw.0' })
    }, {duration: 5, tip: 'need tap color'})
    /* /Tiaosepan */


    // const bgChangyi = BasicEl({
    //     el: res.bgChangyi,
    //     width: app.screen.width * .21,
    //     height: app.screen.height * .21,
    //     x: 1500,
    //     y: 650
    // })
    // const sprite = PIXI.Sprite.from('/colors_res/Arts/Image/pic-changyi1.png');
    
}
export {
    Draw
}