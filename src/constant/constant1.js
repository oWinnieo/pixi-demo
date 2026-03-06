const need2load = [
    /* spine */
    {
      alias: 'spineTree',
      src: '/colors_res/spine_animations/tree.json'
    },
    {
      alias: 'spineFlower',
      src: '/colors_res/spine_animations/flower.json'
    },
    {
      alias: 'spineFrog',
      src: '/colors_res/spine_animations/frog.json'
    },
    {
      alias: 'spinePaper',
      src: '/colors_res/spine_animations/paper.json'
    },
    {
      alias: 'spineFly',
      src: '/colors_res/spine_animations/frog.json' // wtest why
    },
    // {
    //   alias: 'spineFlower',
    //   src: '/colors_res/spine_animations/flower.json'
    // },

    /* /spine */
    /* bg */
    {  
      alias: 'bgSky',
      src: '/colors_res/Arts/Image/pic-sky1.png'
    },
    {
      alias: 'bgGrass',
      src: '/colors_res/Arts/Image/pic-grass1.png'
    },
    {
      alias: 'bgPool',
      src: '/colors_res/Arts/Image/pic-pool1.png'
    },
    // {
    //   alias: 'bgLotus',
    //   src: '/colors_res/Arts/Image/pic-lotus1.png'
    // },
    {
      alias: 'bgHuapen',
      src: '/colors_res/Arts/Image/pic-huapen1.png'
    },
    {
      alias: 'bgChangyi',
      src: '/colors_res/Arts/Image/pic-changyi1.png'
    },
    {
      alias: 'bgGuolan',
      src: '/colors_res/Arts/Image/pic-guolan1.png'
    },
    /* /bg */
    /* el */
    {
      alias: 'spriteRabbit',
      src: '/colors_res/materials/rabbit1.png'
    },
    {
      alias: 'spriteTiaosepan',
      src: '/colors_res/Arts/Image/pic-tiaosepan2.png'
    },
    {
      alias: 'spriteGreen1',
      src: '/colors_res/Arts/Image/pic-draw-green2.png'
    },
    {
      alias: 'spriteBlue1',
      src: '/colors_res/Arts/Image/pic-draw-blue2.png'
    },
    {
      alias: 'spriteYellow1',
      src: '/colors_res/Arts/Image/pic-draw-yellow2.png'
    },
    {
      alias: 'spriteRed1',
      src: '/colors_res/Arts/Image/pic-draw-red2.png'
    },
    {
        alias: 'spriteGreen1Overlay',
        src: '/colors_res/Arts/frog_overlay.png'
    },
    {
        alias: 'spriteBlue1Overlay',
        src: '/colors_res/Arts/fly_overlay.png'
    },
    {
        alias: 'spriteYellow1Overlay',
        src: '/colors_res/Arts/flower_overlay.png'
    },
    {
        alias: 'spriteRed1Overlay',
        src: '/colors_res/Arts/apple_overlay.png'
    },
    {
      alias: 'spriteMic1',
      src: '/colors_res/Arts/listening/pic-mic1.png'
    },
    {
      alias: 'spriteMic2',
      src: '/colors_res/Arts/listening/pic-mic2.png'
    },
    {
      alias: 'spriteMicCircle1',
      src: '/colors_res/Arts/listening/pic-mic-circle1.png'
    },
    {
      alias: 'spriteMicCircle2',
      src: '/colors_res/Arts/listening/pic-mic-circle2.png'
    },
    {
      alias: 'spriteMicCircle3',
      src: '/colors_res/Arts/listening/pic-mic-circle3.png'
    },
    {
      alias: 'spriteMicRight1',
      src: '/colors_res/Arts/listening/pic-mic-right1.png'
    },
    // {
    //   alias: 'spriteTiaosepan',
    //   src: '/colors_res/Arts/Image/pic-pool1.png'
    // }
    /* /el */
]

const need2loadKey = [
    'spineTree',
    'spineFlower',
    'spineFrog',
    'spinePaper',
    'spineFly',
    // 'spineFlower',
    'bgSky',
    'bgGrass',
    'bgPool',
    // 'bgLotus',
    'bgHuapen',
    'bgChangyi',
    'bgGuolan',
    'spriteRabbit',
    'spriteTiaosepan',
    'spriteGreen1',
    'spriteBlue1',
    'spriteYellow1',
    'spriteRed1',
    'spriteGreen1Overlay',
    'spriteBlue1Overlay',
    'spriteYellow1Overlay',
    'spriteRed1Overlay',
    'spriteMic1',
    'spriteMic2',
    'spriteMicCircle1',
    'spriteMicCircle2',
    'spriteMicCircle3',
    'spriteMicRight1'
]
const soundEffect = {
  'tip': {
    'start': [ // wtest
      // '/colors_res/Sounds/VO/0030_Green.wav',
      // '/colors_res/Sounds/VO/0001_Max is making a.wav',
      // '/colors_res/Sounds/VO/0002_Let’s draw and paint.wav' // wtest backup
    ],
    'draw': [
      '/colors_res/Sounds/VO/0003_Tap on a color.wav',
      '/colors_res/Sounds/VO/0004_Tap here.wav',
      '/colors_res/Sounds/VO/0005_Pick any color..wav'
    ],
    'green': [
      '/colors_res/Sounds/VO/0025_Paint the frog green.wav',

      // '/colors_res/Sounds/VO/0026_Move the paintbrush on.wav', // frog
      // '/colors_res/Sounds/VO/0024_frog.wav',
    ],
    'blue': [
      '/colors_res/Sounds/VO/0034_Paint the butterfly blue.wav'
    ],
    'yellow': [
      '/colors_res/Sounds/VO/0016_Paint the flower yellow.wav'
      // '/colors_res/Sounds/VO/0018_Help me to paint the flower.wav',
      // '/colors_res/Sounds/VO/0016_Paint the flower yellow.wav',
      // '/colors_res/Sounds/VO/0017_Move the paintbrush on.wav', // flower
    ],
    'red': [
      '/colors_res/Sounds/VO/0007_Paint the apple red.wav'
    ]
  },
  'feedback': {
    'drawStart': [
      // '/colors_res/Sounds/VO/0002_Let’s draw and paint.wav',
    ],
    'green': [
      '/colors_res/Sounds/VO/0024_Let’s draw a frog.wav',
    ],
    'greenComplete': [
      '/colors_res/Sounds/VO/0029_Green. The frog is.wav',
      '/colors_res/Sounds/VO/0030_Green.wav',
    ],
    'blue': [
      '/colors_res/Sounds/VO/0033_Let’s draw a butterfly.wav',
      
    ],
    'blueComplete': [
      '/colors_res/Sounds/VO/0038_Blue. The butterfly is.wav',
      '/colors_res/Sounds/VO/0039_Blue.wav'
    ],
    'yellow': [
      '/colors_res/Sounds/VO/0015_Let’s draw a flower.wav',
      
    ],
    'yellowComplete': [
      '/colors_res/Sounds/VO/0020_Yellow. The flower is.wav',
      '/colors_res/Sounds/VO/0021_Yellow.wav'
    ],
    'red': [
      '/colors_res/Sounds/VO/0006_Let’s draw an apple.wav',
      
    ],
    'redComplete': [
      '/colors_res/Sounds/VO/0011_Red. The apple.wav',
      '/colors_res/Sounds/VO/0012_Red.wav'
    ],
    'listen': [
      // '/colors_res/Sounds/VO/0032_Super.wav',
    ],
    'readRight': [
      // '/colors_res/Sounds/VO/0032_Super.wav'
    ],
    'gameComplete': [
      '/colors_res/Sounds/VO/0070_Have a colorful day.wav'
    ]
  },
  'sfx': {
    'action': [
      '/colors_res/Sounds/SFX/0001_调色板.wav',
      '/colors_res/Sounds/SFX/0003_选颜色.wav',
      '/colors_res/Sounds/SFX/0004_画线1.wav',
      '/colors_res/Sounds/SFX/0018_上色4.wav',
      '/colors_res/Sounds/SFX/0010_星星筒.wav'
    ],
    
  },

}
const soundBackground = {
  'default': [
    '/colors_res/Sounds/BGM/mp3/Scene1.mp3'
  ],
  'music': {
    'tapApple': [
      '/colors_res/Sounds/BGM/mp3/Scene2_1.mp3' // 苹果
    ],
    'tapAppleOK': [
      '/colors_res/Sounds/BGM/mp3/Scene2_2.mp3' // 苹果
    ],
    // 'tapFrog': [
    //   '/colors_res/Sounds/BGM/mp3/Scene2_3.mp3' // 青蛙
    // ],
    'tapFrogOK': [
      '/colors_res/Sounds/BGM/mp3/Scene2_3.mp3' // 青蛙
    ],
    'tapLoop': [
      '/colors_res/Sounds/BGM/mp3/Scene2_Interlude Loop.mp3'
    ]
  }
}
const sound2load_wtest = [
      // '/colors_res/Sounds/VO/0001_Max is making a.wav',
      // '/colors_res/Sounds/VO/0002_Let’s draw and paint.wav' // wtest backup
      '/colors_res/Sounds/VO/0003_Tap on a color.wav',
      '/colors_res/Sounds/VO/0004_Tap here.wav',
      '/colors_res/Sounds/VO/0005_Pick any color..wav'
    ]
let appWidth = 2622
let appHeight = 1206
const zoomData = {
  'green': {
    targetX: 2230,
    targetY: 660,
    zoom: 1.3,
  },
  'blue': {
    targetX: appWidth * 2.7 / 4,
    targetY: appHeight / 3,
    zoom: 1.5,
  },
  'yellow': {
    targetX: appWidth / 2 - 300,
    targetY: appHeight / 2 + 200,
    zoom: 1.5,
  },
  'red': {
    targetX: appWidth / 2, // appWidth / 6.6,
    targetY: appHeight / 2, // appHeight / 2.2,
    zoom: 1, // 1.6,
  }
}
export {
  need2load,
  need2loadKey,
  soundEffect,
  soundBackground,
  appWidth,
  appHeight,
  zoomData
}
