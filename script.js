// ======================
// FEDIDO & CABEÇUDA
// QUEST FOR VALENTINE'S DAY
// ======================

let amor = 50;
let felicidade = 50;
let energia = 100;
let fase = 1;

let eventoAtual = 0;

// ======================
// EVENTOS DA CAMPANHA
// ======================

const eventos = [

{
titulo: "🎮 O Convite do LoL",
texto:
"Tudo começou no trabalho. Você está pensando em chamar Duda para jogar League of Legends.",

opcaoA: "Convidar para jogar",
opcaoB: "Ficar quieto",

amorA: 10,
felicidadeA: 10,
energiaA: 0,

amorB: -10,
felicidadeB: -5,
energiaB: 0
},

{
titulo: "🚌 Primeiro Date",
texto:
"Vocês vão andar de ônibus juntos. O clima está perfeito para conversar.",

opcaoA: "Puxar assunto o caminho todo",
opcaoB: "Ficar olhando pela janela",

amorA: 10,
felicidadeA: 10,
energiaA: -5,

amorB: -5,
felicidadeB: -5,
energiaB: 0
},

{
titulo: "📱 Cabeçuda mandou meme",
texto:
"Duda enviou um meme aleatório durante o expediente.",

opcaoA: "Responder imediatamente",
opcaoB: "Responder horas depois",

amorA: 5,
felicidadeA: 8,
energiaA: -2,

amorB: -5,
felicidadeB: -5,
energiaB: 0
},

{
titulo: "📺 Maratona The Office",
texto:
"Chegou a hora de escolher o episódio da noite.",

opcaoA: "Escolher um clássico",
opcaoB: "Escolher qualquer episódio",

amorA: 10,
felicidadeA: 10,
energiaA: -2,

amorB: -3,
felicidadeB: -5,
energiaB: 0
},

{
titulo: "🎵 Opalite",
texto:
"A música Opalite começa a tocar.",

opcaoA: "Lembrar dos momentos juntos",
opcaoB: "Trocar de música",

amorA: 15,
felicidadeA: 10,
energiaA: 0,

amorB: -10,
felicidadeB: -10,
energiaB: 0
},

{
titulo: "🍦 Planejando o Date",
texto:
"É hora de decidir onde será o Dia dos Namorados.",

opcaoA: "Reservar o Cone Club",
opcaoB: "Decidir depois",

amorA: 15,
felicidadeA: 15,
energiaA: -5,

amorB: -10,
felicidadeB: -10,
energiaB: 0
},

{
titulo: "😂 Cabeçuda te chamou de Fedido",
texto:
"Ela soltou um apelido clássico.",

opcaoA: "Responder chamando de Cabeçuda",
opcaoB: "Fingir que não ouviu",

amorA: 8,
felicidadeA: 10,
energiaA: 0,

amorB: -3,
felicidadeB: -5,
energiaB: 0
},

{
titulo: "📸 Hora da Foto",
texto:
"Duda quer tirar várias fotos juntos.",

opcaoA: "Tirar todas as fotos",
opcaoB: "Reclamar",

amorA: 10,
felicidadeA: 15,
energiaA: -10,

amorB: -15,
felicidadeB: -15,
energiaB: 0
}

];

// ======================
// INICIAR JOGO
// ======================

function startGame(){

document.getElementById("startScreen").style.display = "none";

document.getElementById("gameScreen").style.display = "block";

mostrarEvento();

}

// ======================
// MOSTRAR EVENTO
// ======================

function mostrarEvento(){

if(eventoAtual >= eventos.length){

finalDoJogo();
return;

}

const evento = eventos[eventoAtual];

document.getElementById("eventTitle").innerText =
evento.titulo;

document.getElementById("eventText").innerText =
evento.texto;

document.getElementById("choiceA").innerText =
evento.opcaoA;

document.getElementById("choiceB").innerText =
evento.opcaoB;

document.getElementById("fase").innerText =
eventoAtual + 1;

}// ======================
// ESCOLHA A
// ======================

function chooseA(){

const evento = eventos[eventoAtual];

amor += evento.amorA;
felicidade += evento.felicidadeA;
energia += evento.energiaA;

limitarStatus();

eventoAtual++;

atualizarTela();

mostrarEvento();

}

// ======================
// ESCOLHA B
// ======================

function chooseB(){

const evento = eventos[eventoAtual];

amor += evento.amorB;
felicidade += evento.felicidadeB;
energia += evento.energiaB;

limitarStatus();

eventoAtual++;

atualizarTela();

mostrarEvento();

}

// ======================
// LIMITAR STATUS
// ======================

function limitarStatus(){

if(amor > 100) amor = 100;
if(felicidade > 100) felicidade = 100;
if(energia > 100) energia = 100;

if(amor < 0) amor = 0;
if(felicidade < 0) felicidade = 0;
if(energia < 0) energia = 0;

}

// ======================
// ATUALIZAR TELA
// ======================

function atualizarTela(){

document.getElementById("amor").innerText =
amor;

document.getElementById("felicidade").innerText =
felicidade;

document.getElementById("energia").innerText =
energia;

}

// ======================
// FINAL DO JOGO
// ======================

function finalDoJogo(){

document.getElementById("gameScreen").style.display =
"none";

document.getElementById("endScreen").style.display =
"block";

const titulo =
document.getElementById("endingTitle");

const texto =
document.getElementById("endingText");

// FINAL TRISTE

if(amor < 50){

titulo.innerText =
"💔 FINAL TRISTE";

texto.innerText =
"Vocês acabaram passando o Dia dos Namorados vendo reels separados. O amor sobreviveu, mas o date não foi exatamente lendário.";

return;

}

// FINAL BOM

if(amor >= 50 && amor < 90){

titulo.innerText =
"❤️ FINAL FELIZ";

texto.innerText =
"Depois de LoL, ônibus, memes e episódios de The Office, vocês chegaram ao Cone Club e tiveram um Dia dos Namorados incrível.";

return;

}

// FINAL LENDÁRIO

titulo.innerText =
"🏆 CASAL LENDÁRIO";

texto.innerText =
"Tudo começou quando Gabriel chamou Duda para jogar LoL no trabalho. Depois vieram o primeiro ônibus, os memes, The Office, Opalite e incontáveis momentos juntos.\n\nFedido e Cabeçuda derrotaram todos os chefes da vida e chegaram ao Cone Club.\n\nO amor venceu novamente.";

}

// ======================
// INICIALIZAÇÃO
// ======================

atualizarTela();