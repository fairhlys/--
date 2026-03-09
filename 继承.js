//继承
function Parent(name) {
    this.name = name;
}

Parent.prototype.sayName = function() {
    console.log(this.name);
};

function Child(name, age) {
    Parent.call(this, name); // 调用父构造函数
    this.age = age;
}

// 设置子类的原型指向父类的原型
Child.prototype = Object.create(Parent.prototype); // 创建一个新的对象，这个对象的原型指向 Parent.prototype，然后将这个对象赋值给 Child.prototype，这样 Child.prototype 就继承了 Parent.prototype 上的方法
Child.prototype.constructor = Child;

Child.prototype.sayAge = function() {
    console.log(this.age);
};

let child = new Child("张三", 10);
child.sayName(); // 输出: 张三
child.sayAge();  // 输出: 10