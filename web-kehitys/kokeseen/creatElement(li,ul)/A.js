// function analysoiArvosanat(arvosanat){
//   let hylättyMäärä = []
//   let hyväkseety = 0
//   let hyväkseetyL = []
//   for(const pisteet of arvosanat){
//     if (pisteet === 0) {
//       hylättyMäärä.push(pisteet)
//     }
    
//     else{
//       hyväkseety += pisteet
//       hyväkseetyL.push(pisteet)
//     }
//   }
//     const keskiarvo = hyväkseety / hyväkseetyL.length
//     return {
//   keskiarvo: keskiarvo,
//   hylatyt: hylättyMäärä.length
// };
// }





// function analysoiMyynnit (myynnit , tavoite){
//   let kokonaismyynti = 0
//   let huippumyyjat = []
 
//   for(const myy of myynnit){
//   if (myy.aktiivinen === true){
//     kokonaismyynti += myy.myynti
//     if (myy.myynti >= tavoite){
//     huippumyyjat.push(myy.nimi)}
//   }
// }
//   return{
//     kokonaismyynti , 
//     huippumyyjat ,
//     parasMyyja
//   }
// }


// function tarkistaVarasto(tuotteet, kategoria){
//   let kokonaisarvo = 0
//   let loppuVarastosta =[]

//   for (const tuotte of tuotteet){
//     if (tuotte.kategoria === kategoria ){
//       kokonaisarvo = tuotte.hinta * tuotte.maara
//       if (tuotte.maara === 0){
//         loppuVarastosta.push(tuotte.nimi)
       
//     }
//   }
// }
// return {
//   kokonaisarvo ,
//   loppuVarastosta ,
//   halvinTuote
// }
// }



// function tarkistaLainaajat(lainat, raja){
//   let muistutus = []
//   let asiakatnimi = []
//   for(const laina of lainat){
//     if (laina.myohassa === true || laina.kirjat > raja ){
//       muistutus.push(laina.nimi)
//     }
//     else{
//       asiakatnimi.push(laina.nimi)
//     }
    
//   } 
//   let kunnonAsiakkaat = asiakatnimi.length
//   return{
//     muistutus ,
//     kunnonAsiakkaat ,
//   }
// }


// function tarkistaVuorot(tyontekijat) {
//   let aamuvuoro = []
//   let parittomatVuorot = []
//   for(let i = 0 ; i < tyontekijat.length ; i++){
//     if( i < 2 ){
//       aamuvuoro.push(tyontekijat[i])
//     }
//     if(i % 2 !== 0){
//       parittomatVuorot.push(tyontekijat[i])
//     }
//   }
//   return {
//     aamuvuoro ,
//     parittomatVuorot
//   }
// }


function suodataJaLaske(hinnat, maksimi){
  let yhteensa = 0
  let määrä = []
  for(const hinta of hinnat){
    if(hinta <= maksimi){
      yhteensa += hinta
      määrä.push(hinta)
    }
  }
  let kappaleet=määrä.length
  return{
    yhteensa,
    kappaleet
  }
}


async function tulostaKayttajat (){
  try{
    const response = await fetch ("https://jsonplaceholder.typicode.com/users");
    if (!response.ok){
      throw new Error ("fuck js ::: ")
    }
    const datas = await response.json()
    for(const data of datas){
    console.log(`Nimi: ${data.name} - Email: ${data.email}`);}
  }
  catch (error){ console.log("Virhe:" , error)}
} 