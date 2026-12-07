"use strict"

const num1 = document.getElementById("num1")
const num2 = document.getElementById("num2")

const operation = document.getElementById("operation")



const btn = document.getElementById("btn")

const result = document.getElementById("result")



function laskemis (){
    let n1 = Number(num1.value)
    let n2 = Number(num2.value)
    let n = 0
    if (operation.value === "add" ){
         n = n1 + n2 
    }
    else if (operation.value === "sub"){
         n = n1 - n2 
    }
    else if (operation.value === "multi"){
         n = n1 * n2 
    }
    else if (operation.value === "div"){
         n = n1 / n2 
    }
    result.textContent = n
}

btn.addEventListener("click" , laskemis)
