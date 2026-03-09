//obj[Symbol.iterator] 是一个特殊的属性，它是一个函数，返回一个迭代器对象。迭代器对象有一个 next() 方法，每次调用 next() 方法都会返回一个包含 value 和 done 两个属性的对象。value 属性表示当前迭代的值，done 属性表示迭代是否完成。当 done 为 true 时，表示迭代完成，value 的值可以忽略。
// const arr = [1, 2, 3];
// const iterator = arr[Symbol.iterator]();
// console.log(iterator.next()); // { value: 1, done: false }
// console.log(iterator.next()); // { value: 2, done: false }
// console.log(iterator.next()); // { value: 3, done: false }
// console.log(iterator.next()); // { value: undefined, done: true }
let obj = { a: 1, b: 2, c: 3 }
obj[Symbol.iterator] = function () {
    let index = 0;
    let values = Object.values(this)//得到对象的值组成的数组
    return {
        next: () => {
            if (index < values.length) {
                return { value: values[index++], done: false }
            } else {
                return { value: undefined, done: true }
            }
        }
    }
}
let objIterator = obj[Symbol.iterator]()
console.log(objIterator.next()); // { value: 1, done: false }
console.log(objIterator.next()); // { value: 2, done: false }
console.log(objIterator.next()); // { value: 3, done: false }
console.log(objIterator.next()); // { value: undefined, done: true }

//还可以使用数组的迭代器来实现对象的迭代器
let obj2 = { a: 1, b: 2, c: 3 }
obj2[Symbol.iterator] = function () {
    return Object.values(this)[Symbol.iterator]()//得到对象的值组成的数组，然后返回这个数组的迭代器
}
let obj2Iterator = obj2[Symbol.iterator]()
console.log(obj2Iterator.next()); // { value: 1, done: false }
console.log(obj2Iterator.next()); // { value: 2, done: false }
console.log(obj2Iterator.next()); // { value: 3, done: false }
console.log(obj2Iterator.next()); // { value: undefined, done: true }


//利用生成器函数实现对象的迭代器
let obj3 = { a: 1, b: 2, c: 3 }
obj3[Symbol.iterator] = function* () {
    for(let key of Object.keys(this)){ //得到对象的键组成的数组，然后遍历这个数组
        yield [key,this[key]] //yield 关键字用于暂停和恢复一个生成器函数的执行。当生成器函数被调用时，它返回一个迭代器对象。每次调用迭代器对象的 next() 方法时，生成器函数会从上次暂停的地方继续执行，直到遇到下一个 yield 语句或者函数结束。yield 后面的表达式会被计算并作为 next() 方法返回的 value 属性的值，而 done 属性则表示生成器函数是否已经执行完毕。
    }
}
for(let [key,value] of obj3){ //使用 for...of 循环来遍历对象的迭代器，每次迭代都会得到一个包含键和值的数组
    console.log(key,value); // 输出: a 1, b 2, c 3
}