import * as PIXI from 'pixi.js'
import { Application, Assets, Sprite } from 'pixi.js';
import { need2load, need2loadKey, appWidth, appHeight, zoomData } from '@/constant/constant1'
// import { getSpriteContour } from './util/getSpriteContour'
import { MicArea } from '@/element/micArea'
import * as AA from '@pixi/assets';
import { Bg } from '@/element/bg'
import { SpineEl } from '@/element/spine'
import { Draw } from '@/scene/drawArea'
import { Collect } from '@/scene/collectArea'
import { count } from '@/util/count'
import { Mask } from '@/element/mask'
// import { getSoundList, playNext, getSoundListOri } from '@/util/soundPlay';

import { playSound, stopSound } from '@/util/soundPlay';

import { People } from '@/element/people'
import { BgApple } from '@/element/bgApple'
import { BgFrog } from '@/element/bgFrog'
import { BgFly } from '@/element/bgFly'
import { BgFlower } from '@/element/bgFlower'
/* wtest */
import { Spine } from 'pixi-spine';
/* /wtest */
import {
    animateFlipMoveZoom,
    animateOut,
    animateIn,
    zoomTo,
    zoomToAnimated
} from '@/util/animation'

import '../style/style.css'

// 初始化 PIXI 应用
const app = new Application({
  width: appWidth,
  height: appHeight,
  backgroundColor: 0xffffff, // wtest 0x333333,
  antialias: true,     // Enable antialiasing
  resolution: 1,       // Resolution / device pixel ratio
  preference: 'webgl', // or 'webgpu' // Renderer preference
  // resizeTo: window,
});

document.body.appendChild(app.view);

let pAssets = Assets // wtest PIXI.Assets
// await pAssets.init(); // wtest loading 46:00:??
console.log('w', appWidth, 'h', appHeight)



let elPeople



// app.stage.removeChild(bgFrogColorIdle)

let bgFrog = null
let bgFly = null
let bgFlower = null
let bgApple = null
let elCloseFrog = null
let elCloseFly = null
let elCloseFlower = null
let elCloseApple = null

const clearElClose = ({
  app,
  res,
  colorCount
}) => {
  if (colorCount > 0) return
  app.stage.removeChild(bgFrog)
  app.stage.removeChild(bgFly)
  app.stage.removeChild(bgFlower)
  app.stage.removeChild(bgApple)
  console.log('elCloseFrog', elCloseFrog)
  console.log('elCloseFly', elCloseFly)
  console.log('elCloseFlower', elCloseFlower)
  console.log('elCloseApple', elCloseApple)
  app.stage.removeChild(elCloseFrog)
  // app.stage.removeChild(elCloseFly)
  // app.stage.removeChild(elCloseFlower)
  app.stage.removeChild(elCloseApple)
  Collect({ app, res, colorCount })
  // zoomReset({ app, res, colorCount: zoomRes.colorCount })
}





const processArr = ['idle']
const processArr2 = ['idle', 'colorChange', 'colorIdle']
// app.stage.addChild(elClose)
      // wtest here 还要移开第一个born的元素 elClose ?


const loadData = async () => {
  const loadingText = new PIXI.Text('加载中...', { fontSize: 36 });
  loadingText.anchor.set(0.5);
  loadingText.position.set(appWidth / 2, appHeight / 2);
  app.stage.addChild(loadingText);

  pAssets.add(need2load);

  pAssets.load(need2loadKey).then(async (res) => {
      const elBg = Bg({app, res})
      app.stage.addChild(elBg);

      
      
      
      /* people */
      elPeople = People({ res, id: 'spriteRabbit' })
      app.stage.addChild(elPeople); // wtest backup
      /* /people */

      // SpineEl({app, res, id: 'fly'})
      
      /* wtest */
    
      /* /wtest */
      let elMic = MicArea({app, res, status: false })
      let elMicRight = MicArea({app, res, status: true })
      playSound({ type: 'bg', keyPath: 'default', repeat: -1 })
      /* sound */
      playSound({ keyPath: 'tip.start',
        onComplete: (soundRes1) => {
          /* draw */
          playSound({ keyPath: 'sfx.action.0' })
          Draw({
            app,
            Application,
            res,
            x: appWidth / 2, // wtest 1600,
            y: appHeight / 2, // wtest 600
            elPeople,
            // wtestFunc: () => {frogBeforeTap({app, res})},
            onBgZoom: (zoomRes) => {
              // app.stage.removeChild(elForHandle)
              console.log('onBgZoom ===>>>')
              if (zoomRes.id === 'green') {
                zoomToAnimated({
                  container: app.stage,
                  targetX: zoomData[zoomRes.id].targetX,
                  targetY: zoomData[zoomRes.id].targetY,
                  zoom: zoomData[zoomRes.id].zoom,
                  app,
                  duration: .5,
                  onComplete: () => { // wtest here waiting 
                  }
                });
              }
              
              
              switch (zoomRes.id) {
                case 'green':
                  bgFrog = new BgFrog({app, res, status: 'born',
                    onAnimaComplete: () => {
                      clearElClose({ app, res, colorCount: zoomRes.colorCount })
                    }
                  })
                  app.stage.addChild(bgFrog)
                  break;
                case 'blue':
                  bgFly = new BgFly({app, res, status: 'born',
                    onAnimaComplete: () => {
                      clearElClose({ app, res, colorCount: zoomRes.colorCount })
                    }
                  })
                  app.stage.addChild(bgFly)
                  break;
                case 'yellow':
                  bgFlower = new BgFlower({app, res, status: 'born',
                    onAnimaComplete: () => {
                      clearElClose({ app, res, colorCount: zoomRes.colorCount })
                    }
                  })
                  app.stage.addChild(bgFlower)
                  break;
                case 'red':
                  bgApple = new BgApple({app, res, status: 'born',
                    onAnimaComplete: () => {
                      clearElClose({ app, res, colorCount: zoomRes.colorCount })
                    }
                  })
                  app.stage.addChild(bgApple)
                  break;
              }
              if (zoomRes.colorCount > 0) {
                count(() => {
                  if (zoomRes.id === 'green') {
                    zoomToAnimated({
                      container: app.stage,
                      targetX: appWidth / 2 - 1,
                      targetY: appHeight / 2 - 1,
                      zoom: 1,
                      app,
                      duration: .5,
                      onComplete: () => {
                        zoomRes.back2Paper({
                          id: zoomRes.id
                        })
                      }
                    })
                  } else {
                    zoomRes.back2Paper({
                      id: zoomRes.id
                    })
                  }
                }, {duration: 1})
              } else {
                
              }
            },
            onPaperOpen: () => {
              animateOut(elPeople, {
                delta1: -100,
                delta2: 1000,
                direction: 'y',
              })
            },
            onDrawComplete: (drawCompleteRes) => {
              console.log('drawCompleteRes', drawCompleteRes)
              playSound({ keyPath: `feedback.${drawCompleteRes.id}Complete`,
                  onComplete: (soundRes2) => {
                    app.stage.addChild(elMic);
                    count(() => {
                      app.stage.removeChild(elMic);
                      app.stage.addChild(elMicRight);
                      playSound({ keyPath: 'feedback.readRight',
                          onComplete: (soundRes1) => {
                            animateOut(elPeople, {
                              delta1: -100,
                              delta2: 1000,
                              direction: 'y',
                            })
                            animateOut(elMicRight, {
                              delta1: -100,
                              delta2: 1000,
                              direction: 'y',
                            })
                            drawCompleteRes.setPaperClose()
                            app.stage.addChild(drawCompleteRes.elClose)
                            // console.log('? 1 --->>>')
                            switch (drawCompleteRes.id) {
                              case 'green':
                                elCloseFrog = drawCompleteRes.elClose
                                app.stage.addChild(elCloseFrog)
                                break;
                              case 'blue':
                                elCloseFly = drawCompleteRes.elClose
                                app.stage.addChild(elCloseFly)
                                break;
                              case 'yellow':
                                elCloseFlower = drawCompleteRes.elClose
                                app.stage.addChild(elCloseFlower)
                                break;
                              case 'red':
                                elCloseApple = drawCompleteRes.elClose
                                app.stage.addChild(elCloseApple)
                                break;
                            }
                            
                          }
                      })
                      
                    }, {duration: 1})
                    
                  }
              })
            },
            onPaperClose: () => {

            }
          })
          /* /draw */
        },
        onError: (err) => {
          console.log(err.msg)
        }
      });
      /* /sound */
  })
  
}

// 加载 spine json 文件
async function loadSpine() {
  
  loadData()
  
  function setup () {
    console.log('setup!')
  }
}

pAssets.init({ preferWorkers: false }).then(loadSpine);


// ~~~~~~
