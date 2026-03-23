const readlineSync = require("readline-sync");

let isValid = false;

while (!isValid) {
    let password = readlineSync.question("Enter a password: ");

    let hasUpperCase = false;
    let hasNumber = false;

    if (password.length < 8) {
        console.log("Password must be at least 8 characters long.");
        continue;
    }

    for (let char of password) {
        if (char >= "A" && char <= "Z") {
            hasUpperCase = true;
        }
        if (char >= "0" && char <= "9") {
            hasNumber = true;
        }
        
    }

    if (hasUpperCase && hasNumber) {
        console.log("Password is valid!");
        isValid = true;
    } else {
        console.log("Password must include at least one uppercase letter and one number.");
    }
    
}