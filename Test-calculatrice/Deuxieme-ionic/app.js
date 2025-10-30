const nombre1Input =document.getElementById("nombre1");
const resetBtn= document.getElementById("reset");
const convertirBtn=document.getElementById("convertir");
const resultat= document.getElementById("resultat");

resetBtn.addEventListener("click",()=>{
    nombre1Input.value ="";
    resultat.innerHTML="";
});

function DecimalToBinaire(nombre) {
    return (nombre >>> 0).toString(2);
}

convertirBtn.addEventListener("click",()=>{
    const valeur = +nombre1Input.value

    if (valeur== "" || isNaN(valeur)) {
        resultat.innerHTML ="Entrer un nombre";
        resultat.style.color="red";
        return;//sort delà
    }else{
        const binaire = DecimalToBinaire(parseInt(valeur,10));
        resultat.innerHTML = `                    <ion-card-content>
            <h1>En binaire: ${binaire}</h1>
            </ion-card-content>: `;
        resultat.style.color="green";
    }  
});