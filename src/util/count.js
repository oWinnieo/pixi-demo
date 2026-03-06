const count = (func, {
    duration,
    tip
}) => {
    let total = duration
    let t = setInterval(() => {
        // console.log('count', total)
        total -= .5
        if (total === 0) {
            clearInterval(t)
            // console.log('ifInProcess', tip)
            func?.()
        }
    }, 500)
}

export {
    count
}