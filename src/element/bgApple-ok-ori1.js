import * as PIXI from 'pixi.js'
import { SpineEl } from '@/element/spine'
let pContainer = PIXI.Container
const BgApple = ({
    app,
    res,
    status,
    onAnimaComplete,
    onCollectionComplete
}) => {
    let collectionCount = 0
    const appleBornData = {
        x: 15, // 250,
        y: 1085, // 1120
    }
    const appleStatus = {
        'born': {
            'target': [
                'pingguo_born_1',
                'pingguo_born_2',
                'pingguo_born_3',
                'pingguo_born_4',
                'pingguo_born_5'
            ],
            repeat: 1
        },
        'idle': {
            'target': [
                "idle_hongpingguo_1",
                "idle_hongpingguo_2",
                "idle_hongpingguo_3",
                "idle_hongpingguo_4",
                "idle_hongpingguo_5",
            ],
            repeat: -1, // wtest 3
        },
        'colorIdle': {
            'target': [
                "idle_hongpingguo_1",
                "idle_hongpingguo_2",
                "idle_lvpingguo",
                "idle_hongpingguo_4",
                "idle_huangpingguo",
            ],
            repeat: -1
        },
        'colorChange': {
            'target': [
                "idle_hongpingguo_1",
                "idle_hongpingguo_2",
                "lvpingguo_turn",
                "idle_hongpingguo_4",
                "huangpingguo_turn"
            ],
            repeat: 1
        },
        'tap': {
            'target': [
                "pingguo_born_1",
                "pingguo_born_2", // ?
                // "pingguo_born_2", // ?
                "diancuo_lvpingguo",
                "pingguo_born_4",
                // "pingguo_born_4", // ?
                "diancuo_yellow",
            ]
        },
        'collectionOK': {
            'target': [
                "apple_end_all", // "correct_frog_1", // 'idle_hongpingguo_1', // "correct_frog_idle_1", // "apple_end_all", // "apple_end_all", // wtest"idle_huangpingguo",
                "idle_hongpingguo_2",
                "idle_hongpingguo_3",
                "idle_hongpingguo_4",
                "idle_hongpingguo_5",
            ],
            xRate: 150,
            hRate: -92,
            scale: .29
        }
    }
    const onClickFunc = ({self, id, aniName}) => {
        if (id !== 2 && id !== 4)collectionCount++
        if (collectionCount >= 3) {
            console.log('wtest collectionCount ok!')
            onCollectionComplete?.()
        }
    }
    console.log('status', status, appleStatus[status].target[0])
    const appleBorn1 = SpineEl({
        app,
        res,
        id: 'spineTree',
        animaName: appleStatus[status].target[0],
        animaTap: appleStatus.tap.target[0],
        repeat: appleStatus[status].repeat,
        scale: status !== 'collectionOK' ? 1.02 : appleStatus[status].scale,
        x: status !== 'collectionOK' ? appleBornData.x : appleBornData.x += appleStatus[status].xRate,
        y: status !== 'collectionOK' ? appleBornData.y : appleBornData.y += appleStatus[status].hRate,
        onAniPlayComplete: () => {
        },
        status,
        onClick: (self) => {onClickFunc({self, id: 0, aniName: appleStatus.tap.target[0]})}
    })
    const appleBorn2 = SpineEl({
        app,
        res,
        id: 'spineTree',
        animaName: appleStatus[status].target[1],
        animaTap: appleStatus.tap.target[1],
        repeat: appleStatus[status].repeat,
        scale: 1.02,
        x: appleBornData.x,
        y: appleBornData.y,
        onAniPlayComplete: () => {
        },
        status,
        onClick: (self) => {onClickFunc({self, id: 1, aniName: appleStatus.tap.target[1]})}
    })
    const appleBorn3 = SpineEl({
        app,
        res,
        id: 'spineTree',
        animaName: appleStatus[status].target[2],
        animaTap: appleStatus.tap.target[2],
        repeat: appleStatus[status].repeat,
        scale: 1.02,
        x: appleBornData.x,
        y: appleBornData.y,
        onAniPlayComplete: () => {
        },
        status,
        onClick: (self) => {onClickFunc({self, id: 2, aniName: appleStatus.tap.target[2]})}
    })
    const appleBorn4 = SpineEl({
        app,
        res,
        id: 'spineTree',
        animaName: appleStatus[status].target[3],
        animaTap: appleStatus.tap.target[3],
        repeat: appleStatus[status].repeat,
        scale: 1.02,
        x: appleBornData.x,
        y: appleBornData.y,
        onAniPlayComplete: () => {
        },
        status,
        onClick: (self) => {onClickFunc({self, id: 3, aniName: appleStatus.tap.target[3]})}
        // play: 10
    })
    const appleBorn5 = SpineEl({
        app,
        res,
        id: 'spineTree',
        animaName: appleStatus[status].target[4],
        animaTap: appleStatus.tap.target[4],
        repeat: appleStatus[status].repeat,
        scale: 1.02,
        x: appleBornData.x,
        y: appleBornData.y,
        onAniPlayComplete: () => {
            onAnimaComplete?.()
        },
        status,
        onClick: (self) => {onClickFunc({self, id: 4, aniName: appleStatus.tap.target[4]})}
        // play: 10
    })
    const bgApple = new pContainer()
    if (status === 'collectionOK') {
        bgApple.addChild(appleBorn1)
    } else {
        if (status !== 'born') {
            bgApple.addChild(appleBorn1)
        }
        bgApple.addChild(appleBorn2)
        bgApple.addChild(appleBorn3)
        bgApple.addChild(appleBorn4)
        bgApple.addChild(appleBorn5)
    }
    

    return bgApple
}

export {
    BgApple
}