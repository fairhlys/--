// Promise.resolve(value) 的作用是：
// 创建一个已经成功（fulfilled）的 Promise,还可以将一个非 Promise 的值转换为 Promise 对象。
// 如果 Promise.resolve(x) 的参数 x 本身就是一个 Promise，并且是同一个构造函数的 Promise，那么直接返回这个 Promise。这是promise的机制，其次，resolve的值传入then，可以作为默认参数传入
//所以promise.resolve(1).then(console.log)会输出1
const p = Promise.resolve(5)
p.then(v => console.log(v)) // 输出: 5

// 如果参数 本身就是 Promise：
const p1 = Promise.resolve(1)
Promise.resolve(p1).then(console.log) // 输出: 1 因为 p1 已经是一个 Promise 对象了，所以 Promise.resolve(p1) 直接返回 p1 本身。
//这里的第一个promise.resolve(p1) 返回的就是 p1 本身，所以它的状态和结果都与 p1 一样，最终输出 1。

Promise.resolve().then(() => {
    return Promise.resolve(1)
}).then(console.log) // 输出: 1 因为 then 的回调函数返回了一个 Promise 对象，Promise.resolve 会自动等待这个 Promise 的结果，并采用它的最终状态，所以最终输出 1。

// 这里是promise扁平化的一个例子。
// 如果参数是一个 thenable 对象（即具有 then 方法的对象）：
const thenable = {
  then: function(resolve, reject) {
    resolve('thenable resolved');
  }
};
Promise.resolve(thenable).then(console.log) // 输出: 'thenable resolved' 因为 thenable 是一个 thenable 对象，Promise.resolve 会调用它的 then 方法，并将 resolve 和 reject 作为参数传入。这里是promise扁平化的另一个例子。


// Promise 自动扁平化是 Promise 的解析机制。

// 当 Promise 的  then 返回值是 Promise 时，
// 新的 Promise 不会返回 Promise 嵌套结构，
// 而是会自动等待这个 Promise 的结果，then 返回的 Promise 会等待 return 的 Promise 完成
// 如果 then 返回的是 Promise，那么新的 Promise 会等待这个 Promise 的结果，并把它的 resolve 值传给下一个 then。
// 并采用它的最终状态。

// 因此 Promise < Promise < T >> 会自动变成 Promise < T >。

Promise.resolve()
    .then(() => 1) 
    .then(2)
    .then(Promise.resolve(3))
    .then(console.log)

// then 的参数必须是 函数。
// promise.then(onFulfilled, onRejected)
// 如果你传的 不是函数：
// .then(2)  或者  .then(Promise.resolve(3))
// JS 会 自动忽略它。


//promise的创建
const p3 = new Promise((resolve, reject) => {
})
//这里p3一创建就要执行回调函数，所以在new Promise()的时候就会执行回调函数中的代码。这个回调函数会立即执行，并且会传入两个参数：resolve 和 reject。这两个参数都是函数，可以用来改变 Promise 的状态。当你调用 resolve(value) 时，Promise 的状态会变为 fulfilled，并且 value 会成为这个 Promise 的结果。当你调用 reject(reason) 时，Promise 的状态会变为 rejected，并且 reason 会成为这个 Promise 的失败原因。
//要想不是的例如请求之类的操作立刻执行，那就用函数包裹promise的创建，例如：
function createPromise(url) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(`Promise resolved for URL: ${url}`);
        }, 1000);
    });
}
const requestdata = [1,2,3,4,5]
const promises = requestdata.map(item => () => createPromise(item));// 这样就不会在创建 Promise 的时候立刻执行，而是等到调用 promises 中的 Promise 时才会执行。
