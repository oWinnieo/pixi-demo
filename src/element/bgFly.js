import * as PIXI from 'pixi.js'
import { BasicEl } from '@/element/basicEl'
let pContainer = PIXI.Container
const BgFly = ({
    app,
    res,
    onAnimaComplete
}) => {
    const flyBornData = {
        x: 1250 - 350,
        y: 220 - 100,
        rate: .15
      }
      
    const flyBorn1 = BasicEl({
        el: res.spriteBlue1,
        width: app.screen.width * flyBornData.rate,
        height: app.screen.height * flyBornData.rate,
        x: flyBornData.x,
        y: flyBornData.y
    })
    const flyBorn2 = BasicEl({
        el: res.spriteBlue1,
        width: app.screen.width * flyBornData.rate,
        height: app.screen.height * flyBornData.rate,
        x: flyBornData.x + 100,
        y: flyBornData.y + 150
    })
    const flyBorn3 = BasicEl({
        el: res.spriteBlue1,
        width: app.screen.width * flyBornData.rate,
        height: app.screen.height * flyBornData.rate,
        x: flyBornData.x + 250,
        y: flyBornData.y + 50
    })
    const flyBorn4 = BasicEl({
        el: res.spriteBlue1,
        width: app.screen.width * flyBornData.rate,
        height: app.screen.height * flyBornData.rate,
        x: flyBornData.x + 500,
        y: flyBornData.y
    })
    const flyBorn5 = BasicEl({
        el: res.spriteBlue1,
        width: app.screen.width * flyBornData.rate,
        height: app.screen.height * flyBornData.rate,
        x: flyBornData.x + 500,
        y: flyBornData.y + 150,
        onCreateComplete: onAnimaComplete
    })
    const bgFly = new pContainer()
    bgFly.addChild(flyBorn1)
    bgFly.addChild(flyBorn2)
    bgFly.addChild(flyBorn3)
    bgFly.addChild(flyBorn4)
    bgFly.addChild(flyBorn5)
    return bgFly
}

export {
    BgFly
}