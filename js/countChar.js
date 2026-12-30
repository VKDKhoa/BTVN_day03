let countChar = (s) => {
    let res = {};
    for(let i = 0; i < s.length;i++){
        let count = 0;
        let key = s.at(i);
        if(key in res) continue;
        for(let j = i; j < s.length;j++){
            if(s.at(j) === key) count++;
        }
        res[key] = count;
    }
    return res;
}

const s = "hello";
const s1 = "tree";
const s2 = "cccaaa";
const s3 = "Aabb";
console.log(countChar(s));