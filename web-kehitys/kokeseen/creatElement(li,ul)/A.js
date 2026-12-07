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


// function suodataJaLaske(hinnat, maksimi){
//   let yhteensa = 0
//   let määrä = []
//   for(const hinta of hinnat){
//     if(hinta <= maksimi){
//       yhteensa += hinta
//       määrä.push(hinta)
//     }
//   }
//   let kappaleet=määrä.length
//   return{
//     yhteensa,
//     kappaleet
//   }
// }


// async function tulostaKayttajat (){
//   try{
//     const response = await fetch ("https://jsonplaceholder.typicode.com/users");
//     if (!response.ok){
//       throw new Error ("fuck js ::: ")
//     }
//     const datas = await response.json()
//     for(const data of datas){
//     console.log(`Nimi: ${data.name} - Email: ${data.email}`);}
//   }
//   catch (error){ console.log("Virhe:" , error)}
// } '




// function analysoiSanoja(sanat, pituusRaja){
//   let pitkatSanat = []
  
//   for( const sana of sanat ){
//     if (sana.length > pituusRaja){
//       pitkatSanat.push(sana.toUpperCase())
//     }
//   }
//   let maara = pitkatSanat.length
//   return {
//     pitkatSanat ,
//     maara
//   }
// }


// // #kortti{
// //   background-color : #f0f0f0 ;
//     // padding : 15px ;
//     // border : 1px solid black ;
// // }

// // const hinta = document.getElementById("hinta")
// // hinta.textContent = "15€ (Alennus!)"
// // hinta.style.color = "green"



// async function haeValmiitTehtavat(){
//   try{
//     const response = await fetch ("https://jsonplaceholder.typicode.com/todos")
//     if (!response.ok){
//       throw new Error ("Hake epäonnistui")};
//       const tehtavat = await response.json()
//       for (const tehtava of tehtavat){
//         if(tehtava.completed === true && tehtava.id <= 10){
//           console.log(`Valmis : ${tehtava.title} `)
//         }
//       }
    
//   }
//   catch (error) { console.log("Virhe:", error.message); }
// }


// حاسس فوتتها بلحيط بسسبب عدم فهم لغوي يمكن 
// انت لاتعملي طلب طلب قلي شو بدك وبس يعني موخطوه خطوه ماهيك الامتحان 

// function laskeOstoskori(tuotteet, alennusRaja){
  
//   for(tuotte of tuotteet){
//     let kaikkiTuottetHinta = tuotte.hinta * tuotte.maara
//     if (kaikkiTuottetHinta >= alennusRaja){
//       loppusumma = kaikkiTuottetHinta * 0.9
//       Number(loppusumma.toFixed(2))
//     }
//   }
//   return{
    
//     loppusumma
//   }
// }

// async function haeKaupunginKayttajat(kaupunki){
//   try{
//     const response = await fetch ("https://jsonplaceholder.typicode.com/users")
//     if (!response.ok){
//       throw new Error ("Verkkovirhe")
//     }
//     const users = await response.json();
//     users.address.city
//     console.log(`${users.name} , ${users.email}`)
//     if(!kaupunki)
//       {console.log(`Ei käyttäjiä kaupungissa , ${kaupunksi}`)}
//   }
//   catch (error){console.log("Virhe : " , error.message);}
// }



// function laskeOstoskori(tuotteet, alennusProsentti){
//   let tuotteitaYhteensa = 0
//   for(const tuotte of tuotteet){
//     summa = tuotte.hinta * tuotte.kpl
//   }
//   let alennettu = yhteensa * (1 - alennusProsentti / 100)
//   loppusumma = Number(alennettu.toFixed(2))
//   return {
//     loppusumma ,
//     tuotteitaYhteensa
//   }
// }

// async function haeKayttajatKaupungista(kaupunki) {

//   try{
//     const response = await fetch ("https://jsonplaceholder.typicode.com/users")

//     if(!response.ok){
//       throw new Error("Käyttäjien haku epäonnistui");
//     }
//     const kayttajat = await response.json();

//     for ( const kayttaja of kayttajat){
//       console.log(kayttaja.address.city.toLowerCase() === kaupunki.toLowerCase())
//     }
//   }
//   catch (error) { console.log("Virhe:", error.message); }
// }



// function suodataHyvaksytyt(opiskelijat, pisteraja){
//   let nimet = []
  
//   for (const opiskelja of opiskelijat){
//     if (opiskelja.pisteet >= pisteraja){
//       älykät.push(opiskelja.nimi.toUpperCase())
//     }
//   }
//   let maara = nimet.length
  
//   return{
//     nimet ,
//     maara
//   }
// }

// async function haePostaukset(){
//   try{
//     const response = await fetch ("https://jsonplaceholder.typicode.com/posts")
//     if(!response.ok){
//       throw new Error ("Virhe haussa")
//     }
//     const postaukset = await response.json(); 
//     const posti  = postaukset.creatElements(`ul`)
   
//     for (const postaus of postaukset){
//       const post = postaus.creatElements(`li`)
//       if(userId === 0 && id <= 5 ){
//         post.addEventListener()
//       }
//     }

//   }
//   catch (error) { console.log(error.message); }
// }

// <!DOCTYPE> 
// <html>
//   <head>
//     <meta charset="UTF-8">
//     <link rel="stylesheet" href="link">
//     <script src="link" defer ></script>
//   </head>
// <body>
{/* <article class="tuotekortti">
<h3>Läppäri</h3>
<p class="kuvaus">Tehokas työkone</p>
<span class="hinta">999 €</span>
<button class="osta-nappi">Osta nyt</button>

</article> */}
// </body>
// </html>

// .tuotekortti{
//   display:flex ;
//   flex-direction:column ; 
//   gap : 10px ; 
//   width : 250px; ----------
//   padding : 20px;
//   border  : 1px solid #ccc ;
//   border-radius : 8px ;  ---------
// }

// .hinta {
//   font-weight:bold ;  --------
//   color : green
// }


// .osta-nappi {
//   background-color: #0066cc ; 
//   color: white ;
//   border : none ;  --------
//   padding : 10px ; 
//   cursor : pointer ; 
// }

// .osta-nappi:hover{ -------
//   background-color:#004499
// }

// function analysoiTilaukset(tilaukset){
//   let kokonaistuotto = 0 
//   let isotAsiakkaat = []
//   for (const tilaus of tilaukset){
//     if ( tilaus.maksettu === true ){
//       kokonaistuotto += tilaus.tuotteet.hinta
//       if(tilaus.tuotteet.hinta > 50 ){
//         isotAsiakkaat.push(tilaus.tuotteet.nimi.toUpperCase())
//       }
//     }

//   }
// }

// const hakuLomake = document.getElementById("hakuLomake").onsubmit

// hakuLomake.preventDifault()

// const userIdInput = document.getElementById("userIdInput")
// userIdInput.innerHTML = ""

// const tilaViesti = document.getElementById("tilaViesti").textContent = "Ladataan... "

// async function hake() {
//   try{
//     const response = await fetch ("https://jsonplaceholder.typicode.com/todos?userId=$")
//     if (!response.ok){
//       throw new Error ("Palvelinvirhe");
//     }
//     if(tehtavat.length === 0){
//       const data = response.json()
//       tilaViesti.textContent="Ei tehtäviä tälle käyttäjälle" 
//       tilaViesti.innerHTML = ""
//     }
//     const creatElement  = data.creatElement(`li`)
//     for(const creatElemen of creatElement){
//       creatElemen.tehtava.title
//       if ( tehtava = true ){
//         classList.add ="kesken "
//       }
//     }
//   }
//   catch(error){tilaViesti.textContent = error.message}
// }


// .valikko{display:flex;
//   justify-content:center ;
//   gap:20px ;
//   background-color : #222;
// }
// .valikko a{
//   color:white ; 
//   text-decoration:none ; 
//   padding : 10px 15px ;
//   border-radius : 5px
// }
// .valikko a:hover {
//   background-color:#ff6600
//   color : black ;
// }
// #varoitus{
//   border:2px solid red ; 
//   gap : 15px ;
//   box-sizing: border-box
// }


// function tarkistaSalasana(salasana, minimiPituus){
//   if (salasana.length < minimiPituus) {
//     return "liian lyhyt"
//   }
//   else if (salasana.tolowercase.include("admin")){
//     return "Kielletty sana"
//   }
//   for(i= 0  ; i < salasana.length ; i++){
//     const numeroidenMaara = !isNaN(Number(merkki)) && merkki !== " "
//     if(numeroidenMaara < 2 ){
//       return "Tarvitaan vähintään 2 numera"
//     }
    
//   }
//   return {
//     kelcollinen : true ,
//     pituus : salasana.length ,
//     numeroidenMaara
//   }
// }


// async function haeKayttaja(id){
//   try{
//     const response = await fetch (`https://jsonplaceholder.typicode.com/users/${id}`)
//     if(!response.ok){
//       throw new Error ("käyttäjää ei löytynyt")
//     }
//     const user = await response.json() ;
//     console.log(`Nimi : ${user.name} ,Email: ${user.email} , Ytitys: ${user.company.name}`)
//   }
//   catch (error) { console.log("Virhe:", error.message);
// }
// }

// function laskeKuukaudet(tavoite, kuukausiSaasto){
//   let saastot = 0 ;
//   let kuukaudet = 0  ;
//   while (saastot < tavoite){
//     saastot += kuukausiSaasto
//     kuukaudet++
//   }
//   return{
//     kuukaudet,
//     "loppusumma" : saastot
//   }
// }

// function  laskeKierrokset(tavoiteMatka, kierrosMatka) {
//   let kierrokset = 0
//   while (kokonaismatka < tavoiteMatka){
//     let kierrokset += 1
//     let kokonaismatka = kierrokset * kierrosMatka
//   }
//   return{
//     "kierrokset":kierrokset,
//     "kokonaismatka":kokonaismatka
//   }
// }

// .kortti-alue{
//   position :center ;
//   border : 20px ;
//   wrap : none ;
// }
// .kortti{
//   width:200px;
//   padding:15px;
//   background-color:#222;
//   color:white;
//   border-radius:8px;
// }


// function pelaaTasot(tasot, aloitusEnergia){
//   let tarvittavaEnergia = 0
//   for(const taso of tasot){
//     tarvittavaEnergia += taso
//   }
//   let iskut = 0
//   while(aloitusEnergia >= 5 ){
//     aloitusEnergia -= 5
//     iskut ++
//   }
//   return{
//     tarvittavaEnergia ,
//     iskut ,
//     "jaljellaOlevaEnergia": aloitusEnergia
//   }
// }



// const kirjastoLomake = document.querySelector("#kirjastoLomake")
// const kirjaNimi = document.querySelector("#kirjaNimi")
// const kirjailija = document.querySelector("#kirjailija")
// const virhe = document.querySelector("#virhe")
// const kirjaLista = document.querySelector("#kirjaLista")

// kirjastoLomake.addEventListener("submit" , function(event){
//   event.preventDefault()

//   if (kirjaNimi.textContent === "" || kirjailija.textContent === ""){
//     return virhe.textContent="Täytä molemmat kentät!"
//   }
//   else{
//     const li = document.createElement(`li`)
//     const osoite = li.textContent =kirjaNimi.value - kirjailija.value
//     kirjaLista.appendChild(osoite)
//   }
// })


// const kuluLomake = document.querySelector("#kuluLomake")
// const kuvaus = document.querySelector("#kuvaus")
// const hinta = document.querySelector("#hinta")
// const virheViesti = document.querySelector("#virheViesti")
// const kuluLista = document.querySelector("#kuluLista")
// const kokonaisSumma = document.querySelector("#kokonaisSumma")
// let summa= 0

// kuluLomake.addEventListener( "submit" , function(event){
//   event.preventDefault()
//   if(kuvaus.value === "" || Number(hinta.value) <= 0){
//     return virheViesti.textContent ="Virheelliset tiedot!"
//   }
//   virheViesti.value = ""
  
//     const li = document.createElement(`li`)
//     li.textContent = `${kuvaus.value } : ${ hinta.value} €` 
    
//     kokonaisSumma.textContent = `Yhteensä : ${summa}€`
//   },
//   summa += Number(hinta.value) 

// )



// const teemaNappiv = document.querySelector("#teemaNappi")
// const kortti = document.querySelector("#kortti")
// const tilaTeksti = document.querySelector("#tilaTeksti")

// teemaNappiv.addEventListener("click" , function(){
//   kortti.classList.toggle("tumma")
//   if(kortti.classList.contains("tumma")){
//     return tilaTeksti.textContent ="Nykyinen tila : Tumma"
//   }
//   else{
//     return tilaTeksti.textContent ="Nykyinen tila : vaalea"
    
//   }
  
// })


// function laskeParilliset(taulukko){
//   let parillisetluvut = []
//   for (const lista of taulukko){
//     if(lista % 2 === 0){
//       parillisetluvut.push(lista)
//     }
//   }
//   return parillisetluvut.lenght
  
// }

// .nappi:hover{
//   background-color:green ;
//   color:white;
// }


<DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8">
      <link rel="stylesheet"  href="linki">
      <script src="linki" defer></script>
    </head>
    <body>
      <form class="palaute-kortti">
      <h2>Anna palautetta</h2>
      <label>Nimi:
        <input type="text" id="nimi"></label>
        
        <label for="arvosana">
        arvosana</label>
        <select id="arvosana"> 
        <option value="hyvä">Hyvä</option>
        <option value="kiitettava">Kiitettävä</option>
        </select>

        <label>
        <input type="checkbox" id="suostumus">saa julkaista</label>
        
        <button type="submit" id="lähetä">lähetä</button>
      </form>
    </body>
    </html>


body{
  border-type : border-box;
}
.palaute-kortti{
  max-width : 400px ;
  margin : 20px auto ;
  padding : 20px ; 
  border : 1px solid gray ;
}

#laheta{
  background-color:darkblue;
  color:white;
  padding : 10px 15px ;

}
#laheta:hover{
  background-color:NavigationHistoryEntry;
}