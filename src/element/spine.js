
import { Spine } from 'pixi-spine';

const setPlayTimes = ({
    // func,
    spineEl,
    animaName,
    count,
}) => {
    let playCount = 0;
    const maxPlays = count;

    spineEl.state.setAnimation(0, animaName, false);

    // 每次动画播放完会触发 complete 事件
    spineEl.state.addListener({
    complete: (trackEntry) => {
        playCount++;
        if (playCount < maxPlays) {
        spineEl.state.addAnimation(0, animaName, false, 0); // 排队播放下一次
        // func()
        }
    }
    });
}

const SpineEl = ({
    type, // wtest
    app,
    res,
    id,
    animaName,
    animaTap,
    repeat,
    scale,
    x,
    y,
    play,
    onAniPlayComplete,
    status,
    onClick // wtest here do click event
}) => {
    // if (type === 'wtest') {
    //     const tarEl = new Spine(res[id].spineData);
    //     tarEl.state.setAnimation(0, animaName, true);
    //     tarEl.position.set(-200, 1400);
    //     tarEl.interactive = true
    //     tarEl.buttonMode = true

    //     tarEl.on('pointertap', () => {
    //         tarEl.state.setAnimation(0, animaTap, true);
    //     });
    //     return tarEl
    // }
    const tarEl = new Spine(res[id].spineData); // ✅ 注意：res 是资源包，包含 spineData 等字段
    tarEl.scale.set(scale ? scale : 1);
    // tarEl.position.set(app.screen.width / 2, app.screen.height);
    if (play) {
        // 设置动画（但不播放）
        tarEl.state.setAnimation(0, animaName, false); // 第三个参数 false 表示不循环
        tarEl.update(0); // 手动推进一帧逻辑（避免某些动画自动走）

        // 然后暂停在第一帧
        tarEl.state.tracks[0].trackTime = 0; // 强制回到第一帧
        tarEl.state.tracks[0].timeScale = 0; // 冻结播放
    } else if (!repeat || repeat === -1) {
        tarEl.state.setAnimation(0, animaName, true);
    } else {
        setPlayTimes({
            spineEl: tarEl,
            animaName: animaName,
            count: repeat
        })
    }
    tarEl.x = x ? x : 0;
    tarEl.y = y ? y : 0;
    // app.stage.addChild(tarEl);
    if (onAniPlayComplete) {
        const trackEntry = tarEl.state.setAnimation(0, animaName, false);
        trackEntry.listener = {
            complete: () => {
                onAniPlayComplete?.({
                    type: 'ori',
                    self: tarEl,
                    animaName
                })
                // app.stage.removeChild(tarEl);

                // 可选：销毁释放资源
                // tarEl.destroy({ children: true, texture: true, baseTexture: true });
            }
        };
        // tarEl.state.addListener({
        //     complete: function () {
                
        //     }
        // })
    }
    tarEl.interactive = true;
    tarEl.buttonMode = true;
    // console.log('tarEl', tarEl, 'animaName', animaName)

    tarEl.on('pointertap', () => {
        if (status === 'colorIdle') {
            const tapAnima = tarEl.state.setAnimation(0, animaTap, false);
            tapAnima.listener = {
                complete: () => {
                    onAniPlayComplete?.({
                        type: 'afterClick',
                        self: tarEl,
                        animaName: animaTap
                    })
                    // app.stage.removeChild(tarEl);

                    // 可选：销毁释放资源
                    // tarEl.destroy({ children: true, texture: true, baseTexture: true });
                }
            };
            if (typeof onClick === 'function') {
                onClick(self);
            }
        }
    });
    
    return tarEl
}

export {
    SpineEl
}


/* wtest ok1 *
PIXI.Assets.load('/colors_res/spine_animations/tree.json').then((res) => {
    const spine = new Spine(res.spineData); // ✅ 注意：res 是资源包，包含 spineData 等字段
    spine.scale.set(1);
    spine.position.set(app.screen.width / 2, app.screen.height);
    spine.state.setAnimation(0, 'idle_tree', true);
    app.stage.addChild(spine);
  });
/* /wtest ok1 */
/* wtest ok 2 */
// PIXI.Assets.add('spineTree', '/colors_res/spine_animations/tree.json');
  // PIXI.Assets.load('spineTree').then((res) => {
  //   const spine = new Spine(res.spineData); // ✅ 注意：res 是资源包，包含 spineData 等字段
  //   spine.scale.set(1);
  //   spine.position.set(app.screen.width / 2, app.screen.height);
  //   spine.state.setAnimation(0, 'idle_tree', true);
  //   app.stage.addChild(spine);
  // });
/* /wtest ok 2 */