import * as PIXI from 'pixi.js';
import { BasicEl } from '@/element/basicEl'
import { Mic } from '@/element/mic'
let pContainer = PIXI.Container

const MicArea = ({
    app,
    res,
    status
}) => {
    const elMicCircle1 = BasicEl({
        app,
        el: res.spriteMicCircle1,
        // width: res.spriteMicCircle1.width,
        // height: res.spriteMicCircle1.height,
        x: app.screen.width / 2,
        y: app.screen.height / 2,
        selfCenter: true
    })
    const elMicCircle2 = BasicEl({
        app,
        el: res.spriteMicCircle2,
        // width: res.spriteMicCircle2.width,
        // height: res.spriteMicCircle2.height,
        x: app.screen.width / 2,
        y: app.screen.height / 2,
        selfCenter: true
    })
    const elMicCircle3 = BasicEl({
        app,
        el: res.spriteMicCircle3,
        // width: res.spriteMicCircle3.width,
        // height: res.spriteMicCircle3.height,
        x: app.screen.width / 2,
        y: app.screen.height / 2,
        selfCenter: true
    })
    const elMicRight1 = BasicEl({
        app,
        el: res.spriteMicRight1,
        // width: res.spriteMicRight1.width,
        // height: res.spriteMicRight1.height,
        x: app.screen.width / 2,
        y: app.screen.height / 2,
        selfCenter: true
    })
    
    // const elMicArea = new pContainer()
    // elMicArea.addChild(elMicCircle1)
    // elMicArea.addChild(elMicCircle2)
    // elMicArea.addChild(elMicCircle3)
    // elMicArea.x -= 650
    // elMicArea.y += 700
    // elMicArea.width *= .6
    // elMicArea.height *= .6
    // // console.log('Mic', Mic)
    // elMicArea.addChild(elMic)

    // // const elMic = Mic({app, res})
    // //   app.stage.addChild(elMic);
    // if (status) {
    //     elMicArea.addChild(elMicRight1)
    // }
    const elMicArea = new pContainer()
    const elMic = Mic({app,res})
    

    // const elMic = Mic({app, res})
    //   app.stage.addChild(elMic);
    if (status) {
        elMicArea.addChild(elMicRight1)
    } else {
        elMicArea.addChild(elMicCircle1)
        elMicArea.addChild(elMicCircle2)
        elMicArea.addChild(elMicCircle3)
        elMicArea.addChild(elMic)
    }
    elMicArea.x -= 650
    elMicArea.y += 700
    elMicArea.width *= .6
    elMicArea.height *= .6
    
    // console.log('Mic', Mic)
    return elMicArea
}

export {
    MicArea
}
/*

    */