import * as PIXI from 'pixi.js'
import { BasicEl } from '@/element/basicEl'
let pContainer = PIXI.Container
const BgFlower = ({
    app,
    res,
    onAnimaComplete,
}) => {
    const flowerBornData = {
        x: 1250,
        y: 220,
        wRate: .05,
        hRate: .15
      }
    const flowerBorn1 = BasicEl({
        el: res.spriteYellow1,
        width: app.screen.width * flowerBornData.wRate,
        height: app.screen.height * flowerBornData.hRate,
        x: flowerBornData.x,
        y: flowerBornData.y
    })
    const flowerBorn2 = BasicEl({
        el: res.spriteYellow1,
        width: app.screen.width * flowerBornData.wRate,
        height: app.screen.height * flowerBornData.hRate,
        x: flowerBornData.x + 100,
        y: flowerBornData.y - 100
    })
    const flowerBorn3 = BasicEl({
        el: res.spriteYellow1,
        width: app.screen.width * flowerBornData.wRate,
        height: app.screen.height * flowerBornData.hRate,
        x: flowerBornData.x + 250,
        y: flowerBornData.y + 50
    })
    const flowerBorn4 = BasicEl({
        el: res.spriteYellow1,
        width: app.screen.width * flowerBornData.wRate,
        height: app.screen.height * flowerBornData.hRate,
        x: flowerBornData.x + 500,
        y: flowerBornData.y
    })
    const flowerBorn5 = BasicEl({
        el: res.spriteYellow1,
        width: app.screen.width * flowerBornData.wRate,
        height: app.screen.height * flowerBornData.hRate,
        x: flowerBornData.x + 350,
        y: flowerBornData.y - 100,
        onCreateComplete: onAnimaComplete
    })
    const bgFlower = new pContainer()
    bgFlower.addChild(flowerBorn1)
    bgFlower.addChild(flowerBorn2)
    bgFlower.addChild(flowerBorn3)
    bgFlower.addChild(flowerBorn4)
    bgFlower.addChild(flowerBorn5)
    bgFlower.x -= 500
    bgFlower.y += 600
    return bgFlower
}

export {
    BgFlower
}