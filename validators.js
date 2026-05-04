export function esNumero(valor) {
    return /^\d+$/.test(valor);
}

export function esIP(ip) {
    const regex = /^(25[0-5]|2[0-4]\d|1\d\d|\d\d|\d)\.(25[0-5]|2[0-4]\d|1\d\d|\d\d|\d)\.(25[0-5]|2[0-4]\d|1\d\d|\d\d|\d)\.(25[0-5]|2[0-4]\d|1\d\d|\d\d|\d)(\/\d{1,2})?$/;
    return regex.test(ip);
}

export function validarDatos(data) {
    let errores = [];

    if (!data.cliente) errores.push("Cliente es obligatorio");
    if (!data.acceso) errores.push("Acceso es obligatorio");
    if (!data.puerto) errores.push("Puerto es obligatorio");

    if (!data.vlan || !esNumero(data.vlan)) errores.push("VLAN debe ser numérica");
    if (!data.ab || !esNumero(data.ab)) errores.push("AB debe ser numérico");

    if (data.servicio === "DATOS") {
        if (!data.vrf) errores.push("VRF es obligatoria en DATOS");
        if (!data.loopback || !esIP(data.loopback)) errores.push("Loopback inválido");
        if (data.redPublica) errores.push("No usar red pública en DATOS");
    }

    if (data.servicio === "INTERNET") {
        if (!data.redPublica || !esIP(data.redPublica)) errores.push("Red pública inválida");
        if (data.loopback) errores.push("No usar loopback en INTERNET");
    }

    if (data.enrutamiento === "BGP") {
        if (!data.asn || !esNumero(data.asn)) errores.push("ASN inválido");
    }

    if (data.enrutamiento === "ESTATICO") {
        if (data.asn) errores.push("ASN no aplica en estático");
    }

    if (!data.wanGateway || !esIP(data.wanGateway)) errores.push("Gateway inválido");
    if (!data.wanCliente || !esIP(data.wanCliente)) errores.push("Cliente inválido");

    return errores;
}
