//浅拷贝的问题
let obj1 = { a: 1, b: 2 };
let obj2 = { ...obj1 }; // 浅拷贝 这里的赋值是值类型的赋值，基本数据类型是值类型
obj2.a = 3;
console.log(obj1.a); // 1，原对象的属性没有被修改
console.log(obj2.a); // 3，新对象的属性被修改

let arr = [1, 2, [3, 4]]
let newArr = arr.slice(0); // 浅拷贝 [3,4]的赋值是引用类型的赋值，复制的是地址
newArr[2][0] = 5;
console.log(arr[2][0]); // 5，原数组的嵌套数组被修改
console.log(newArr[2][0]); // 5，新数组的嵌套数组被修改

// 基本类型 → 复制值
// 引用类型 → 复制地址


//解决办法：
//1. JSON.parse(JSON.stringify(obj))，但是不能复制函数和正则表达式等特殊对象
//2. structuredClone(obj)，可以复制正则、Map、Set、Date 等对象，但是不能复制函数，且不兼容IE浏览器
const obj3 = {
    a: () => console.log('a'),
    b: /\d+/,
    c: { d: 1 }
};
// 先把函数拿出来，再克隆可克隆部分
const { a, ...cloneablePart } = obj3;
const newObj3 = structuredClone(cloneablePart);
newObj3.a = a; // 函数按引用赋值

newObj3.a(); // a
console.log(newObj3.b.test('123')); // true
console.log(newObj3.c === obj3.c); // false，说明 c 是深拷贝

//3. 手动递归实现深拷贝
function deepClone(obj, hash = new WeakMap()) {
    if (obj === null) return null;
    if (typeof obj !== 'object') return obj;
    if (hash.has(obj)) return hash.get(obj); // 处理循环引用
    const cloneObj = Array.isArray(obj) ? [] : {};
    hash.set(obj, cloneObj);
    for (let key in obj) {
        if (Object.hasOwn(obj, key)) { //只复制对象自己的属性, 不复制原型链上的属性    
            cloneObj[key] = deepClone(obj[key], hash);
        }
    }
    return cloneObj;
}
const obj4 = deepClone(obj3);
console.log(obj4);


//4.messageChannel，利用浏览器的消息机制实现深拷贝，兼容性较好，可以复制函数，但不能复制正则、Map、Set、Date 等对象
function deepCloneMessageChannel(obj) {
    return new Promise((resolve) => {
        const { port1, port2 } = new MessageChannel();
        port2.onmessage = (event) => resolve(event.data);
        port1.postMessage(obj);// 发送消息时会触发 structuredClone 来复制 obj，然后在 port2.onmessage 中接收复制后的对象
    });
}
deepCloneMessageChannel(obj3).then((newObj) => {
    console.log(newObj);
    newObj.a(); // a
    console.log(newObj.b); // undefined，正则对象无法复制
    console.log(newObj.c === obj3.c); // false，说明 c 是深拷贝
});



