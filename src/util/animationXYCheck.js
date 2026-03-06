// import { Spine } from '@esotericsoftware/spine-pixi';

// async function analyzeAllAnimations(app, spineData) {
//   const spineObj = new Spine(spineData);

//   app.stage.addChild(spineObj);

//   const result = {};

//   for (const anim of spineData.animations) {
//     const name = anim.name;

//     spineObj.state.setAnimation(0, name, false);
//     spineObj.update(0.016); // 模拟播放一帧，让动画影响骨骼

//     // getBounds() 必须动画生效后再调用
//     const bounds = spineObj.getBounds();

//     result[name] = {
//       offset: { x: bounds.offset.x, y: bounds.offset.y },
//       size: { x: bounds.size.x, y: bounds.size.y }
//     };

//     console.log(`[${name}] bounds:`, result[name]);
//   }

//   app.stage.removeChild(spineObj); // 如果只是分析，不需要显示
//   return result;
// }

// export { analyzeAllAnimations }