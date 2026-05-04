import { esIP } from "./validators.js";

export function limpiar(valor) {
    if (!valor) return "";
    return valor.replace(/[:()]/g, "").trim();
}

export function obtenerValor(linea) {
    if (!linea.includes(":")) return "";
    return limpiar(linea.split(":")[1]);
}

export function parsearTXT(texto) {
    const lineas = texto.split("\n");

    let data = {
        cliente: "",
        servicio: "",
        acceso: "",
        puerto: "",
        ab: "",
        vlan: "",
        vrf: "",
        enrutamiento: "",
        asn: "",
        loopback: "",
        redPublica: "",
        responsable: "",
        observaciones: "",
        wanGateway: "",
        wanCliente: "",
        wanBloque: "",
        etiqueta: "",
        idServicio: "",
        crq: ""
    };

    let bloqueWAN = [];

    data.cliente = lineas[0]?.trim() || "";

    lineas.forEach(linea => {
        linea = linea.trim();

        if (linea.startsWith("SERVICIO")) data.servicio = obtenerValor(linea);
        if (linea.startsWith("ACCESO")) data.acceso = obtenerValor(linea);
        if (linea.startsWith("PUERTO")) data.puerto = obtenerValor(linea);

        if (linea.startsWith("AB")) {
            let valor = obtenerValor(linea);
            data.ab = valor.replace(/\D/g, "");
        }

        if (linea.startsWith("VLAN")) {
            let valor = obtenerValor(linea);
            data.vlan = valor.replace(/\D/g, "");
        }

        if (linea.startsWith("VRF")) data.vrf = obtenerValor(linea);
        if (linea.startsWith("ENRUTAMIENTO")) data.enrutamiento = obtenerValor(linea);
        if (linea.startsWith("ASN")) data.asn = obtenerValor(linea);
        if (linea.startsWith("LOOPBACK")) data.loopback = obtenerValor(linea);
        if (linea.startsWith("RED PUBLICA")) data.redPublica = obtenerValor(linea);
        if (linea.startsWith("RESPONSABLE")) data.responsable = obtenerValor(linea);

        const partes = linea.split(/\s+/);
        const posibleIP = partes[partes.length - 2];
        const tipo = partes[partes.length - 1];

        if (esIP(posibleIP)) {
            bloqueWAN.push(linea);

            if (tipo === "CLIENTE") data.wanCliente = posibleIP;
            else if (tipo.includes("IPT")) data.wanGateway = posibleIP;
        }

        if (linea.includes("UM TIGO")) {
            data.observaciones = "UM TIGO";
        }
    });

    data.wanBloque = bloqueWAN.join("\n");

    data.servicio = data.servicio.toUpperCase().trim();
    data.enrutamiento = data.enrutamiento.toUpperCase().trim();

    return data;
}