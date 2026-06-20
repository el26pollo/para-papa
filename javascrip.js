function mostrarMensaje(){

document.getElementById("mensaje")
.style.display="block";

// Confeti

for(let i=0;i<120;i++){

let confeti =
document.createElement("div");

confeti.classList.add("confeti");

confeti.style.left =
Math.random()*100+"vw";

confeti.style.top="-10px";

confeti.style.background=
`hsl(${Math.random()*360},100%,50%)`;

document.body.appendChild(confeti);

setTimeout(()=>{
confeti.remove();
},4000);
}
}

// Corazones flotando

setInterval(()=>{

let corazon =
document.createElement("div");

corazon.classList.add("corazon");

corazon.innerHTML="💙";

corazon.style.left=
Math.random()*100+"vw";

document.body.appendChild(corazon);

setTimeout(()=>{
corazon.remove();
},7000);

},350);