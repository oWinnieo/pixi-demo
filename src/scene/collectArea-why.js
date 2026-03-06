import * as PIXI from 'pixi.js';

import { Mask } from '@/element/mask'
import { playSound, stopSound } from '@/util/soundPlay';
import {
    zoomToAnimated
} from '@/util/animation'
import { zoomData } from '@/constant/constant1'
import { BgApple } from '@/element/bgApple'
import { BgFrog } from '@/element/bgFrog'
import { BgFly } from '@/element/bgFly'
import { BgFlower } from '@/element/bgFlower'

let bgAppleIdle
let bgAppleColorChange
let bgAppleColorIdle
let bgAppleColOK

let bgFrogIdle
let bgFrogColorChange
let bgFrogColorIdle
let bgFrogColOK
let bgFrogCorrectIdle
let bgFrogCelebrate

const appleBeforeTap = ({app, res, process = 'idle', onAnimaComplete, maskEl1 }) => {
  /* wtest */
  switch (process) {
    case 'idle':
      bgAppleIdle = new BgApple({app, res, status: 'idle'})
      app.stage.addChild(bgAppleIdle);
      break;
    case 'colorIdle':
      app.stage.removeChild(bgAppleIdle); // wtest here这一行在上面就报错visible
      zoomToAnimated({
        container: app.stage,
        targetX: zoomData['red'].targetX,
        targetY: zoomData['red'].targetY,
        zoom: zoomData['red'].zoom,
        app,
        duration: .5,
        onComplete: () => { // wtest here waiting 
        }
      });
      bgAppleColorChange = new BgApple({app, res, status: 'colorChange',
        onAnimaComplete: () => {
          app.stage.removeChild(bgAppleColorChange);
          bgAppleColorIdle = new BgApple({app, res, status: 'colorIdle',
            onAnimaComplete: () => {
              app.stage.removeChild(bgAppleColorIdle);
              app.stage.addChild(maskEl1);
              app.stage.addChild(bgAppleColorIdle);
            },
            onCollectionComplete: () => {
              app.stage.removeChild(bgAppleColorIdle);
              appleColOK({app, res, maskEl1})
            }
          })
          app.stage.addChild(bgAppleColorIdle);
        }
      })
      app.stage.addChild(bgAppleColorChange);
      break;
    case 'collectionOK':
      bgAppleColOK = new BgApple({
        app, res,
        status: 'collectionOK',
        onAnimaComplete
      })
      app.stage.addChild(bgAppleColOK)
      break;
  }
  /* /wtest */
  
}

const frogBeforeTap = ({app, res, process = 'idle', onAnimaComplete, maskEl1 }) => {
  // let suffixStrArr = process.map(str => 'bgFrog' + str.charAt(0).toUpperCase() + str.slice(1))
  // console.log('suffixStrArr', suffixStrArr)
  switch (process) {
    case 'idle':
    // case 'celebrate':
      bgFrogIdle = new BgFrog({app, res, status: process})
      app.stage.addChild(bgFrogIdle);
      break;
    case 'correctIdle':
      bgFrogIdle = new BgFrog({app, res, status: process,
        onAnimaComplete
        // : () => {
          
        // }
      })
      app.stage.addChild(bgFrogIdle);
      break;
    case 'colorIdle':
      app.stage.removeChild(bgFrogIdle);
      bgFrogColorChange = new BgFrog({app, res, status: 'colorChange',
        onAnimaComplete: () => {
          app.stage.removeChild(bgFrogColorChange);
          bgFrogColorIdle = new BgFrog({app, res, status: 'colorIdle',
        //     onAnimaComplete: () => {
        //       app.stage.removeChild(bgFrogIdle);
        //       
        //       app.stage.removeChild(bgFrogColorIdle);
        //       app.stage.removeChild(bgFrogColOK);
        //       app.stage.addChild(maskEl1);
        //       app.stage.addChild(bgFrogColorIdle);
        //     },
            onCollectionComplete: () => {
                app.stage.removeChild(bgFrogColorChange);
              app.stage.removeChild(bgFrogColorIdle);
              bgFrogCorrectIdle = new BgFrog({app, res, status: 'correctIdle'})
            //   app.stage.addChild(bgFrogCorrectIdle)
            //   frogColOK({app, res, maskEl1}) // wtest here
            }
          })
          app.stage.addChild(bgFrogColorIdle);
          
        }
      })
      app.stage.addChild(bgFrogColorChange);
      break;
    case 'collectionOK':
        console.log('???????????')
      bgFrogColOK = new BgFrog({
        app, res,
        status: 'collectionOK',
        onAnimaComplete
      })
      app.stage.addChild(bgFrogColOK)
      break;
  }

  
}

const flyBeforeTap = ({app, res, process = 'idle'}) => {
  const bgFly = new BgFly({app, res})
  app.stage.addChild(bgFly)
}
const flowerBeforeTap = ({app, res, process = 'idle'}) => {
  const bgFlower = new BgFlower({app, res})
  app.stage.addChild(bgFlower)
}

const appleColOK = ({app, res, maskEl1}) => {
  app.stage.removeChild(maskEl1);
  stopSound()
  playSound({ type: 'bg', keyPath: 'music.tapAppleOK',
    onComplete: () => {
      stopSound()
      playSound({ type: 'bg', keyPath: 'music.tapLoop', repeat: -1 })
    }}
  )
  appleBeforeTap({app, res, process: 'collectionOK', maskEl1,
    onAnimaComplete: () => {
      zoomToAnimated({
        container: app.stage,
        targetX: zoomData['green'].targetX,
        targetY: zoomData['green'].targetY,
        zoom: zoomData['green'].zoom,
        app,
        duration: .5,
        onComplete: () => { // wtest here waiting 
        }
      });
      frogBeforeTap({app, res, process: 'colorIdle', maskEl1})
    }
  })
}

const frogColOK = ({app, res, maskEl1}) => {
  app.stage.removeChild(maskEl1);
  console.log('??? 123')
//   frogBeforeTap({app, res, process: 'correctIdle', maskEl1,
//     onAnimaComplete: () => {
//         console.log('??? 21')
//         stopSound()
//         // app.stage.removeChild(bgFrogIdle)
//         //         app.stage.removeChild(bgFrogColOK);
//         //         app.stage.removeChild(bgFrogColorChange);
//         //         app.stage.removeChild(bgFrogColorIdle);
//         //         bgFrogCelebrate = new BgFrog({app, res, status: 'celebrate'})
//         //         app.stage.addChild(bgFrogCelebrate);
//         //   stopSound()
//         // frogBeforeTap({app, res, process: 'collectionOK', maskEl1,
//         //     onAnimaComplete: () => {
//         //         console.log('??? 22')
//         //         app.stage.removeChild(bgFrogIdle)
//         //         app.stage.removeChild(bgFrogColOK);
//         //         app.stage.removeChild(bgFrogColorChange);
//         //         app.stage.removeChild(bgFrogColorIdle);
//         //         bgFrogCelebrate = new BgFrog({app, res, status: 'celebrate'})
//         //         app.stage.addChild(bgFrogCelebrate);
//         //         //   stopSound()
//         //     }
//         // }) // wtest here
//     }
//   }) // wtest here
//   console.log('??? 1')
//   stopSound()
//   app.stage.removeChild(bgFrogIdle)
//                 app.stage.removeChild(bgFrogColOK);
//                 app.stage.removeChild(bgFrogColorChange);
//                 app.stage.removeChild(bgFrogColorIdle);
//   bgFrogCelebrate = new BgFrog({app, res, status: 'celebrate'})
//   app.stage.addChild(bgFrogCelebrate);
//   zoomToAnimated({
//     container: app.stage,
//     targetX: app.screen.width / 2 - 1,
//     targetY: app.screen.height / 2 - 1,
//     zoom: 1,
//     app,
//     duration: .5,
//     onComplete: () => {
      
//     }
//   })
//   playSound({ type: 'bg', keyPath: 'music.tapFrogOK',
//     onComplete: () => {
//       app.stage.removeChild(elPeople); // wtest backup
//       app.stage.addChild(elPeople); // wtest backup
//       animateIn(elPeople, {
//           delta: -1000, // wtest -1000
//           direction: 'y',
//       })
//       playSound({ keyPath: 'feedback.gameComplete' })
//     }}
//   )
  
}
const frogColOK_ori = ({app, res}) => {
  app.stage.removeChild(maskEl1);
  stopSound()
  // frogBeforeTap({app, res, process: 'correctIdle'})
  bgFrogCelebrate = new BgFrog({app, res, status: 'celebrate'})
  app.stage.addChild(bgFrogCelebrate);
  zoomToAnimated({
    container: app.stage,
    targetX: app.screen.width / 2 - 1,
    targetY: app.screen.height / 2 - 1,
    zoom: 1,
    app,
    duration: .5,
    onComplete: () => {
      
    }
  })
  playSound({ type: 'bg', keyPath: 'music.tapFrogOK',
    onComplete: () => {
      app.stage.removeChild(elPeople); // wtest backup
      app.stage.addChild(elPeople); // wtest backup
      animateIn(elPeople, {
          delta: -1000, // wtest -1000
          direction: 'y',
      })
      playSound({ keyPath: 'feedback.gameComplete' })
    }}
  )
  
}

const Collect = async ({
    id,
    app,
    res,
    colorCount
}) => {
    const maskEl1 = Mask({ app }) // wtest here
    

    const zoomReset = ({ app, res, colorCount }) => {
      console.log('zoomReset --->>> colorCount', colorCount, 'app', app)
      if (colorCount > 0) return
      
    //   console.log('zoomReset --->>> colorCount ?', colorCount)
    //   debugger;
      
      
      // console.log('')
      // debugger
      
      stopSound()
      playSound({ type: 'bg', keyPath: 'music.tapApple',
        onComplete: () => {
          stopSound()
          playSound({ type: 'bg', keyPath: 'music.tapLoop', repeat: -1 })
        }}
      )
      zoomToAnimated({
        container: app.stage,
        targetX: app.screen.width / 2 - 1,
        targetY: app.screen.height / 2 - 1,
        zoom: 1,
        app,
        duration: .5,
        onComplete: () => {
        }
      })
    
      appleBeforeTap({app, res, process: 'colorIdle', maskEl1}) // wtest here processArr
      frogBeforeTap({app, res, process: 'idle', maskEl1}) // 就报错Container.mjs:156 Uncaught TypeError: Cannot read properties of undefined (reading 'visible')
      flyBeforeTap({app, res, process: 'idle'})
      flowerBeforeTap({app, res, process: 'idle'})
      
    
    }
    // const zoomReset1 = ({
    //     app,
    //     res,
    //     colorCount
    // }) => {
    //     console.log('aha', app,
    //     res,
    //     colorCount)
    // }
    zoomReset({
        app,
        res,
        colorCount
    })
    // return {
    //     zoomReset1
    // }
}

export {
    Collect
}