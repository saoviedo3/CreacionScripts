import { separarIPyMascara } from "../utils.js";
import { obtenerSoloIP } from "../utils.js";

export function generarNNI2_MAP_DATOS_BGP(d) {

    const subif = "10" + d.vlan;
    const interfaz = `TenGigabitEthernet1/1/1.${subif}`;
    const etiqueta = d.etiqueta.toLowerCase();
    const etiquetaenrutamiento = d.etiqueta.toLowerCase().slice(0, 30);
    const loopbackIP = obtenerSoloIP(d.loopback);
    const etiquetatitulo = d.etiqueta.toUpperCase().replace(/_/g, ' ');
    const etiquetazte = d.etiqueta.toUpperCase().replace(/\s+/g, '_');

    return `
${d.iasi} ${etiquetatitulo} DATOS


-----------------------------

${d.crq}
ID: ${d.idServicio}
SERVICIO: DATOS
ACCESO: ${d.acceso}
PUERTO: ${d.puerto}
AB: ${d.ab}Kbps
VLAN: ${d.vlan}
VRF: ${d.vrf}
ENRUTAMIENTO: BGP
ASN: ${d.asn}
LOOPBACK MONITOREO: ${d.loopback}
RED LAN: 
RED WAN: 

${d.wanBloque}  

${etiquetazte}_DAT_${d.idServicio}:${d.acceso}:NNI2_MAP
/////////////////////////////////////////////////////////////////////////

RESPONSABLE: ${d.responsable}
OBSERVACIONES:
${d.observaciones}

/////////////////////////////////////////////////////////////////////////
Script:

interface ${interfaz}
 description --- ${etiqueta}_dat_${d.idServicio} ---
 encapsulation dot1Q ${d.vlan}
 ip vrf forwarding ${d.vrf}
 ip address ${d.wanGateway} 255.255.255.252
 no ip redirects
 no ip proxy-arp
 service-policy input ${d.ab}Kbps
 service-policy output ${d.ab}Kbps
exit
!
route-map RM_${d.vrf}_connected permit 10
match interface ${interfaz}
exit
!
ip route vrf ${d.vrf} ${loopbackIP} 255.255.255.255 ${interfaz} ${d.wanCliente} tag 10 name ${etiquetaenrutamiento}
!
router bgp 19114
address-family ipv4 vrf ${d.vrf}
  neighbor ${d.wanCliente} remote-as ${d.asn}
  neighbor ${d.wanCliente} description ${etiquetaenrutamiento}
  neighbor ${d.wanCliente} activate
  neighbor ${d.wanCliente} as-override
  neighbor ${d.wanCliente} maximum-prefix 500
exit
exit
!

/////////////////////////////////////////////////////////////////////////
VALIDACIONES:

sho run interface ${interfaz}
sho int desc | in ${d.vlan}
sho run | in ${d.wanCliente}




sho route vrf sigmars | in ${loopbackIP}




/////////////////////////////////////////////////////////////////////////
CONFIDURADO:


`.trim();
}





export function generarNNI2_MAP_DATOS_ESTATICO(d) {

    const subif = "10" + d.vlan;
    const interfaz = `TenGigabitEthernet1/1/1.${subif}`;
    const etiqueta = d.etiqueta.toLowerCase();
    const etiquetaenrutamiento = d.etiqueta.toLowerCase().slice(0, 30);
    const iasi = d.iasi;
    const etiquetatitulo = d.etiqueta.toUpperCase().replace(/_/g, ' ');
    const etiquetazte = d.etiqueta.toUpperCase().replace(/\s+/g, '_');
    const loopbackIP = obtenerSoloIP(d.loopback);

    return `
${d.iasi} ${etiquetatitulo} DATOS


-----------------------------

${d.crq}
ID: ${d.idServicio}
SERVICIO: DATOS
ACCESO: ${d.acceso}
PUERTO: ${d.puerto}
AB: ${d.ab}Kbps
VLAN: ${d.vlan}
VRF: ${d.vrf}
ENRUTAMIENTO: ESTÁTICO
LOOPBACK MONITOREO: ${d.loopback}
RED LAN: 
RED WAN: 

${d.wanbloque}  

${etiquetazte}_DAT_${d.idServicio}:${d.acceso}:NNI2_MAP
/////////////////////////////////////////////////////////////////////////

RESPONSABLE: ${d.responsable}
OBSERVACIONES:
${d.observaciones}

/////////////////////////////////////////////////////////////////////////
Script:

interface ${interfaz}
 description --- ${etiqueta}_dat_${d.idServicio} ---
 encapsulation dot1Q ${d.vlan}
 ip vrf forwarding ${d.vrf}
 ip address ${d.wanGateway} 255.255.255.252
 no ip redirects
 no ip proxy-arp
 service-policy input ${d.ab}Kbps
 service-policy output ${d.ab}Kbps
exit
!
route-map RM_${d.vrf}_connected permit 10
match interface ${interfaz}
exit
!
ip route vrf ${d.vrf} ${loopbackIP} 255.255.255.255 ${interfaz} ${d.wanCliente} tag 10 name ${etiquetaenrutamiento}
!


/////////////////////////////////////////////////////////////////////////
VALIDACIONES:

sho run interface ${interfaz}
sho int desc | in ${d.vlan}
sho run | in ${d.wanCliente}




sho route vrf sigmars | in ${loopbackIP}




/////////////////////////////////////////////////////////////////////////
CONFIDURADO:



`.trim();
}

export function generarNNI2_MAP_INTERNET_ESTATICO(d) {

    const subif = "30" + d.vlan;
    const interfaz = `TenGigabitEthernet1/1/1.${subif}`;
    const etiqueta = d.etiqueta.toLowerCase();
    const etiquetaenrutamiento = d.etiqueta.toLowerCase().slice(0, 30);
    const { ip: redPublicaIP, mascara: redPublicaMask } = separarIPyMascara(d.redPublica);
    const etiquetatitulo = d.etiqueta.toUpperCase().replace(/_/g, ' ');
    const etiquetazte = d.etiqueta.toUpperCase().replace(/\s+/g, '_');

    return `
${d.iasi} ${etiquetatitulo} INTERNET


-----------------------------

${d.crq}
ID: ${d.idServicio}
SERVICIO: INTERNET
ACCESO: ${d.acceso}
PUERTO: ${d.puerto}
AB: ${d.ab}Kbps
VLAN: ${d.vlan}
VRF: ${d.vrf}
ENRUTAMIENTO: ESTÁTICO
RED PUBLICA: ${d.redPublica}
RED LAN: 
RED WAN: 

${d.wanBloque}  

${etiquetazte}_INT_${d.idServicio}:${d.acceso}:NNI2_MAP
/////////////////////////////////////////////////////////////////////////

RESPONSABLE: ${d.responsable}
OBSERVACIONES:
${d.observaciones}

/////////////////////////////////////////////////////////////////////////
Script:

interface ${interfaz}
 description --- ${etiqueta}_dat_${d.idServicio} ---
 encapsulation dot1Q ${d.vlan}
 ip vrf forwarding internet-pccs-ncb
 ip address ${d.wanGateway} 255.255.255.252
 no ip redirects
 no ip proxy-arp
 service-policy input ${d.ab}Kbps
 service-policy output ${d.ab}Kbps
exit
!
ip route vrf internet-pccs-ncb ${redPublicaIP} ${redPublicaMask} ${interfaz} ${d.wanCliente} name ${etiquetaenrutamiento}
!


////////// IPTCHL1CAR201 - IPTCHL1CCRM01 //////////

object-group network ipv4 SMTP-WHITELIST-NET
${d.redPublica}
sh comm cha dif
commit comment ${etiquetaenrutamiento}
end


/////////////////////////////////////////////////////////////////////////
VALIDACIONES:

sho run interface ${interfaz}
sho int desc | in ${d.vlan}
sho run | in ${d.wanCliente}




sho route vrf internet-pccs-ncb | in ${redPublicaIP}

    


sh runn object-group network ipv4 SMTP-WHITELIST-NET | inc ${redPublicaIP}




/////////////////////////////////////////////////////////////////////////
CONFIDURADO:



`.trim();
}

export function generarNNI2_MAP_INTERNET_BGP(d) {

    const subif = "30" + d.vlan;
    const interfaz = `TenGigabitEthernet1/1/1.${subif}`;
    const etiqueta = d.etiqueta.toLowerCase();
    const etiquetainterfaz = `${etiqueta}_int_${d.idServicio}`;
    const etiquetaenrutamiento = d.etiqueta.toLowerCase().slice(0, 30);
    const etiquetatitulo = d.etiqueta.toUpperCase().replace(/_/g, ' ');
    const etiquetazte = d.etiqueta.toUpperCase().replace(/\s+/g, '_');

    return `
${d.iasi} ${etiquetatitulo} INTERNET


-----------------------------

${d.crq}
ID: ${d.idServicio}
SERVICIO: INTERNET
ACCESO: ${d.acceso}
PUERTO: ${d.puerto}
AB: ${d.ab}Kbps
VLAN: ${d.vlan}
VRF: internet-pccs-ncb
ENRUTAMIENTO: BGP
ASN: ${d.asn}
RED PUBLICA: ${d.redPublica}
RED LAN: 
RED WAN: 

${d.wanBloque}  

${etiquetazte}_INT_${d.idServicio}:${d.acceso}:NNI2_MAP
/////////////////////////////////////////////////////////////////////////

RESPONSABLE: ${d.responsable}
OBSERVACIONES:
${d.observaciones}

/////////////////////////////////////////////////////////////////////////
Script:

interface ${interfaz}
 description --- ${etiquetainterfaz} ---
 encapsulation dot1Q ${d.vlan}
 vrf forwarding internet-pccs-ncb
 ip address ${d.wanGateway} 255.255.255.252
 no ip redirects
 no ip proxy-arp
 service-policy input ${d.ab}Kbps
 service-policy output ${d.ab}Kbps
exit
!
ip prefix-list PL_${etiquetainterfaz}_ALLOWED_IPV4 seq 5 permit ${d.redPublica}
!
route-map RM_internet-pccs-ncb_${etiquetainterfaz}_IPV4_IN permit 5
 match ip address prefix-list PL_${etiquetainterfaz}_ALLOWED_IPV4
 set local-preference 200
 set weight 200
 set community 19114:20 19114:21 19114:504
exit
!
router bgp 19114
 address-family ipv4 vrf internet-pccs-ncb
  neighbor ${d.wanCliente} remote-as ${d.asn}
  neighbor ${d.wanCliente} description ${etiquetaenrutamiento}
  neighbor ${d.wanCliente} activate
  neighbor ${d.wanCliente} remove-private-as
  neighbor ${d.wanCliente} as-override
  neighbor ${d.wanCliente} route-map RM_internet-pccs-ncb_${etiquetainterfaz}_IPV4_IN in
  neighbor ${d.wanCliente} route-map RM_internet-pccs-ncb_IPV4_OUT out
  neighbor ${d.wanCliente} maximum-prefix 100
 exit
exit



////////// IPTCHL1CAR201 - IPTCHL1CCRM01 //////////

object-group network ipv4 SMTP-WHITELIST-NET
${d.redPublica}
sh comm cha dif
commit comment ${etiquetaenrutamiento}
end


/////////////////////////////////////////////////////////////////////////
VALIDACIONES:

sho run interface ${interfaz}
sho int desc | in ${d.vlan}
sho run | in ${d.wanCliente}
sho ip prefix-list PL_${etiquetainterfaz}_ALLOWED_IPV4
sho route-map RM_internet-pccs-ncb_${etiquetainterfaz}_IPV4_IN




sho route vrf internet-pccs-ncb | in ${d.redPublica}




sh runn object-group network ipv4 SMTP-WHITELIST-NET | inc ${d.redPublica}




/////////////////////////////////////////////////////////////////////////
CONFIDURADO:



`.trim();
}