import * as PIXI from 'pixi.js';
import { BasicEl } from '@/element/basicEl'
let pContainer = PIXI.Container

const Mic = ({
    app,
    res
}) => {
    const elMic1 = BasicEl({
        app,
        el: res.spriteMic1,
        // width: res.spriteMic1.width,
        // height: res.spriteMic1.height,
        x: app.screen.width / 2,
        y: app.screen.height / 2,
        selfCenter: true
    })
    const elMic2 = BasicEl({
        app,
        el: res.spriteMic2,
        // width: res.spriteMic2.width,
        // height: res.spriteMic2.height,
        x: app.screen.width / 2,
        y: app.screen.height / 2 - 30,
        selfCenter: true
    })
    const elMic = new pContainer()
    elMic.addChild(elMic1)
    elMic.addChild(elMic2)
    return elMic
}

export {
    Mic
}