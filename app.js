let num1 = document.querySelector("#num1");
let num2 = document.querySelector("#num2");

let add = document.querySelector("#Add")
let minus = document.querySelector("#Minus");
let multiply = document.querySelector("#Multiply");
let divied = document.querySelector("#Divied");
let displayresult = document.querySelector("#displayresult");

add.addEventListener("click", function(){
 let num_1 = parseInt(num1.value); //parseInt is change string into integer
 let num_2 = parseInt(num2.value);


    displayresult.innerHTML = addtwoNumbers(num_1, num_2);
})

minus.addEventListener("click", function(){
 let num_1 = parseInt(num1.value); //parseInt is change string into integer
 let num_2 = parseInt(num2.value);

    displayresult.innerHTML = minusnumber(num_1, num_2);
})

multiply.addEventListener("click", function(){
 let num_1 = parseInt(num1.value); //parseInt is change string into integer
 let num_2 = parseInt(num2.value);

    displayresult.innerHTML = multinumber(num_1, num_2);
})

divied.addEventListener("click", function(){
 let num_1 = parseInt(num1.value); //parseInt is change string into integer
 let num_2 = parseInt(num2.value);

    displayresult.innerHTML = diviednumber(num_1, num_2);
})



function addtwoNumbers(a, b) {
    let sum = a+b;
    return sum;
}

function minusnumber(a, b){
    let sum_minus = a-b;
    return sum_minus;
}

function multinumber(a, b){
    let sum_multi = a*b;
    return sum_multi;
}

function diviednumber(a, b){
    let sum_divied = a / b;
    return sum_divied;
}

