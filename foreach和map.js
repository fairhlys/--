let arr = [1,2,3,4,5]
arr.forEach((val,index,arr)=> {
    console.log(val,index,arr);
})//forEach 方法接受一个回调函数作为参数，这个回调函数会在数组的每个元素上执行一次，回调函数接受三个参数：当前元素的值、当前元素的索引和原数组本身。

Array.prototype._forEach = function(callback) {
    for(let i = 0;i<this.length;i++){ //this 指向调用 _forEach 的数组对象
        callback(this[i],i,this)
    }//无返回值
}
arr._forEach((val,index,arr)=> {
    console.log(val,index,arr);
})



let newArr = arr.map((val,index,arr) => {
    return val * 2
})//map 方法接受一个回调函数作为参数，这个回调函数会在数组的每个元素上执行一次，并返回一个新的数组，新的数组中的元素是回调函数的返回值。回调函数接受三个参数：当前元素的值、当前元素的索引和原数组本身。

Array.prototype._map = function(callback){
    let newArr = []
    for(let i = 0;i<this.length;i++){ //this 指向调用 _map 的数组对象
        newArr.push(callback(this[i],i,this))
    }
    return newArr //返回一个新的数组，新的数组中的元素是回调函数的返回值
}


let sum = arr.reduce((acc,val,index,arr) => {
    return acc + val
},0) //reduce 方法接受一个回调函数和一个初始值作为参数，这个回调函数会在数组的每个元素上执行一次，并返回一个最终的结果。回调函数接受四个参数：累积器的当前值、当前元素的值、当前元素的索引和原数组本身。初始值是可选的，如果不提供，reduce 会使用数组的第一个元素作为初始值，并从第二个元素开始执行回调函数。

Array.prototype._reduce = function(callback,initialValue){
    let acc = initialValue === undefined ? this[0] : initialValue //如果不提供初始值，reduce 会使用数组的第一个元素作为初始值，并从第二个元素开始执行回调函数。
    for(let i = initialValue === undefined ? 1 : 0;i<this.length;i++){
        acc = callback(acc,this[i],i,this)
    }
    return acc
}