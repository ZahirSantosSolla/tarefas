async function hashSenha(senha){
  const encoder=new TextEncoder();
  const data=encoder.encode(senha);
  const hash=await crypto.subtle.digest("SHA-256",data);
  return Array.from(new Uint8Array(hash)).map(b=>b.toString(16).padStart(2,'0')).join('');
}

async function registrar(){
  const user=document.getElementById("regUser").value;
  const senha=document.getElementById("regSenha").value;

  const hash=await hashSenha(senha);

  const users=JSON.parse(localStorage.getItem("users"))||[];
  users.push({user,senha:hash});
  localStorage.setItem("users",JSON.stringify(users));

  alert("Registrado!");
  window.location = "app.html";
}

async function login(){
  const user=document.getElementById("loginUser").value;
  const senha=document.getElementById("loginSenha").value;

  const hash=await hashSenha(senha);

  const users=JSON.parse(localStorage.getItem("users"))||[];
  const existe=users.find(u=>u.user===user&&u.senha===hash);

  if(!existe) return alert("Erro");

  localStorage.setItem("user",JSON.stringify(existe));
  window.location = "app.html";
}