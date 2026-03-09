//promise.all()方法接受一个promise对象的数组，返回一个新的promise对象。只有当数组中的所有promise对象都成功时，新的promise对象才会成功，并且返回一个包含所有成功结果的数组。如果其中任何一个promise对象失败了，新的promise对象就会失败，并且返回那个失败的原因。
// Promise.all([promise1, promise2, promise3])
//   .then(results => {
//     console.log(results); // [result1, result2, result3]
//   })
//   .catch(error => {
//     console.error(error); // 如果有任何一个promise失败了，就会执行这里的代码
//   });


//实现一个简单的Promise.all()方法
function myPromiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let completed = 0;

    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then(result => {
          results[index] = result;
          completed++;

          if (completed === promises.length) {
            resolve(results);
          }
        })
        .catch(error => {
          reject(error);
        });
    });
  });
}

//promise.any()方法接受一个promise对象的数组，返回一个新的promise对象。新的promise对象会在数组中的第一个promise对象成功时就会成功，并且返回那个成功的结果。如果数组中的所有promise对象都失败了，新的promise对象才会失败，并且返回一个包含所有失败原因的数组。
function myPromiseAny(promises){
  return new Promise((resolve, reject) => {
    let results = []
    let rejectCount = 0
    promises.forEach((promise, index) => {
      Promise.resolve(promise).then((res) => {
        resolve(res)
      }).catch(err => {
        results[index] = err
        rejectCount++
        if(rejectCount === promises.length){
          reject(results)
        }
      })
    })
  })
}

const p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('p1 resolved');
  }, 1000);
});

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject('p2 rejected');
  }, 500);
});
const p3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject('p3 rejected');
  }, 1500);
});

const all1 = myPromiseAll([p1, p2, p3]);
all1.then(results => {
  console.log('myPromiseAll results:', results);
}).catch(error => {
  console.error('myPromiseAll error:', error);
});

const any1 = myPromiseAny([p1, p2, p3]);
any1.then(result => {
  console.log('myPromiseAny result:', result);
}).catch(error => {
  console.error('myPromiseAny error:', error);
});



//promise.race方法接受一个promise对象的数组，返回一个新的promise对象。新的promise对象会在数组中的第一个promise对象成功或失败时就会成功或失败，并且返回那个成功或失败的结果。
function myPromiseRace(promises) {
  return new Promise((resolve, reject) =>{
    promises.forEach((promise) => {
      Promise.resolve(promise).then((res)=>{
        resolve(res)
      }).catch((err)=>{reject(err)
      })
    } )
  } )
}
const race1 = myPromiseRace([p1, p2, p3]);
race1.then(result => {
  console.log('myPromiseRace result:', result);
}).catch(error => {
  console.error('myPromiseRace error:', error);
});

//promise.settled()方法接受一个promise对象的数组，返回一个新的promise对象。新的promise对象会在数组中的所有promise对象都成功或失败时就会成功，并且返回一个包含所有结果的数组。每个结果都是一个对象，包含 status 和 value 或 reason 两个属性。status 属性表示该 promise 对象是成功还是失败，value 属性表示成功的结果，reason 属性表示失败的原因。
function myPromiseSettled(promises){
  return new Promise((resolve, reject) => {
    promises.forEach((promise, index) => {
      Promise.resolve(promise).then((res)=>{
        promises[index] = {status:'fulfilled',value:res}
      }).catch((err)=>{
        promises[index] = {status:'rejected',reason:err}
      }).finally(()=>{
        if(index === promises.length - 1){
          resolve(promises)
        }
      })
    })
  })
}

const settled1 = myPromiseSettled([p1, p2, p3]);
settled1.then(results => {
  console.log('myPromiseSettled results:', results);
}).catch(error => {
  console.error('myPromiseSettled error:', error);
});