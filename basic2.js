// Control flow

// if , if else, if-else if-else , switch case, Early return pattern

// Switch case :

// let fruit = "apple";
// switch(fruit){
//     case "banana":
//         console.log("Yellow");
//         break;
//     case "apple":
//         console.log("Red");
//         break;
//     default:
//         console.log("Unknown");
// }


// early return pattern

function checkAge(age) {
    if (age < 18) return "Denied";
    return "Allowed";
}

console.log(checkAge(15));