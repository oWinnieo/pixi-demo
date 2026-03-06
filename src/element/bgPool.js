import * as PIXI from 'pixi.js';
import { BasicEl } from '@/element/basicEl'
let pContainer = PIXI.Container
const BgPool = ({
    app,
    res
}) => {
    const bgPool = BasicEl({
        el: res.bgPool,
        width: app.screen.width * .5,
        height: app.screen.height * .46,
        x: 2000,
        y: 570
    })
    // const bgLotus1 = BasicEl({
    //     el: res.bgLotus,

    //     // x: app.screen.width - 700,
    //     x: app.screen.width / 2 + 750, // 0, // app.screen.width - 1800,
    //     y: app.screen.height / 2 + 160, // 0, // 430
    // })
    // const bgLotus2 = BasicEl({
    //     el: res.bgLotus,

    //     // x: app.screen.width - 700,
    //     x: app.screen.width / 2 + 850, // 0, // app.screen.width - 1800,
    //     y: app.screen.height / 2 + 320, // 0, // 430
    // })
    // const bgLotus3 = BasicEl({
    //     el: res.bgLotus,

    //     // x: app.screen.width - 700,
    //     x: app.screen.width / 2 + 1050, // 0, // app.screen.width - 1800,
    //     y: app.screen.height / 2 + 220, // 0, // 430
    // })
    // const bgLotus4 = BasicEl({
    //     el: res.bgLotus,

    //     // x: app.screen.width - 700,
    //     x: app.screen.width / 2 + 1350, // 0, // app.screen.width - 1800,
    //     y: app.screen.height / 2 + 160, // 0, // 430
    // })
    // const bgLotus5 = BasicEl({
    //     el: res.bgLotus,

    //     // x: app.screen.width - 700,
    //     x: app.screen.width / 2 + 1450, // 0, // app.screen.width - 1800,
    //     y: app.screen.height / 2 + 320, // 0, // 430
    // })
    const containerPool = new pContainer();
    containerPool.addChild(bgPool)
    // containerPool.addChild(bgLotus1)
    // containerPool.addChild(bgLotus2)
    // containerPool.addChild(bgLotus3)
    // containerPool.addChild(bgLotus4)
    // containerPool.addChild(bgLotus5)
    return containerPool
}

export {
    BgPool
}