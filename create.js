//create的作用是创建一个新对象，并将这个新对象的原型指向传入的对象。它的实现可以通过创建一个空函数，并将这个空函数的原型指向传入的对象，然后创建一个新对象，这个新对象的原型就会指向传入的对象。
function _create(proto){
    let fn = function(){} //创建一个空函数
    fn.prototype = proto //将空函数的原型指向传入的对象
    let obj = new fn() //创建一个新对象，这个新对象的原型指向传入的对象
    return obj //这样得到的 obj 就是一个新对象，它的原型指向传入的对象 proto
}
let obj1 = { name: 'obj1' }
let obj2 = _create(obj1)
console.log(obj2.name); // obj2 的原型指向 obj1，所以 obj2 可以访问 obj1 的属性 name，输出 'obj1'
console.log(obj2.__proto__ === obj1); // true，obj2 的原型指向 obj1，所以 obj2.__proto__ === obj1 返回 true
console.log(obj2 instanceof _create); // false，obj2 是通过 _create 函数创建的，但它的原型链上没有 _create.prototype，所以 obj2 instanceof _create 返回 false
console.log(obj2 instanceof Object); // true，obj2 的原型链上有 Object.prototype，所以 obj2 instanceof Object 返回 true
//instanceof 运算符用于检测构造函数的 prototype 属性是否出现在某个实例对象的原型链上。其返回值是一个布尔值。object instanceof constructor