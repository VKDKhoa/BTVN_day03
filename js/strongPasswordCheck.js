const reason = [];
let strongPasswordChecker = (password) => {
    const specialChar = "!@#$%^&*()";
    let greaterEqualThan8 = password.length >= 8;
    let upperCaseCheck = false;
    let lowerCaseCheck = false;
    let isNum = false;
    let containSpecial = false;
    for(let i = 0; i < password.length;i++)
    {
        if(password.charCodeAt(i) >= 48 && password.charCodeAt(i) <= 57)
            isNum = true;
        if(password.charCodeAt(i) >= 65 && password.charCodeAt(i) <= 90)
            upperCaseCheck = true;
        if(password.charCodeAt(i) >= 97 && password.charCodeAt(i) <= 122)
            lowerCaseCheck = true;
        if(specialChar.includes(password.at(i)) && containSpecial === false)
            containSpecial = true;
            
    }
    if(!greaterEqualThan8) reason.push("password's length should be at least 8 characters")
    if(!upperCaseCheck) reason.push("password should contain at least 1 uppercase Character");
    if(!lowerCaseCheck) reason.push("password should contain at least 1 lowercase Character");
    if(!isNum) reason.push("password should contain at least 1 number")
    if(!containSpecial) reason.push(`password should contain at least 1 special character: ${specialChar}`)
    return greaterEqualThan8 && upperCaseCheck && lowerCaseCheck && isNum && containSpecial ;
}

const p = "IloveLe3tcode!";
const p2 = "Me+You--IsMyDream";
const p3 = "1aB!";
let isStrong = strongPasswordChecker(p3)
if(isStrong) console.log("Strong password")
else
{
    for(x of reason)
        console.log(x);
}