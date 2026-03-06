import { sound } from '@pixi/sound';
import { soundEffect, soundBackground } from '@/constant/constant1'

function loadSoundWithKey(keyForAdd, url, volume = 0.5) {
    return new Promise((resolve, reject) => {
        sound.add(keyForAdd, {
            url,
            preload: true,
            loaded: () => {
                sound.volume(keyForAdd, volume); // 设置音量
                resolve();
            },
            error: (err) => {
                console.error(`加载音频 ${keyForAdd} 出错:`, err);
                reject(err);
            }
        });
    });
}

const loadSoundBySort = async ({ tarList, keyPrefix }) => {
    // 加载所有音频
    let keys = []
    const loadPromises = [];
    

    for (let i = 0; i < tarList.length; i++) {
        const keyForLoad = `${keyPrefix}${i}_${Date.now()}`;
        keys.push(keyForLoad);
        loadPromises.push(loadSoundWithKey(keyForLoad, tarList[i], 0.5));
    }

    await Promise.all(loadPromises);
    return keys
}
const getTargetList = ({ obj, keyPath }) => {
    const pathArr = keyPath.split('.')
    let objTemp = obj
    for (let i = 0; i < pathArr.length; i++) {
        if (!objTemp[pathArr[i]]) return false
        objTemp = objTemp[pathArr[i]]
    }
    if (Object.prototype.toString.call(objTemp) === "[object String]") {
        objTemp = [objTemp]
    }
    return objTemp
}

const clearSoundList = (arrSound) => {
    for (let i = 0; i < arrSound.length; i++) {
        if (sound.exists(arrSound[i])) {
            sound.stop(arrSound[i]);       // 停止播放
            sound.remove(arrSound[i]);     // 移除缓存资源
        }
    }
}
// let keyEffect = 
const soundKeys = {
    'effect': [],
    'bg': []
}
async function playSound ({ type = 'effect', keyPath, repeat = 1, onComplete, onError }) {
    clearSoundList(soundKeys[type])
    let sound2load = type === 'effect' ? soundEffect : soundBackground
    const tarList = getTargetList({ obj: sound2load, keyPath })
    if (!tarList) {
        onError?.({ msg: 'sound files wrong'})
        return false
    }
    clearSoundList(soundKeys[type])
    
    let currentIndex = 0;
    let loopCount = 0;
    const maxLoops = repeat === -1 ? Infinity : repeat;

    soundKeys[type] = await loadSoundBySort({ tarList, keyPrefix: type })
    
    const dfs = () => {
        if (currentIndex >= soundKeys[type].length) {
            currentIndex = 0;
            loopCount++;
            if (loopCount >= maxLoops) {
                clearSoundList(soundKeys[type]);

                onComplete?.({
                    msg: 'ok',
                    resetSound: () => {
                        clearSoundList(soundKeys[type]);
                    }
                });
                return;
            }
        }

        const keyForPlay = soundKeys[type][currentIndex];
        
        sound.play(keyForPlay, {
            complete: () => {
                currentIndex++;
                dfs();
            }
        });
    }
    dfs()
    
}

function stopSound(type = 'bg') {
    if (soundKeys[type]) {
        clearSoundList(soundKeys[type]);
        soundKeys[type] = []; // 清空记录
    }
}


export {
    playSound,
    stopSound
    // playBackgroundMusic
}
