const btn =document.querySelector("ion-button");
const prenom =document.getElementById("prenom");


btn.addEventListener("click",()=>{

    document.body.style.background ="orange";
});
prenom.addEventListener("click",(e)=>{
    
    const valeur =e.target.value;

    console.log(valeur);
    
});