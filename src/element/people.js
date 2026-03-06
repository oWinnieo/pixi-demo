import * as PIXI from 'pixi.js';
let pSprite = PIXI.Sprite
const People = ({ res, id }) => {
    const spriteRabbit = pSprite.from(res[id]);
      // spriteRabbit.width = app.screen.width * 1.2;
      // spriteRabbit.height = app.screen.height / 1.5;
      spriteRabbit.x = 90;
      spriteRabbit.y = 450;
      return spriteRabbit
}
export {
    People
}