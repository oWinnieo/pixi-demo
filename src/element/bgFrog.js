import * as PIXI from 'pixi.js'
import { SpineEl } from '@/element/spine'
let pContainer = PIXI.Container
const BgFrog = ({
    app,
    res,
    status,
    onAnimaComplete,
    onCollectionComplete
}) => {
    let collectionCount = 0
    let objHasCol = []
    const frogBornData = {
        x: 250-300, // -50 1
        y: 1120-50 // 1070
    }
    const frogStatus = {
        'born': {
            'target': [
                'frog_born_1',
                'frog_born_2',
                'frog_born_3',
                'frog_born_4',
                'frog_born_5'
            ],
            repeat: 1
        },
        'idle': {
            'target': [
                "frog_green_idle_1",
                "frog_green_idle_2",
                "frog_green_idle_3",
                "frog_green_idle_4",
                "frog_green_idle_5",
            ],
            repeat: -1 // wtest 3
        },
        'colorIdle': {
            'target': [
                "frog_green_idle_1",
                "frog_green_idle_2",
                "frog_lanse_idle",
                "frog_hongse_idle",
                "frog_green_idle_5",
            ],
            repeat: -1
        },
        'colorChange': {
            'target': [
                "frog_green_idle_1",
                "frog_green_idle_2",
                "frog_turn_lanse",
                "frog_turn_hongse",
                "frog_green_idle_5"
            ],
            repeat: 1
        },
        'tap': {
            'target': [
                "correct_frog_1",
                "correct_frog_2",
                "diancuo_lanqingwa",
                "diancuo_hongqingwa",
                "correct_frog_3",
            ],
            repeat: 1
        },
        'collectionOK': {
            'target': [
                "correct_frog_1", // "correct_frog_1", // 'idle_hongpingguo_1', // "correct_frog_idle_1", // "apple_end_all", // "apple_end_all", // wtest"idle_huangpingguo",
                "correct_frog_idle_2",
                "diancuo_lanqingwa",
                'diancuo_hongqingwa',
                'correct_frog_3'
            ],
            repeat: 1
        },
        'correctIdle': {
            'target': [
                'correct_frog_idle_1',
                'correct_frog_idle_2',
                "frog_turn_lanse",
                "frog_turn_hongse",
                'correct_frog_idle_3',
            ],
            repeat: -1
        },
        'celebrate': {
            'target': [
                'frog_end_1',
                'frog_end_2',
                "frog_turn_lanse",
                "frog_turn_hongse",
                'frog_end_3',
            ],
            repeat: 1
        }
    }
    const onClickFunc = ({self, objId, aniName}) => {
        if (objId !== 2 && objId !== 3 ) { // && collectionCount < 3
            console.log('objHasCol', objHasCol, 'objId', objId, objHasCol.includes(objId))
            if (!objHasCol.includes(objId)) {
                objHasCol.push(objId)
                collectionCount++
            }
        }
        console.log('collectionCount', collectionCount)
    }
    const onAniPlayCompleteFunc = ({type, self, animaName, objId}) => {
        if (objId === 0) {
            console.log('1 ani com ok', onAnimaComplete)
            onAnimaComplete?.()
        }
        if (type === 'ori' && objId === 4) {
            console.log('all load')
            onAnimaComplete?.()
        } else if (type === 'afterClick' && status === 'colorIdle' && collectionCount >= 3) {
            console.log('--->>> wtest animaName', animaName, 'collectionCount', collectionCount)
            // onAnimaComplete?.({ status })
            onCollectionComplete?.()
        }
        
    }
    // console.log('status', status, frogStatus[status].target[0])
    const frogBorn1 = SpineEl({
        app,
        res,
        id: 'spineFrog',
        animaName: frogStatus[status].target[0], // correct_frog_1 "frog_green_idle_1"
        animaTap: frogStatus.tap.target[0],
        repeat: frogStatus[status].repeat,
        scale: 1.03,
        x: frogBornData.x, // + 280,
        y: frogBornData.y, // + 60,
        play: 1, // wtest
        status,
        onAniPlayComplete: ({type, self, animaName}) => {
            onAniPlayCompleteFunc({type, self, animaName, objId: 0})
        },
        status,
        onClick: (self) => {
            onClickFunc({objId: 0})
        }
    })
    const frogBorn2 = SpineEl({
        app,
        res,
        id: 'spineFrog',
        animaName: frogStatus[status].target[1], // correct_frog_1 "frog_green_idle_1"
        animaTap: frogStatus.tap.target[1],
        repeat: frogStatus[status].repeat,
        scale: 1.03,
        x: frogBornData.x, // + 280,
        y: frogBornData.y, // + 60,
        status,
        onAniPlayComplete: ({type, self, animaName}) => {
            onAniPlayCompleteFunc({type, self, animaName, objId: 1})
        },
        status,
        onClick: (self) => {
            onClickFunc({objId: 1})
        }
        // play: 10
    })
    const frogBorn3 = SpineEl({
        app,
        res,
        id: 'spineFrog',
        animaName: frogStatus[status].target[2], // correct_frog_1 "frog_green_idle_1"
        animaTap: frogStatus.tap.target[2],
        repeat: frogStatus[status].repeat,
        scale: 1.03,
        x: frogBornData.x,
        y: frogBornData.y,
        status,
        onAniPlayComplete: ({type, self, animaName}) => {
            onAniPlayCompleteFunc({type, self, animaName, objId: 2})
        },
        status,
        onClick: (self) => {
            onClickFunc({objId: 2})
        }
        // play: 10
    })
    const frogBorn4 = SpineEl({
        app,
        res,
        id: 'spineFrog',
        animaName: frogStatus[status].target[3], // correct_frog_1 "frog_green_idle_1"
        animaTap: frogStatus.tap.target[3],
        repeat: frogStatus[status].repeat,
        scale: 1.03,
        x: frogBornData.x,
        y: frogBornData.y,
        status,
        onAniPlayComplete: ({type, self, animaName}) => {
            onAniPlayCompleteFunc({type, self, animaName, objId: 3})
        },
        status,
        onClick: (self) => {
            onClickFunc({objId: 3})
        }
        // play: 10
    })
    const frogBorn5 = SpineEl({
        app,
        res,
        id: 'spineFrog',
        animaName: frogStatus[status].target[4], // correct_frog_1 "frog_green_idle_1"
        animaTap: frogStatus.tap.target[4],
        repeat: frogStatus[status].repeat,
        scale: 1.03,
        x: frogBornData.x,
        y: frogBornData.y,
        onAniPlayComplete: ({type, self, animaName}) => {
            onAniPlayCompleteFunc({type, self, animaName, objId: 4})
        },
        // onAniPlayComplete: 
        status,
        onClick: (self) => {
            onClickFunc({objId: 4})
        }
        // play: 10
    })
    const bgFrog = new pContainer()
    if (status === 'collectionOK') {
        bgFrog.addChild(frogBorn1)
    } else if (status === 'celebrate') {
        bgFrog.addChild(frogBorn1)
        bgFrog.addChild(frogBorn2)
        bgFrog.addChild(frogBorn5)
    } else {
        if (status !== 'born') {
            bgFrog.addChild(frogBorn1)
        }
        bgFrog.addChild(frogBorn2)
        bgFrog.addChild(frogBorn3) // lan
        bgFrog.addChild(frogBorn4) // hong
        bgFrog.addChild(frogBorn5)
    }
        
    return bgFrog
}

export {
    BgFrog
}