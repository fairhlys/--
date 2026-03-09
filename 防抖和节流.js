//防抖是多次点击但是只执行最后一次，节流是多次点击但是每隔一段时间执行一次

//防抖
function debounce(fn,delay){
    let timer = null
    return function(...args){
        if(timer){
            clearTimeout(timer)
        }
        timer = setTimeout(() => {
            fn.apply(this, args)
        }, delay);
    }
}


//节流
function throttle(fn,delay){
    let lastTime = 0
    return function(...args){
        let now = Date.now()
        if(now - lastTime >= delay){
            fn.apply(this, args)
            lastTime = now
        }
    }
}