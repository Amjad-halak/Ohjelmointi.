"use strict";

const lasku = document.getElementById("lasku");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

function laskemis() {
  let teksti = lasku.value;
  let n = 0;

  if (teksti.includes("+")) {
    let osat = teksti.split("+");
    n = Number(osat[0]) + Number(osat[1]);
  }
  else if (teksti.includes("-")) {
    let osat = teksti.split("-");
    n = Number(osat[0]) - Number(osat[1]);
  }
  else if (teksti.includes("*")) {
    let osat = teksti.split("*");
    n = Number(osat[0]) * Number(osat[1]);
  }
  else if (teksti.includes("/")) {
    let osat = teksti.split("/");
    n = Number(osat[0]) / Number(osat[1]);
  }

  result.textContent = n;
}

btn.addEventListener("click", laskemis);