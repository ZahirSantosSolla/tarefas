let usuario=JSON.parse(localStorage.getItem("user"));
if(!usuario) window.location = "index.html";

document.getElementById("usuario").innerText=usuario.user;

let itens=JSON.parse(localStorage.getItem("itens"))||[];
let id=itens.length?itens[itens.length-1].id+1:1;
let filtro="";
let filtroCategoria="";

function salvar(){localStorage.setItem("itens",JSON.stringify(itens));}

function adicionar(){
  const nome=document.getElementById("nome").value;
  const categoria=document.getElementById("categoria").value;
  if(!nome) return;

  itens.push({id:id++,nome,categoria,data:new Date().toLocaleString(),done:false});
  salvar();render();
}

function remover(idRemover){
  itens=itens.filter(i=>i.id!==idRemover);
  salvar();render();
}

function toggleDone(idItem){
  const item=itens.find(i=>i.id===idItem);
  item.done=!item.done;
  salvar();render();
}

function filtrar(){
  filtro=document.getElementById("busca").value.toLowerCase();
  filtroCategoria=document.getElementById("filtroCategoria").value;
  render();
}

function logout(){localStorage.removeItem("user");window.location = "index.html";}
function toggleTheme(){document.body.classList.toggle("dark");}

let chart;
function render(){
  const lista=document.getElementById("lista");
  const contador=document.getElementById("contador");

  lista.innerHTML="";

  const filtrados=itens.filter(i=>
    i.nome.toLowerCase().includes(filtro)&&
    (filtroCategoria===""||i.categoria===filtroCategoria)
  );

  contador.innerText=`Total: ${filtrados.length}`;

  filtrados.forEach(item=>{
    const li=document.createElement("li");
    if(item.done) li.classList.add("done");

    li.innerHTML=`
      <b>${item.nome}</b><br>
      <small>${item.categoria} | ${item.data}</small><br>
      <button onclick="toggleDone(${item.id})">✔️</button>
      <button onclick="remover(${item.id})">🗑️</button>
    `;

    lista.appendChild(li);
  });

  atualizarGrafico();
}

function atualizarGrafico(){
  const ctx=document.getElementById("grafico");

  const dados={
    Estudo:itens.filter(i=>i.categoria==="Estudo").length,
    Trabalho:itens.filter(i=>i.categoria==="Trabalho").length,
    Pessoal:itens.filter(i=>i.categoria==="Pessoal").length
  };

  if(chart) chart.destroy();

  chart=new Chart(ctx,{
    type:'doughnut',
    data:{labels:Object.keys(dados),datasets:[{data:Object.values(dados)}]}
  });
}

render();