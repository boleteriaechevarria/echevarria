
const formulario=document.getElementById("formulario");
const numero=document.getElementById("numero");
const fechaVenta=document.getElementById("fechaVenta");
const fechaViaje=document.getElementById("fechaViaje");
const horario=document.getElementById("horario");
const origen=document.getElementById("origen");
const destino=document.getElementById("destino");
const chofer=document.getElementById("chofer");
const vehiculo=document.getElementById("vehiculo");
const importe=document.getElementById("importe");
const medioPago=document.getElementById("medioPago");
const comision=document.getElementById("comision");
const tabla=document.getElementById("tabla");
const tv=document.getElementById("tv");
const tc=document.getElementById("tc");
const resumen=document.getElementById("resumen");
const ocupacion=document.getElementById("ocupacion");
const filtroFecha=document.getElementById("filtroFecha");
const filtroBoleto=document.getElementById("filtroBoleto");

const paradas=[
"Santa Elena","Quebracho","Vizcacheras","El Solar","Hernandarias",
"Meyer","Emp. HSK","HSK","El Pingo","Emp. Ruta 12","Cerrito",
"La Picada","Paraná"
];

function cargarParadas(){
 origen.innerHTML='<option value="">Origen</option>';
 destino.innerHTML='<option value="">Destino</option>';
 paradas.forEach(p=>{
   origen.innerHTML+=`<option value="${p}">${p}</option>`;
   destino.innerHTML+=`<option value="${p}">${p}</option>`;
 });
}

let boletos=JSON.parse(localStorage.getItem("boletos"))||[];

importe.addEventListener("input",()=>{
 comision.value=((parseFloat(importe.value)||0)*0.10).toFixed(2);
});

formulario.addEventListener("submit",e=>{
 e.preventDefault();

 if(origen.value===destino.value){
   alert("El origen y el destino no pueden ser iguales.");
   return;
 }

 boletos.push({
 numero:numero.value,
 fechaVenta:fechaVenta.value,
 fechaViaje:fechaViaje.value,
 horario:horario.value,
 origen:origen.value,
 destino:destino.value,
 chofer:chofer.value,
 vehiculo:vehiculo.value,
 importe:parseFloat(importe.value),
 medioPago:medioPago.value,
 comision:parseFloat(comision.value)
 });

 guardar();
 formulario.reset();
 comision.value="";
});

function guardar(){
 localStorage.setItem("boletos",JSON.stringify(boletos));
 render();
}

function eliminar(i){
 boletos.splice(i,1);
 guardar();
}

window.eliminar=eliminar;
window.filtrar=filtrar;
window.mostrarTodos=mostrarTodos;

function guardar(){
 localStorage.setItem("boletos",JSON.stringify(boletos));
 render();
}

function eliminar(i){
 boletos.splice(i,1);
 guardar();
}

function render(){
 let totalV=0,totalC=0;
 tabla.innerHTML="";

 let resumenDia={};
 let ocup={};

 boletos.forEach((b,i)=>{

 totalV+=b.importe;
 totalC+=b.comision;

 if(!resumenDia[b.fechaVenta]){
  resumenDia[b.fechaVenta]={vendido:0,comision:0,efectivo:0,transferencia:0,debito:0,credito:0,mp:0};
 }

 resumenDia[b.fechaVenta].vendido+=b.importe;
 resumenDia[b.fechaVenta].comision+=b.comision;

 if(b.medioPago==="Efectivo") resumenDia[b.fechaVenta].efectivo+=b.importe;
 if(b.medioPago==="Transferencia") resumenDia[b.fechaVenta].transferencia+=b.importe;
 if(b.medioPago==="Débito") resumenDia[b.fechaVenta].debito+=b.importe;
 if(b.medioPago==="Crédito") resumenDia[b.fechaVenta].credito+=b.importe;
 if(b.medioPago==="Mercado Pago") resumenDia[b.fechaVenta].mp+=b.importe;

 let key=b.fechaViaje+"|"+b.horario;
 ocup[key]=(ocup[key]||0)+1;

 tabla.innerHTML+=`<tr>
 <td>${b.numero}</td><td>${b.fechaVenta}</td><td>${b.fechaViaje}</td>
 <td>${b.horario}</td><td>${b.origen}</td><td>${b.destino}</td>
 <td>${b.chofer}</td><td>${b.vehiculo}</td>
 <td>$${b.importe.toLocaleString('es-AR')}</td>
 <td>${b.medioPago}</td>
 <td>$${b.comision.toLocaleString('es-AR')}</td>
 <td><button onclick="eliminar(${i})">X</button></td>
 </tr>`;
 });

 tv.textContent=totalV.toLocaleString('es-AR');
 tc.textContent=totalC.toLocaleString('es-AR');

 resumen.innerHTML="";
 for(let f in resumenDia){
 let r=resumenDia[f];
 resumen.innerHTML+=`<tr>
 <td>${f}</td>
 <td>$${r.vendido.toLocaleString('es-AR')}</td>
 <td>$${r.comision.toLocaleString('es-AR')}</td>
 <td>$${r.efectivo.toLocaleString('es-AR')}</td>
 <td>$${r.transferencia.toLocaleString('es-AR')}</td>
 <td>$${r.debito.toLocaleString('es-AR')}</td>
 <td>$${r.credito.toLocaleString('es-AR')}</td>
 <td>$${r.mp.toLocaleString('es-AR')}</td>
 </tr>`;
 }

 ocupacion.innerHTML="";
 for(let k in ocup){
 let p=k.split("|");
 ocupacion.innerHTML+=`<tr><td>${p[0]}</td><td>${p[1]}</td><td>${ocup[k]}</td></tr>`;
 }
}

function filtrar(){
 const f=filtroFecha.value.toLowerCase();
 const b=filtroBoleto.value.toLowerCase();

 document.querySelectorAll("#tabla tr").forEach(r=>{
  let t=r.innerText.toLowerCase();
  r.style.display=(t.includes(f)&&t.includes(b))?"":"none";
 });
}

function mostrarTodos(){
 filtroFecha.value="";
 filtroBoleto.value="";
 document.querySelectorAll("#tabla tr").forEach(r=>r.style.display="");
}

render();
