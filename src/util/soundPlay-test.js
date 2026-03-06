import { sound2load } from '@/constant/constant1'
import { sound } from '@pixi/sound';

const idCheck = (str) => {
    let idStr = str.split('.')
    return idStr
}
const getTargetList = (obj, idStr) => {
    let objTemp = obj
    for (let i = 0; i < idStr.length; i++) {
        objTemp = objTemp[idStr[i]]
    }
    return objTemp
}

async function getSoundList ({ id, onComplete }) {
    const idStr = idCheck(id)
    // console.log('idStr', idStr) // wtest
    const tarList = getTargetList(sound2load, idStr)
    if (tarList.length === 0) return []
    const soundKeys = [];
    const loadPromises = [];
    for (let i = 0; i < tarList.length; i++) {
        const key = `bgMusic${i}`;
        soundKeys.push(key);

        // 每个 add 返回 Promise（因为是异步加载）
        const promise = sound.add(key, {
            url: tarList[i],
            preload: true,
            volume: 0.2
        });

        loadPromises.push(promise);
    }

    // 等待所有音频都加载完成
    await Promise.all(loadPromises);
    onComplete?.(soundKeys)
    return soundKeys
}


const getSoundListOri = async () => {
    const soundKeys = []
    const loadPromises = [];
    const tarList = sound2load.tip.start
    for (let i = 0; i < tarList.length; i++) {
        const key = `bgMusic${i}`;
        soundKeys.push(key);

        // 每个 add 返回 Promise（因为是异步加载）
        const promise = sound.add(key, {
            url: tarList[i],
            preload: true,
            volume: 0.2
        });

        loadPromises.push(promise);
    }

    // // 等待所有音频都加载完成
    await Promise.all(loadPromises);
    return soundKeys
    // console.log('???')
}
// sound.play('bgMusic1', {
//     complete: () => {
//         sound.play('bgMusic2');
//     }
// });

// 播放列表顺序播放函数


function playNext({ soundKeys, onComplete }) {
    
    console.log('currentIndex', currentIndex)
    console.log('soundKeys', soundKeys)
    let currentIndex = 0;
    if (currentIndex >= soundKeys.length) {
        console.log('所有音频播放完毕');
        // console.log('')
        onComplete?.()
        // 若想循环播放：currentIndex = 0; playNext(); return;
        return;
    }

    const key = soundKeys[currentIndex];
    sound.play(key, {
        complete: () => {
            currentIndex++;
            playNext({ onComplete });
        }
    });
}



export { getSoundList, playNext, getSoundListOri }


// function playBackgroundMusic(soundKey) {
//   sound.play(soundKey, {
//     loop: false,
//     volume: 0.5,
//   });
// }