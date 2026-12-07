"use strict"

const hover = document.getElementById("trigger")
const img = document.getElementById("target")

function change_img(){
     img.src="picB.jpg"
}

function old_img(){
     img.src = "picA.jpg" 
}

hover.addEventListener("mouseover" , change_img)
hover.addEventListener("mouseout" , old_img)