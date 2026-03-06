import { sound } from '@pixi/sound';
import { sound2load } from '@/constant/constant1'
// 假设 sound2load 是一个音频 URL 数组
const soundKeys = [];

// 动态加载所有音频并设置音量为一半
for (let i = 0; i < sound2load.length; i++) {
    const key = `bgMusic${i}`;
    await sound.add(key, {
        url: sound2load[i],
        preload: true,
        volume: 0.5, // 音量设为一半
    });
    soundKeys.push(key);
}

// 播放列表顺序播放函数
let currentIndex = 0;

function playNext() {
    if (currentIndex >= soundKeys.length) {
        console.log('所有音频播放完毕');
        // 若想循环播放：currentIndex = 0; playNext(); return;
        return;
    }

    const key = soundKeys[currentIndex];
    sound.play(key, {
        complete: () => {
            currentIndex++;
            playNext();
        }
    });
}

// 开始播放
// playNext();
export { playNext }
// import { sound2load } from '@/constant/constant1'
// import { sound } from '@pixi/sound';
// const soundKeys = [];
// const loadPromises = [];

// for (let i = 0; i < sound2load.length; i++) {
//     const key = `bgMusic${i}`;
//     soundKeys.push(key);

//     // 每个 add 返回 Promise（因为是异步加载）
//     const promise = sound.add(key, {
//         url: sound2load[i],
//         preload: true,
//         volume: 0.2
//     });

//     loadPromises.push(promise);
// }

// // 等待所有音频都加载完成
// await Promise.all(loadPromises);
// console.log('soundKeys', soundKeys)
// // sound.play('bgMusic1', {
// //     complete: () => {
// //         sound.play('bgMusic2');
// //     }
// // });

// // 播放列表顺序播放函数
// let currentIndex = 0;

// function playNext({ onComplete }) {
//     console.log('currentIndex', currentIndex)
//     if (currentIndex >= soundKeys.length) {
//         console.log('所有音频播放完毕');
//         // console.log('')
//         onComplete?.()
//         // 若想循环播放：currentIndex = 0; playNext(); return;
//         return;
//     }

//     const key = soundKeys[currentIndex];
//     sound.play(key, {
//         complete: () => {
//             currentIndex++;
//             playNext({ onComplete });
//         }
//     });
// }



// export { playNext }


// // function playBackgroundMusic(soundKey) {
// //   sound.play(soundKey, {
// //     loop: false,
// //     volume: 0.5,
// //   });
// // }