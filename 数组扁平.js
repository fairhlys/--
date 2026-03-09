// 数组扁平是指将一个多维数组转换为一维数组
// 例如：[[1, 2], [3, 4], [5, 6]] 扁平化后变成 [1, 2, 3, 4, 5, 6]
function flatten(arr){
    let res = []
    for(let item of arr){
        if(Array.isArray(item)){
            res = res.concat(flatten(item)) //递归调用 flatten 函数，将嵌套数组扁平化后与 res 数组合并
        } else {
            res.push(item) //如果当前元素不是数组，直接将其添加到 res 数组中
        }
    }
    return res
}
let arr = [[1, 2], [3, [4,5]], [6, 7]]
console.log(flatten(arr)); // [1, 2, 3, 4, 5, 6, 7]


//toString().split(',').map(item => Number(item))，先将数组转换为字符串，然后通过逗号分隔符将字符串分割成一个个元素，最后使用 map 方法将每个元素转换为数字类型。
let arr2 = [[1, 2], [3, [4,5]], [6, 7]]
console.log(arr2.toString()); // "1,2,3,4,5,6,7"
console.log(arr2.toString().split(','))
console.log(arr2.toString().split(',').map(item => Number(item))) // [1, 2, 3, 4, 5, 6, 7]
