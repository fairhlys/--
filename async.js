//利用生成器手写async
function request(data) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(data);
        }, 1000);
    });
}
function* getdata () {
    const data1 = yield request('1');
    console.log('data:',data1);
    const data2 = yield request('2');
    console.log('data:', data2+data1);
    const data3 = yield request('3');
    console.log('data:', data3+data2+data1);
}
function _async(gen){
    const g = gen()
    function next(data){
        const result = g.next(data)
        if(result.done) return result.value
        result.value.then((data)=>{
            next(data)
        })
    }
    next()
}
// const gen = getdata()
// gen.next().value.then((datat1) => {
//     gen.next(datat1).value.then((datat2) => {
//         gen.next(datat2).value.then((datat3) => {
//             gen.next(datat3)
//         })
//     })
// })

_async(getdata)