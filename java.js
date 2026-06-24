const API_KEY = "GFdZSkCgXldoc002oFLPgyzDQxfQqjJpAf3XYGKQ";
const URL = "https://api.nasa.gov/planetary/apod";

const btnHoy = document.getElementById("btnHoy");
const btnFecha = document.getElementById("btnFecha");
const btnRandom = document.getElementById("btnRandom");

btnHoy.addEventListener("click", fotoHoy);
btnFecha.addEventListener("click", fotoFecha);
btnRandom.addEventListener("click", fotosRandom);

function mostrar(data) {
let contenedor = document.getElementById("resultado");
contenedor.innerHTML = "";

if (Array.isArray(data)) {
data.forEach(foto => {
contenedor.innerHTML += `
<div class="card">
<h3>${foto.title}</h3>
<img src="${foto.url}">
<p>${foto.explanation}</p>
</div>
`;
});
} else {
contenedor.innerHTML = `
<div class="card">
<h3>${data.title}</h3>
<img src="${data.url}">
<p>${data.explanation}</p>
</div>
`;
}
}

function fotoHoy() {
fetch(`${URL}?api_key=${API_KEY}`)
.then(res => res.json())
.then(data => mostrar(data))
.catch(() => alert("Error al cargar la imagen"));
}

function fotoFecha() {
let fecha = document.getElementById("fecha").value;

if (!fecha) {
alert("Elegí una fecha");
return;
}

let hoy = new Date().toISOString().split("T")[0];

if (fecha > hoy) {
alert("No podés elegir una fecha futura");
return;
}

fetch(`${URL}?api_key=${API_KEY}&date=${fecha}`)
.then(res => res.json())
.then(data => mostrar(data))
.catch(() => alert("Error en la búsqueda"));
}

function fotosRandom() {
let cantidad = document.getElementById("cantidad").value;

if (!cantidad || cantidad <= 0) {
alert("Ingresá un número válido");
return;
}

fetch(`${URL}?api_key=${API_KEY}&count=${cantidad}`)
.then(res => res.json())
.then(data => mostrar(data))
.catch(() => alert("Error al cargar imágenes"));
}
