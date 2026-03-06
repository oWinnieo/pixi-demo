import {
    whilePanel,
    brownSling
} from '@/util/basicShape'

const BasicObj = () => {
    const panel = whilePanel()
    const sling1 = brownSling({
      x: 800,
      y: -20
    })
    const sling2 = brownSling({
      x: 1600,
      y: -20
    })
    // app.stage.addChild(panel);
    const containerPanel = new pContainer();
    containerPanel.addChild(panel)
    containerPanel.addChild(sling1)
    containerPanel.addChild(sling2)
    app.stage.addChild(containerPanel);
}

export {
    BasicObj
}