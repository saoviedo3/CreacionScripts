document.getElementById('fileInput').addEventListener('change', leerArchivo);
document.getElementById('servicio').addEventListener('change', manejarServicio);
document.getElementById('enrutamiento').addEventListener('change', manejarEnrutamiento);
document.getElementById('medio').addEventListener('change', manejarMedio);

import { generadores } from "./config.js";

import * as nni3 from "./generadores/nni3crm.js";
import * as nni2 from "./generadores/nni2crm.js";
import * as nni2map from "./generadores/nni2map.js";
import { parsearTXT } from "./parser.js";
import { validarDatos } from "./validators.js";


function obtenerFuncionGeneradora(tipo, servicio, enrutamiento) {

    const nombreFuncion = generadores?.[tipo]?.[servicio]?.[enrutamiento];

    if (!nombreFuncion) return null;

    return (
        nni3[nombreFuncion] ||
        nni2[nombreFuncion] ||
        nni2map[nombreFuncion]
    );
}

function obtenerDatosFormulario() {
    return {
        cliente: document.getElementById('cliente').value,
        id: document.getElementById('idServicio').value,
        crq: document.getElementById('crq').value,
        iasi: document.getElementById('iasi').value,
        servicio: document.getElementById('servicio').value,
        idServicio: document.getElementById('idServicio').value,
        acceso: document.getElementById('acceso').value,
        puerto: document.getElementById('puerto').value,
        vlan: document.getElementById('vlan').value,
        vrf: document.getElementById('vrf').value,
        enrutamiento: document.getElementById('enrutamiento').value,
        responsable: document.getElementById('responsable').value,
        observaciones: document.getElementById('observaciones').value,
        asn: document.getElementById('asn').value,
        wanGateway: document.getElementById('wanGateway').value,
        wanCliente: document.getElementById('wanCliente').value,
        etiqueta: document.getElementById('etiqueta').value,
        ab: document.getElementById('ab').value,
        loopback: document.getElementById('loopback').value,
        redPublica: document.getElementById('redPublica').value,
        wanBloque: window.wanBloqueGlobal || ""
    };
}

function visualizarScript() {

    if (!validarFormulario()) {
        document.getElementById('scriptPreview').textContent = "";
        return;
    }

    const data = obtenerDatosFormulario();

    const tipo = document.getElementById('tipo').value;
    const servicio = data.servicio;
    const enrutamiento = data.enrutamiento;

    const generador = obtenerFuncionGeneradora(tipo, servicio, enrutamiento);

    if (!generador) {
        document.getElementById('scriptPreview').textContent = "⚠️ Caso no implementado";
        return;
    }

    const script = generador(data);

    document.getElementById('scriptPreview').textContent = script;
}

function descargarScript() {

    if (!validarFormulario()) return;

    const data = obtenerDatosFormulario();

    const tipo = document.getElementById('tipo').value;
    const servicio = data.servicio;
    const enrutamiento = data.enrutamiento;

    const generador = obtenerFuncionGeneradora(tipo, servicio, enrutamiento);

    if (!generador) {
        alert("Caso no implementado");
        return;
    }

    const script = generador(data);

    const nombreArchivo = `${data.iasi} ${data.etiqueta.toUpperCase()} ${servicio}.txt`;

    const blob = new Blob([script], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = nombreArchivo;
    a.click();

    URL.revokeObjectURL(url);
}

function manejarServicio() {
    const servicio = document.getElementById('servicio').value;

    const vrf = document.getElementById('vrf');
    const loopback = document.getElementById('loopback');
    const redPublica = document.getElementById('redPublica');

    if (servicio === "INTERNET") {
        vrf.value = "internet-pccs-ncb";
        vrf.disabled = true;

        loopback.value = "";
        loopback.disabled = true;

        redPublica.disabled = false;

    } else if (servicio === "DATOS") {
        vrf.disabled = false;

        loopback.disabled = false;

        redPublica.value = "";
        redPublica.disabled = true;
    }
}

function manejarMedio() {
    const medio = document.getElementById('medio').value;
    const obs = document.getElementById('observaciones');

    let textoBase = "UM TIGO";

    if (medio === "OPTICO") {
        obs.value = textoBase + "\nREQUIERE SFP 1000BASEBX";
    } else if (medio === "ELECTRICO") {
        obs.value = textoBase + "\nREQUIERE CONVERSOR OPTICO/ELECTRICO";
    } else {
        obs.value = textoBase;
    }
}

function validarFormulario() {
    const data = obtenerDatosFormulario();
    const errores = validarDatos(data);

    mostrarErrores(errores);
    return errores.length === 0;
}

function manejarEnrutamiento() {
    const tipo = document.getElementById('enrutamiento').value;
    const asn = document.getElementById('asn');

    if (tipo === "ESTATICO") {
        asn.value = "";
        asn.disabled = true;
    } else if (tipo === "BGP") {
        asn.disabled = false;
    }
}

function leerArchivo(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = function(e) {
        const texto = e.target.result;
        const data = parsearTXT(texto);

        llenarFormulario(data);
        window.wanBloqueGlobal = data.wanBloque;

        manejarServicio();
        manejarEnrutamiento();
    };

    reader.readAsText(file);
}


function llenarFormulario(data) {
    document.getElementById('cliente').value = data.cliente;
    document.getElementById('servicio').value = data.servicio;
    document.getElementById('acceso').value = data.acceso;
    document.getElementById('puerto').value = data.puerto;
    document.getElementById('ab').value = data.ab;
    document.getElementById('vlan').value = data.vlan;
    document.getElementById('vrf').value = data.vrf;
    document.getElementById('enrutamiento').value = data.enrutamiento;
    document.getElementById('asn').value = data.asn;
    document.getElementById('loopback').value = data.loopback;
    document.getElementById('redPublica').value = data.redPublica;
    document.getElementById('responsable').value = data.responsable;
    document.getElementById('observaciones').value = data.observaciones;
    document.getElementById('wanGateway').value = data.wanGateway;
    document.getElementById('wanCliente').value = data.wanCliente;
    document.getElementById('etiqueta').value = data.etiqueta;
    document.getElementById('idServicio').value = data.idServicio;
    document.getElementById('crq').value = data.crq;

    window.wanBloqueGlobal = data.wanBloque;
}


function mostrarErrores(errores) {
    const div = document.getElementById('errores');

    if (!div) return;

    if (errores.length === 0) {
        div.style.color = "green";
        div.innerHTML = "✅ Validación exitosa";
    } else {
        div.style.color = "red";
        div.innerHTML = errores.map(e => "❌ " + e).join("<br>");
    }
}

window.visualizarScript = visualizarScript;
window.descargarScript = descargarScript;