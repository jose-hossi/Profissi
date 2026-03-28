
function go(p){location.href=p}

let funcs=JSON.parse(localStorage.getItem('funcs')||'[]')
let pats=JSON.parse(localStorage.getItem('pats')||'[]')
let meds=JSON.parse(localStorage.getItem('meds')||'[]')

// login
let lf=document.getElementById('loginForm')
if(lf){
lf.onsubmit=e=>{
e.preventDefault()
if(pass.value==='1234'){location='dashboard.html'}else alert('Senha errada')
}
}

// funcionarios
let ff=document.getElementById('fForm')
if(ff){
ff.onsubmit=e=>{
e.preventDefault()
funcs.push({nome:ff[0].value,tipo:ff[3].value})
localStorage.setItem('funcs',JSON.stringify(funcs))
loadF()
}
function loadF(){
let t=document.getElementById('fTable');t.innerHTML=''
funcs.forEach(f=>t.innerHTML+=`<tr><td>${f.nome}</td><td>${f.tipo}</td></tr>`)
}
loadF()
}

// pacientes
let pf=document.getElementById('pForm')
if(pf){
let sel=document.getElementById('doctor')
funcs.filter(f=>f.tipo==='Médico').forEach(d=>sel.innerHTML+=`<option>${d.nome}</option>`)
pf.onsubmit=e=>{
e.preventDefault()
pats.push({nome:pf[0].value,medico:pf[2].value})
localStorage.setItem('pats',JSON.stringify(pats))
loadP()
}
function loadP(){
let t=document.getElementById('pTable');t.innerHTML=''
pats.forEach(p=>t.innerHTML+=`<tr><td>${p.nome}</td><td>${p.medico}</td></tr>`)
}
loadP()
}

// farmacia
let mf=document.getElementById('mForm')
if(mf){
mf.onsubmit=e=>{
e.preventDefault()
meds.push({nome:mf[0].value,q:mf[1].value})
localStorage.setItem('meds',JSON.stringify(meds))
loadM()
}
function loadM(){
let t=document.getElementById('mTable');t.innerHTML=''
meds.forEach(m=>t.innerHTML+=`<tr><td>${m.nome}</td><td>${m.q}</td></tr>`)
}
loadM()
}

// dashboard
if(document.getElementById('p')) p.innerText=pats.length
if(document.getElementById('f')) f.innerText=funcs.length
