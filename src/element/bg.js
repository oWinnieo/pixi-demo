import * as PIXI from 'pixi.js';
import { BasicEl } from '@/element/basicEl'
import { SpineEl } from '@/element/spine'
import { bgPool } from '@/element/bgPool'
import { BgPool } from './bgPool';

let pSprite = PIXI.Sprite
let pContainer = PIXI.Container

const Bg = ({
    app,
    res
}) => {
    // console.log('res', res)
    const bgSky1 = BasicEl({
        el: res.bgSky,
        width: app.screen.width,
        height: app.screen.height,
        x: 0,
        y: 0
    })
    bgSky1.texture.frame = new PIXI.Rectangle(0, 0, 2500, 1050);
    const bgSky2 = BasicEl({
        el: res.bgSky,
        width: app.screen.width,
        height: app.screen.height,
        x: app.screen.width - 700,
        y: 0
    })
    const bgSky3 = BasicEl({
        el: res.bgSky,
        width: app.screen.width,
        height: app.screen.height,
        x: -2000, // app.screen.width,
        y: 0
    })
    // app.stage.addChild(bgSky);

    const bgGrass1 = BasicEl({
        el: res.bgGrass,
        width: app.screen.width * 1.2,
        height: app.screen.height / 1.5,
        x: -100,
        y: 400
    })
    const bgGrass2 = BasicEl({
        el: res.bgGrass,
        width: app.screen.width * 1.2,
        height: app.screen.height / 1.5,
        // x: app.screen.width - 700,
        x: 2500, // app.screen.width - 1800,
        y: 355
    })
    const bgGrass3 = BasicEl({
        el: res.bgGrass,
        width: app.screen.width * 1.2,
        height: app.screen.height / 1.5,
        x: -550,
        y: 400
    })
    
    // app.stage.addChild(bgGrass);

    const bgHuapen = BasicEl({
        el: res.bgHuapen,
        width: app.screen.width * .3,
        height: app.screen.height * .2,
        x: 650,
        y: 1070
    })
    const bgChangyi = BasicEl({
        el: res.bgChangyi,
        width: app.screen.width * .21,
        height: app.screen.height * .21,
        x: 1500,
        y: 450
    })
    bgChangyi.x -= 350
    bgChangyi.y -= 100
    const elTree = SpineEl({
        app,
        res,
        id: 'spineTree',
        animaName: 'idle_tree',
        repeat: -1,
        scale: 1,
        x: 0,
        y: 1100
      })
    const bgGuolan = BasicEl({
        el: res.bgGuolan,
        width: app.screen.width * .13,
        height: app.screen.height * .13,
        x: 300,
        y: 780
    })

    const bgPool = BgPool({
        app,
        res
    })
    bgPool.x -= 350
    bgPool.y -= 100

    

    const containerBG = new pContainer();
    containerBG.addChild(bgSky2)
    containerBG.addChild(bgSky3)
    containerBG.addChild(bgSky1)

    containerBG.addChild(bgGrass2)
    containerBG.addChild(bgGrass3)
    containerBG.addChild(bgGrass1)
    
    
    containerBG.addChild(bgPool)
    // containerBG.addChild(bgLotus1)
    containerBG.addChild(bgHuapen)
    containerBG.addChild(bgChangyi)
    containerBG.addChild(elTree)
    
    containerBG.addChild(bgGuolan)
    /* wtest *
    const wtest = SpineEl({
        app,
        res,
        id: 'spineFrog',
        animaName: "frog_born_1", // correct_frog_1 "frog_green_idle_1"
        repeat: -1,
        scale: .5,
        x: 1100,
        y: 1200
    })

    const elFlower = SpineEl({
            app,
            res,
            id: 'spineFlower',
            animaName: 'correct_hua_1',
            repeat: 1,
            scale: 1,
            x: 600,
            y: 600
          })
    containerBG.addChild(wtest)
    /* /wtest */

    return containerBG
}

export {
    Bg
}