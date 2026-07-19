const inicio = document.getElementById("inicio");
const ceu = document.getElementById("ceu");
const final = document.getElementById("final");

const campo = document.getElementById("campoEstrelas");
const contador = document.getElementById("contador");
const textoFinal = document.getElementById("textoFinal");
const musica = document.getElementById("musica");

let coletadas = 0;

const mensagens = [
"Você ilumina meus dias. ✨",
"Seu sorriso vale mais que qualquer estrela. 🌟",
"Obrigado por aparecer na minha vida. ❤️",
"Mesmo de longe, você está perto do meu coração. 💖",
"Você faz qualquer dia ficar melhor. ☁️",
"Espero viver muitos momentos ao seu lado. 🌙",
"Seu jeitinho me conquistou. 🥰",
"Cada conversa com você vale a pena. 💌",
"Você é minha pessoa favorita. ❤️"
];

document.getElementById("comecar").onclick = () => {
    inicio.classList.add("escondido");
    ceu.classList.remove("escondido");

    musica.play().catch(()=>{});

    criarEstrelas();
};

function criarEstrelas(){

    for(let i=0;i<9;i++){

        let estrela=document.createElement("div");

        estrela.className="estrela";
        estrela.innerHTML="⭐";

        estrela.style.left=Math.random()*85+"%";
        estrela.style.top=Math.random()*80+"%";

        estrela.onclick=function(){

            alert(mensagens[i]);

            estrela.remove();

            coletadas++;

            contador.innerHTML="⭐ "+coletadas+" / 10";

            if(coletadas==9){
                criarUltimaEstrela();
            }

        }

        campo.appendChild(estrela);

    }

}

function criarUltimaEstrela(){

    let aviso=document.createElement("h2");
    aviso.innerHTML="✨ Ainda falta uma última estrela... ✨";
    aviso.style.position="absolute";
    aviso.style.top="80px";
    aviso.style.width="100%";
    aviso.style.textAlign="center";
    aviso.style.color="white";

    campo.appendChild(aviso);

    let estrela=document.createElement("div");

    estrela.className="estrela";
    estrela.innerHTML="🌟";

    estrela.style.left="50%";
    estrela.style.top="50%";
    estrela.style.transform="translate(-50%,-50%)";
    estrela.style.fontSize="60px";
    estrela.style.filter="drop-shadow(0 0 25px gold)";
    estrela.style.animation="piscar 1s infinite";

    estrela.onclick=function(){

        aviso.remove();
        estrela.remove();

        coletadas++;

        contador.innerHTML="⭐ 10 / 10";

        mostrarFinal();

    }

    campo.appendChild(estrela);

}

function mostrarFinal(){

    ceu.classList.add("escondido");

    setTimeout(()=>{

        final.classList.remove("escondido");

        escreverTexto();

        chuva();

    },700);

}

function escreverTexto(){

const texto=
`Existem bilhões de estrelas no céu...

Mas nenhuma delas consegue brilhar mais que você.

Obrigado por entrar na minha vida.

Você tornou meus dias muito mais felizes.

Espero que essa seja apenas a primeira página da nossa história.

❤️ Eu te amo, B. ❤️`;

let i=0;

textoFinal.innerHTML="";

const efeito=setInterval(()=>{

textoFinal.innerHTML+=texto.charAt(i);

i++;

if(i>=texto.length){
clearInterval(efeito);
}

},45);

}

function chuva(){

setInterval(()=>{

let c=document.createElement("div");

c.innerHTML="✨";

c.style.position="fixed";
c.style.left=Math.random()*100+"%";
c.style.top="-30px";
c.style.fontSize=(18+Math.random()*20)+"px";
c.style.transition="4s linear";

document.body.appendChild(c);

setTimeout(()=>{
c.style.top="110%";
},50);

setTimeout(()=>{
c.remove();
},4000);

},180);

}

document.getElementById("reiniciar").onclick=()=>{
location.reload();
};
