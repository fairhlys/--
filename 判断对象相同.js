// for...of 语句执行一个循环，该循环处理来自可迭代对象的值序列。它比 for...in 语句更适合用于数组和其他可迭代对象，因为它直接访问值而不是键。


//判断对象相同
//1.判断两个对象内存地址是否相同
let obj1 = { a: 1,b:{ c:2 } }
let obj2 = { a: 1,b:{ c:2 } }
console.log(obj1 === obj2); // false，obj1 和 obj2 是两个不同的对象，它们在内存中占用不同的地址，所以它们不相等
//2.json.stringify()，将对象转换为 JSON 字符串进行比较，但这种方法有局限性，不能比较函数、undefined、Symbol 等特殊值，并且属性的顺序也会影响结果
console.log(JSON.stringify(obj1) === JSON.stringify(obj2)); // true，obj1 和 obj2 的 JSON 字符串表示相同，所以它们被认为是相等的


//2.长度和指判断,但是这种方法也有局限性，不能比较函数、undefined、Symbol 等特殊值，并且属性的顺序也会影响结果
function isEqual(obj1, obj2){
    let keys1 = Object.keys(obj1)
    let keys2 = Object.keys(obj2)
    if(keys1.length !== keys2.length) return false //如果两个对象的属性数量不同，直接返回 false
    for(let key of keys1){
        if(obj1[key] instanceof Object && obj2[key] instanceof Object){ //如果属性值是对象，递归调用 isEqual 函数进行比较
            if(!isEqual(obj1[key], obj2[key])) return false
        } else if(obj1[key] !== obj2[key]){ //如果属性值不是对象，直接比较值是否相等
            return false
        }
    }
    return true
}
console.log(isEqual(obj2,obj1));



//对象去重
let arr = [{ a: 1 }, { a: 1 }, { a: 2 }]
let uniqueArr = []
function foo(arr){
    arr.reduce((pre,cur)=>{
        let is = true
        for(let item of pre){
            if(isEqual(item,cur)){
                is = false
                break
            }
        }
        if(is){
            pre.push(cur)
        }
        return pre
    },uniqueArr)
}
foo(arr)
console.log(uniqueArr)