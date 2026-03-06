import * as PIXI from 'pixi.js';
import { BasicEl } from '@/element/basicEl'
import { BasicCircle } from '@/element/basicShape' 
let pContainer = PIXI.Container
const Tiaosepan = ({
    app,
    res,
    onStartDraw
}) => {
    let colorCount = 1
    const positionTiaosepan = {
        x: 1900,
        y: 600
    }
    const elTiaosepan = BasicEl({
        el: res.spriteTiaosepan,
        width: app.screen.width * .22,
        height: app.screen.height * .39,
        x: positionTiaosepan.x, // wtest 2230,
        y: positionTiaosepan.y, // wtest 800,
        onCreateComplete: (elThis) => {
        }
    })
    const containerTiaosepan = new pContainer();
    const onClickFunc = function (id, self) {
        containerTiaosepan.removeChild(self)
        colorCount--
        onStartDraw?.(id, containerTiaosepan, colorCount)
    }
    // 状态控制变量
    let isCooldown = false; // 是否处于冷却中
    const clickedIds = new Set(); // 存储已点击的 id
    const circleClicked = (id, self) => {
        if (isCooldown || clickedIds.has(id)) return;
        clickedIds.add(id); // 标记为已点击
        self.interactive = false
        isCooldown = true;

        [colorCircleGreen, colorCircleBlue, colorCircleYellow].forEach(c => {
            if (!clickedIds.has(c.id)) {
            c.interactive = false;
            }
        });
        
        let t = setTimeout(() => {
            isCooldown = false;
            [colorCircleGreen, colorCircleBlue, colorCircleYellow].forEach(c => {
                if (!clickedIds.has(c.id)) {
                    c.interactive = true;
                }
            });
            onClickFunc(id, self)
            clearTimeout(t)
        }, 300)
    }

    
    
    let r = 75
    const colorCircleGreen = BasicCircle({
        color: '68ce2d',
        x: positionTiaosepan.x + 380,
        y: positionTiaosepan.y + 100,
        r,
        id: 'green',
        onClick: circleClicked 
    })
    const colorCircleBlue = BasicCircle({
        color: '247dfd',
        x: positionTiaosepan.x + 200,
        y: positionTiaosepan.y + 150,
        r,
        id: 'blue',
        onClick: circleClicked
    })
    const colorCircleYellow = BasicCircle({
        color: 'fdeb25',
        x: positionTiaosepan.x + 180,
        y: positionTiaosepan.y + 320,
        r,
        id: 'yellow',
        onClick: circleClicked
    })
    const colorCircleRed = BasicCircle({
        color: 'eb3b2e',
        x: positionTiaosepan.x + 360,
        y: positionTiaosepan.y + 360,
        r,
        id: 'red',
        onClick: circleClicked
    })

    
    
    containerTiaosepan.addChild(elTiaosepan)
    containerTiaosepan.addChild(colorCircleGreen)
    // containerTiaosepan.addChild(colorCircleBlue)
    // containerTiaosepan.addChild(colorCircleYellow)
    // containerTiaosepan.addChild(colorCircleRed)
    containerTiaosepan.x = positionTiaosepan.x + 500
    containerTiaosepan.y = positionTiaosepan.y + 200

    

    

    return containerTiaosepan
}
export {
    Tiaosepan
}