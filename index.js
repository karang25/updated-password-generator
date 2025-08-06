//Random Password Generator
function code() {
    function generatePassword(passwordLength, includeLowercase, includeUppercase, includeNumbers, includeSymbols)
     {

        const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
        const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const numberChars = "0123456789";
        const symbolChars = "`!@#$%^&*()_+-=[]~";

        let allowedChars = "";
        let password = "";

        allowedChars += includeLowercase ? lowercaseChars : "";
        allowedChars += includeUppercase ? uppercaseChars : "";
        allowedChars += includeNumbers ? numberChars : "";
        allowedChars += includeSymbols ? symbolChars : "";

    if (passwordLength <= 0) {
            console.log("password length must be atleast 1");
        }


    
    if (allowedChars.length === 0) {
        console.log("at least 1 set of characters needs to be selected");
    }


    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    console.log(allowedChars);




    return password;
}





const passwordLength = document.getElementById("length").value;
const includeLowercase = document.getElementById("lowerCase").checked ? true : false;
const includeUppercase = document.getElementById("upperCase").checked ? true : false;
const includeNumbers = document.getElementById("numbers").checked ? true : false;
const includeSymbols = document.getElementById("symbols").checked ? true : false;






const Password = generatePassword(passwordLength,
    includeLowercase,
    includeUppercase,
    includeNumbers,
    includeSymbols);

console.log(`Generated Password: ${Password}`);

if(includeLowercase ===false && includeNumbers===false && includeSymbols ===false && includeUppercase===false){
    document.getElementById("Password").textContent = `Check Something`; 
}
else if(passwordLength<=0){
    document.getElementById("Password").textContent = `Select Some length`; 
}

else{

document.getElementById("Password").textContent = `Password = ${Password}`;}


}










