function BFS(node){
    let queue = [node]
    while(queue.length){
        let current = queue.shift()
        console.log(current.value);
        if(current.left){
            queue.push(current.left)
        }
        if(current.right){
            queue.push(current.right)
        }
    }
}

//用队列模拟BFS，先访问根节点，再访问根节点的左右子树，再访问左右子树的左右子树，以此类推。
function BFSQueue(node){
    let queue = [node]
    let ans = []
    while(queue.length){
        let arr = []
        let len = queue.length
        for(let i = 0;i<len;i++){
            let item = queue.shift()
            let children = item.children
            arr.push(item.value)
            for(let j = 0;j<children.length;j++){
                queue.push(children[j])
            }
        }
        ans.push(arr)
    }
    return ans
}