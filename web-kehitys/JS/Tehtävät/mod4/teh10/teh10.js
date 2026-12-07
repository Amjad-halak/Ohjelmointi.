"use strict"

const form = document.getElementById("form")

const Finput = document.getElementById("Finput")
const Linput = document.getElementById("Linput")

const p = document.getElementById("target")



function handleSubmit (event){
    event.preventDefault()

    const Fname = Finput.value
    const Lname = Linput.value

    p.textContent=(`your name is ${Fname} ${Lname}`)
}

form.addEventListener("submit", handleSubmit )