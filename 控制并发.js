//浏览器最多支持同时进行6个请求，如果超过这个数量，后续的请求就会被放到一个队列中，等待前面的请求完成后再进行。这就是浏览器的并发限制机制，可以避免过多的请求导致网络拥堵和性能问题。

//在JavaScript中，可以使用Promise.all()方法来实现多个异步操作的并发执行。Promise.all()方法接受一个包含多个Promise对象的数组，返回一个新的Promise对象。当数组中的所有Promise对象都成功时，新的Promise对象才会成功，并且返回一个包含所有成功结果的数组。如果其中任何一个Promise对象失败了，新的Promise对象就会失败，并且返回那个失败的原因。

class PromisePool {
    constructor(maxConcurrency, fn) {
        this.maxConcurrency = maxConcurrency; // 最大并发数
        this.currentConcurrency = 0; // 当前并发数
        this.queue = [];// 存储待执行的任务
    }
    add(task){ //这里的task在外面传入的时候应该是个函数，比如 () => request(url)，这样在run方法中就可以直接调用task()来执行这个任务
        return new Promise((resolve,reject)=>{
            this.queue.push({task,resolve,reject})
            this.run()
        })
    }
    run(){
        while(this.currentConcurrency < this.maxConcurrency && this.queue.length){
            const { task, resolve, reject } = this.queue.shift()
            this.currentConcurrency++
            task().then(resolve).catch(reject).finally(() => {                
                this.currentConcurrency--
                this.run() // 任务完成后继续执行下一个任务
            })  
    }}
    getStatus(){
        return {
            currentConcurrency: this.currentConcurrency,
            queueLength: this.queue.length,
            maxConcurrency: this.maxConcurrency
        }
    }
}



const URLS = [1,2,3,4,5,6,7,8,9,10]
//模拟异步请求
function request(url) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`请求${url}完成`);
            resolve(url);
        }, 1000);
    });
}
const allRequest = URLS.map(url => () => request(url)) //把每个请求封装成一个函数，返回一个函数数组
const pool = new PromisePool(3) //创建一个PromisePool实例，设置最大并发数为3
allRequest.forEach(task => {
    pool.add(task).then(result => {
        console.log(`任务${result}完成`);
        console.log(pool.getStatus());
        
    }).catch(error => {
        console.error(`任务${error}失败`);
    })
})
