export function generarNNI3_DATOS_BGP(d) {

    const subif = "10" + d.vlan;
    const interfaz = `TenGigE0/2/1/2.${subif}`;
    const etiqueta = d.etiqueta.toLowerCase();
    const etiquetaenrutamiento = d.etiqueta.toLowerCase().slice(0, 30);
    const etiquetainterfaz = `${etiqueta}_dat_${d.idServicio}`;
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

${etiquetazte}_DAT_${d.idServicio}:${d.acceso}:NNI3_CRM
/////////////////////////////////////////////////////////////////////////

RESPONSABLE: ${d.responsable}
OBSERVACIONES:
${d.observaciones}

/////////////////////////////////////////////////////////////////////////
Script:

!
interface ${interfaz}
 description --- ${etiquetainterfaz} ---
 service-policy input ${d.ab}Kbps
 service-policy output ${d.ab}Kbps
 vrf ${d.vrf}
 ipv4 address ${d.wanGateway} 255.255.255.252
 encapsulation dot1q ${d.vlan}
exit
!
router static
 vrf ${d.vrf}
  address-family ipv4 unicast
   ${d.loopback} ${interfaz} ${d.wanCliente} description ${etiquetaenrutamiento}
   !
 !
!
router bgp 19114
 vrf ${d.vrf}
  neighbor ${d.wanCliente}
   remote-as ${d.asn}
   description ${etiquetaenrutamiento}
   address-family ipv4 unicast
    maximum-prefix 500 75
    route-policy default_policy_pass_all in
    route-policy default_policy_pass_all out
    as-override
   !
  !
 !
!
show commit changes diff

/////////////////////////////////////////////////////////////////////////
VALIDACIONES:

sho run interface ${interfaz}
sho int desc | in ${d.vlan}
sho run | in ${d.wanCliente}
sho run router bgp 19114 vrf ${d.vrf} neighbor ${d.wanCliente}




sho route vrf sigmars | in ${d.loopback}




/////////////////////////////////////////////////////////////////////////
CONFIDURADO:


`.trim();
}

export function generarNNI3_DATOS_ESTATICO(d) {

    const subif = "10" + d.vlan;
    const interfaz = `TenGigE0/2/1/2.${subif}`;
    const etiqueta = d.etiqueta.toLowerCase();
    const etiquetaenrutamiento = d.etiqueta.toLowerCase().slice(0, 30);
    const etiquetatitulo = d.etiqueta.toUpperCase().replace(/_/g, ' ');
    const etiquetazte = d.etiqueta.toUpperCase().replace(/\s+/g, '_');
    const etiquetainterfaz = `${etiqueta}_dat_${d.idServicio}`;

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

${d.wanBloque}  

${etiquetazte}_DAT_${d.idServicio}:${d.acceso}:NNI3_CRM
/////////////////////////////////////////////////////////////////////////

RESPONSABLE: ${d.responsable}
OBSERVACIONES:
${d.observaciones}

/////////////////////////////////////////////////////////////////////////
Script:

!
interface ${interfaz}
 description --- ${etiquetainterfaz} ---
 service-policy input ${d.ab}Kbps
 service-policy output ${d.ab}Kbps
 vrf ${d.vrf}
 ipv4 address ${d.wanGateway} 255.255.255.252
 encapsulation dot1q ${d.vlan}
exit
!
router static
 vrf ${d.vrf}
  address-family ipv4 unicast
   ${d.loopback} ${interfaz} ${d.wanCliente} description ${etiquetaenrutamiento}
   !
 !
!
show commit changes diff

/////////////////////////////////////////////////////////////////////////
VALIDACIONES:

sho run interface ${interfaz}
sho int desc | in ${d.vlan}
sho run | in ${d.wanCliente}




sho route vrf sigmars | in ${d.loopback}




/////////////////////////////////////////////////////////////////////////
CONFIDURADO:



`.trim();
}

export function generarNNI3_INTERNET_ESTATICO(d) {

    const subif = "30" + d.vlan;
    const interfaz = `TenGigE0/2/1/2.${subif}`;
    const etiqueta = d.etiqueta.toLowerCase();
    const etiquetaenrutamiento = d.etiqueta.toLowerCase().slice(0, 30);
    const etiquetatitulo = d.etiqueta.toUpperCase().replace(/_/g, ' ');
    const etiquetazte = d.etiqueta.toUpperCase().replace(/\s+/g, '_');
    const etiquetainterfaz = `${etiqueta}_int_${d.idServicio}`;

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

${etiquetazte}_INT_${d.idServicio}:${d.acceso}:NNI3_CRM
/////////////////////////////////////////////////////////////////////////

RESPONSABLE: ${d.responsable}
OBSERVACIONES:
${d.observaciones}

/////////////////////////////////////////////////////////////////////////
Script:

!
interface ${interfaz}
 description --- ${etiquetainterfaz} ---
 service-policy input ${d.ab}Kbps
 service-policy output ${d.ab}Kbps
 vrf internet-pccs-ncb
 ipv4 address ${d.wanGateway} 255.255.255.252
 encapsulation dot1q ${d.vlan}
exit
!
router static
 vrf internet-pccs-ncb
  address-family ipv4 unicast
   ${d.redPublica} ${interfaz} ${d.wanCliente} description ${etiquetaenrutamiento}
   !
 !
!
show commit changes diff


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




sho route vrf internet-pccs-ncb | in ${d.redPublica}

    


sh runn object-group network ipv4 SMTP-WHITELIST-NET | inc ${d.redPublica}




/////////////////////////////////////////////////////////////////////////
CONFIDURADO:



`.trim();
}

export function generarNNI3_INTERNET_BGP(d) {

    const subif = "30" + d.vlan;
    const interfaz = `TenGigE0/2/1/2.${subif}`;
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
VRF: ${d.vrf}
ENRUTAMIENTO: BGP
ASN: ${d.asn}
RED PUBLICA: ${d.redPublica}
RED LAN: 
RED WAN: 

${d.wanBloque}  

${etiquetazte}_INT_${d.idServicio}:${d.acceso}:NNI3_CRM
/////////////////////////////////////////////////////////////////////////

RESPONSABLE: ${d.responsable}
OBSERVACIONES:
${d.observaciones}

/////////////////////////////////////////////////////////////////////////
Script:

!
interface ${interfaz}
 description --- ${etiquetainterfaz} ---
 service-policy input ${d.ab}Kbps
 service-policy output ${d.ab}Kbps
 vrf internet-pccs-ncb
 ipv4 address ${d.wanGateway} 255.255.255.252
 encapsulation dot1q ${d.vlan}
exit
!
prefix-set PS_${etiquetainterfaz}_ALLOWED_IPV4 
  ${d.redPublica}  
end-set
!
route-policy RP_internet-pccs-ncb_${etiquetainterfaz}_IPv4_IN
  if (destination in PS_${etiquetainterfaz}_ALLOWED_IPV4) then
    set community (19114:20, 19114:21, 19114:504)
    set local-preference 200
    set weight 200
  endif
end-policy
!
router bgp 19114
 vrf internet-pccs-ncb
  neighbor ${d.wanCliente}
   remote-as ${d.asn}
   description ${etiquetaenrutamiento}
   address-family ipv4 unicast
    maximum-prefix 100 75 warning-only
    route-policy RP_internet-pccs-ncb_${etiquetainterfaz}_IPv4_IN in
    route-policy RP_internet-pccs-ncb_IPV4_OUT out
    as-override
    remove-private-AS
!
show commit changes diff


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
sho run router bgp 19114 vrf internet-pccs-ncb neighbor ${d.wanCliente}
sho run prefix-set PS_${etiquetainterfaz}_ALLOWED_IPV4
sho run route-policy RP_internet-pccs-ncb_${etiquetainterfaz}_IPv4_IN



sho route vrf internet-pccs-ncb | in ${d.redPublica}




sh runn object-group network ipv4 SMTP-WHITELIST-NET | inc ${d.redPublica}




/////////////////////////////////////////////////////////////////////////
CONFIDURADO:



`.trim();
}