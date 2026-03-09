//new本质上是创建一个新对象并将其原型指向构造函数的prototype属性
function _new(fn,...args){
    let obj = {}
    obj.__proto__ = fn.prototype //将新对象的原型指向构造函数的prototype属性
    let result = fn.apply(obj,args) //将构造函数的this指向新对象，并传入参数执行构造函数
    return typeof result === 'object' ? result : obj //如果构造函数返回一个对象，则返回这个对象，否则返回新对象
}
function Person(name,age){
    this.name = name
    this.age = age
    this.target = new.target
}
let p1 = _new(Person,'张三',18)
console.log(p1);
console.log(p1.__proto__ === Person.prototype);
//判断对象是new出来的还是普通对象，可以通过判断对象的原型链是否包含构造函数的prototype属性来实现。
console.log(p1 instanceof Person); // instanceof 运算符可以判断一个对象是否是另一个对象的实例，底层原理是通过判断对象的原型链是否包含构造函数的prototype属性来实现的。

//还可以根据对象的target属性来判断对象是new出来的还是普通对象，new出来的对象会有一个target属性指向构造函数，而普通对象没有这个属性。
const p2 = new Person('李四', 20);
console.log(p2.target === Person); // new出来的对象会有一个target属性指向构造函数，而普通对象没有这个属性。
