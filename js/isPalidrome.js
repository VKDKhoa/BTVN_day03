
let isPalindrome = (str) => {
    if(typeof(str) !== "string"){
        return false;
    }
    let str_tmp = str.toLowerCase().replaceAll(" ","");
    for (let i = 0; i < str_tmp.length;i++){
        if(str_tmp.charCodeAt(i) < 65 || 
           (str_tmp.charCodeAt(i) >= 92 && str_tmp.charCodeAt(i) <= 96)||
           str_tmp.charCodeAt(i) > 122)
        {
            str_tmp = str_tmp.replace(str_tmp.at(i),"");
        }
    }
    for(let i = 0; i <= str_tmp.length/2;i++){
        // console.log(i)
        // console.log(str_tmp.at(i));
        if(str_tmp.at(i) !== str_tmp.at(-i-1))
        {
            // console.log(`${str_tmp.at(i)} !== ${str_tmp.at(-i+1)}`);
            return false
        };
    }
    return true;
}
const s = "Race car";
const s1 = "A man, a plan, a canal: Panama";
const s2 = "race a car";
const s3 = " ";
console.log(isPalindrome(s));
