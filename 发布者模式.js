class EventEmit {
    constructor(){ // 中介者模式，发布订阅模式
        this.events = {}
    }
    on(type,fn){ // 发布事件，中介存储
        if(this.events[type]){
            this.events[type].push(fn)
        } else {
            this.events[type] = [fn]
        }
    }
    emit(type,...args){ // 订阅事件，发布者调用
        if(!this.events[type]){
            return
        } else {
            this.events[type].forEach(element => { element(...args) });
        }
    }
    cancel(type,fn){ // 取消订阅事件
        if(!this.events[type]){
            return
        } else {
            this.events[type] = this.events[type].filter(element => element !== fn)
        }
    }
}
let foo = new EventEmit()
let fn1 = () => console.log('11');
let fn2 = () => console.log('22');
foo.on('11',fn1)
foo.on('22',fn2)
foo.emit('11')
foo.emit('22')
foo.cancel('11',fn1)
foo.emit('11')
foo.emit('22')
