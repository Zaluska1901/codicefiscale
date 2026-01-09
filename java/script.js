let cognome = [];
let nome = [];
function calcolo() {
  let c = document.getElementById('cognome').value;
  let n = document.getElementById('nome').value;
  let a = document.getElementById('anno').value;
  cognome = [];

  for (let i = 0; i < c.length; i++) {
    let lettera = c[i].toLowerCase();
    if ("aeiou".indexOf(lettera) == -1) {
      cognome.push(lettera);
    }
    }
    for(let i=0; i<c.length && cognome.length<3 ; i++){
        let lettera=c[i].toLowerCase();
        if("aeiou".includes(lettera)){
            cognome.push(lettera);
        }
    }
    nome=[];
  for (let i = 0; i < n.length; i++) {
    let ln = n[i].toLowerCase(); //ln=lettera nome
    if ("aeiou".indexOf(ln) == -1) {
      nome.push(ln);
    }
}
if(nome.length>3){
    nome.splice(1,1);
}
    for (let i = 0; i < n.length && nome.length<3; i++) {
    let ln = n[i].toLowerCase();
     if("aeiou".includes(ln)){
            nome.push(ln);
  }
}
if(isNaN(a)){
    alert("Inserisci numero su anno di nascita");
}
let anno= a.slice(2);
  document.getElementById('codice').innerHTML = "Codice: " + (cognome.join("") + nome.join("") + anno).toUpperCase();
}