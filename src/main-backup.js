子组件如下:
const Collect = async ({
}) => {
    const zoomReset = () => {
        console.log('aha')
    }
    return {
        zoomReset
    }
}
export {
    Collect
}

父组件如下, import 子组件
import { Collect } from '@/scene/collectArea'


const loadData = async () => {}
async function loadSpine() {
  
  loadData()
  
  function setup () {
    console.log('setup!')
  }
}


要在父组件里面访问子组件Collect 里面的zoomReset方法,怎么写

/* Mask *
        const maskEl1 = Mask({ app })
        app.stage.addChild(maskEl1);
        const maskEl2 = Mask({ app })
        app.stage.addChild(maskEl2);
        /* /Mask */
        