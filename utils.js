export function cidrToMask(prefix) {
    let mask = [];
    for (let i = 0; i < 4; i++) {
        const n = Math.min(prefix, 8);
        mask.push(256 - Math.pow(2, 8 - n));
        prefix -= n;
    }
    return mask.join(".");
}

export function separarIPyMascara(cidr) {
    if (!cidr) return { ip: "", mascara: "" };

    const [ip, prefijo] = cidr.split("/");
    return {
        ip,
        mascara: cidrToMask(parseInt(prefijo))
    };
}

export function obtenerSoloIP(cidr) {
    if (!cidr) return "";
    return cidr.split("/")[0];
}

