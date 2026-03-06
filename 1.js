const loader = PIXI.Loader.shared;
        
        // Load the spine data
        // Using a public spine demo asset
        loader.add('spineBoy', 'https://pixijs.io/examples/examples/assets/spineboy-pro.json');
        
        loader.load((loader, resources) => {
            // Create a new spine boy character
            spineBoy = new PIXI.spine.Spine(resources.spineBoy.spineData);

loader.load('path/to/your/asset.png')
  .then((texture) => {
    // 使用加载的纹理创建精灵
    const sprite = new PIXI.Sprite(texture);
    app.stage.addChild(sprite);
  })