const { useCallback } = require("react");

let a = function() {
    console.log(this.name);
}
let fn = {
    a:a,
    name:'fn'
}
fn.a() // fn.a() 中 this 指向 fn 对象

let b = a.bind({ name: 'bind' })
b() // bind 方法创建一个新的函数，这个新函数的 this 被绑定到 bind 方法的第一个参数上，所以 b() 中 this 指向 { name: 'bind' } 对象

let c = a.bind({ name: 'bind1' }).bind({ name: 'bind2' })
c() // bind 方法创建一个新的函数，这个新函数的 this 被绑定到 bind 方法的第一个参数上，所以 c() 中 this 仍然指向 { name: 'bind1' } 对象，第二次 bind 不会改变 this 的指向


Function.prototype._apply = function(newThis, args) {
    let fn = Symbol()
    newThis[fn] = this; // 将函数作为对象的属性,这里的this指向调用 _apply 的函数
    Object.defineProperty(newThis, fn, { // 设置属性不可枚举
        enumerable: false
    })
    let result = newThis[fn](...args); // 调用函数并传入参数
    delete newThis[fn];//删除临时属性，仅仅返回函数的执行结果，不修改原对象
    return result; // 返回函数的执行结果
}

// 原生 apply 做了什么
// fn.apply(thisArg, argsArray)
// 作用是：
// 改变函数的 this
// 执行函数
// 参数是数组形式
// 函数作为对象的方法调用时，this 指向这个对象

//call和apply差不多，区别在于参数传递方式不同，call 是逐个传递参数，而 apply 是以数组的形式传递参数。
Function.prototype._call = function(newthis,...args){ //区别就在这儿，call 是逐个传递参数，而 apply 是以数组的形式传递参数。
    let fn = Symbol()
    newthis[fn] = this
    Object.defineProperty(newthis,fn,{
        enumerable:false
    })
    let result = newthis[fn](...args)
    delete newthis[fn]
    return result
}
//bind 和 call/apply 的区别在于，bind 返回一个新的函数，而 call/apply 直接调用函数。bind 不会立即执行函数，而是返回一个新的函数，这个新函数的 this 被绑定到 bind 方法的第一个参数上，后续调用这个新函数时，this 就会指向这个绑定的对象。而 call/apply 则是直接调用函数，并且可以传入参数。
//call/apply 可以理解为对象调用函数,把函数临时挂到对象上。而bind是创建一个新的包装函数，绑定 this 和参数，返回这个新函数。bind 不会修改原函数，而是返回一个新的函数，这个新函数的 this 被绑定到 bind 方法的第一个参数上，后续调用这个新函数时，this 就会指向这个绑定的对象。而 call/apply 则是直接调用函数，并且可以传入参数。
Function.prototype._bind = function(newthis,...args){
    let fn = this
    return function(...rest){
        return fn.apply(newthis,[...args,...rest])
    }
}

// new 的优先级 > bind,所以 new 绑定的 this 会覆盖 bind 绑定的 this。
function Person(name) {
    this.name = name;
}
const BoundPerson = Person.bind({ name: 'bind' });//此时的BoundPerson 是一个新的函数，这个新函数的 this 被绑定到 { name: 'bind' } 对象上
const person = new BoundPerson('new');
console.log(person.name); // 输出 'new'，说明 new 绑定的 this 覆盖了 bind 绑定的 this