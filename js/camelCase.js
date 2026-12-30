let toCamelCase = (str) => {
    let camelCase = str;
    camelCase = camelCase.replaceAll("_", " ");
    camelCase = camelCase.replaceAll("-", " ");
    let arr = camelCase.split(""); // split tao mang moi
    for(let i = 0; i < arr.length;i++){
        if(arr[i] === " "){
            // console.log(arr[i+1]);
            arr[i+1] = arr[i+1].toUpperCase()
            // console.log(arr[i+1]);
        }    
        
    }
    camelCase = arr.join("")
    camelCase = camelCase.replaceAll(" ","");
    return camelCase;
}

let s = "snake_case";
let s1 = "kebab-case";
let s2 = "data_user_name"
console.log(toCamelCase(s2))