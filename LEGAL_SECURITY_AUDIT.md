# Auditoría de privacidad y seguridad

Fecha de revisión: 27 de octubre de 2026  
Alcance: código fuente y configuración del portafolio `mi-portafolio`. No incluye contratos, configuraciones internas de cuentas de Google/Vercel ni prácticas operativas que no estén documentadas en el repositorio.

Esta auditoría no constituye asesoría jurídica ni acredita cumplimiento legal total. La Ley N.º 21.719 fue publicada el 13 de diciembre de 2024 y su nuevo régimen entra en vigencia el 1 de diciembre de 2026. Fuentes oficiales: [BCN — Ley 19.628 vigente hasta el 30-11-2026](https://www.bcn.cl/leychile/Navegar?idNorma=141599&idParte=8642686), [BCN — Ley 21.719, texto desde el 01-12-2026](https://www.bcn.cl/leychile/navegar?f=2026-12-01&i=1209272) y [BCN — balance legislativo](https://www.bcn.cl/balance-legislativo/detalle/ficha_LEY_21719_2024-12-13).

## 1. Tipo de proyecto

**Clasificación: NIVEL 1 — sitio informativo con contacto y tratamiento técnico mínimo.**

- SPA estática construida con React y Vite y desplegada aparentemente en Vercel.
- Presenta información profesional, proyectos, certificaciones y enlaces de contacto.
- No contiene formularios, newsletter, registro, login, perfiles, panel administrativo, pagos, reservas, pedidos, carrito, subida de archivos, backend, API ni base de datos.
- No recopila directamente RUT, dirección, datos de salud, biometría, datos de menores ni otras categorías sensibles.
- Redirige voluntariamente a email, WhatsApp, LinkedIn, GitHub y sitios de proyectos.
- Usa Google Analytics y Vercel Web Analytics solo después de una preferencia afirmativa implementada durante esta auditoría.
- No existe evidencia de que el portafolio sea un servicio esencial u operador de importancia vital. La aplicación obligatoria de la Ley N.º 21.663 no se desprende del repositorio. **NO APLICA aparentemente; REQUIERE VALIDACIÓN LEGAL si cambia la actividad real del responsable.** La ley puede utilizarse como referencia de seguridad y privacidad por diseño: [BCN — Ley 21.663](https://www.bcn.cl/leychile/navegar?i=1202434).

## 2. Datos personales detectados

### DATA_INVENTORY

| Dato / actividad | Finalidad aparente | Origen | Almacenamiento / acceso | Terceros | Retención / eliminación | Licitud potencial |
|---|---|---|---|---|---|---|
| Preferencia `accepted` / `rejected` | Recordar si pueden cargarse herramientas analíticas | Visitante | `localStorage` del navegador; accesible por el frontend del mismo origen | Ninguno | Hasta cambio o limpieza del navegador; modificable desde el footer | Necesaria para respetar la elección; **REQUIERE VALIDACIÓN LEGAL** |
| Visita y navegación, solo tras aceptar | Medir uso y mejorar el portafolio | Navegador y solicitud web | Infraestructura de Google Analytics; acceso según la cuenta del responsable | Google | No consta la configuración del panel. **REQUIERE DEFINIR POLÍTICA DE RETENCIÓN** | Consentimiento implementado; **REQUIERE VALIDACIÓN LEGAL** |
| Página, referrer, ubicación aproximada, dispositivo, navegador y hash diario, solo tras aceptar | Estadísticas agregadas | Navegador / solicitud | Vercel Web Analytics; acceso según cuenta Vercel | Vercel | Vercel declara hash diario y sesión descartada tras 24 h; retención de agregados no determinada en el repo | Consentimiento implementado de manera conservadora; **REQUIERE VALIDACIÓN LEGAL** |
| IP, user agent y metadatos de solicitud | Entrega, seguridad y operación del hosting | Solicitud HTTP | Logs e infraestructura de Vercel; no visibles en el repositorio | Vercel | No determinada. **REQUIERE INFORMACIÓN DEL RESPONSABLE / PROVEEDOR** | Ejecución técnica / interés legítimo potencial; **REQUIERE VALIDACIÓN LEGAL** |
| Mensajes enviados por email o WhatsApp | Responder contactos profesionales | Usuario, fuera del sitio | Proveedor de correo o WhatsApp; el portafolio no recibe ni almacena el mensaje | Proveedor de correo / Meta-WhatsApp | Depende de las cuentas y prácticas del responsable | Medidas precontractuales, consentimiento u otra fuente; **REQUIERE VALIDACIÓN LEGAL** |
| Nombre, fotografía, ciudad, email y número incorporado en URL de WhatsApp de la titular del portafolio | Identidad profesional y contacto público | Responsable del sitio | Código público, hosting y copias del repositorio | Vercel, GitHub si el repositorio es remoto/público | Mientras se publique el portafolio; retirar del código y redesplegar para eliminar | Autopublicación profesional; revisar proporcionalidad de exponer teléfono |

No se detectaron campos duplicados ni formularios que soliciten información injustificada. El número telefónico está expuesto en la URL de WhatsApp; es funcional, pero debe confirmarse que el responsable desea mantenerlo público.

## 3. Cookies y almacenamiento

- Antes de esta auditoría, Google Analytics y Vercel Analytics se cargaban automáticamente.
- Ahora se aplica un modelo básico: los tags no se cargan antes de aceptar. Google describe este enfoque como uno en que no se transmite información antes de la interacción: [Google — Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode).
- Google Analytics puede utilizar la cookie propia `_ga` para distinguir usuarios/sesiones: [Google — Data collection](https://support.google.com/analytics/answer/11593727).
- Vercel declara que Web Analytics no usa cookies, almacena datos agregados y genera un hash que se reinicia diariamente: [Vercel Web Analytics](https://vercel.com/docs/analytics) y [Privacy and Compliance](https://vercel.com/docs/analytics/privacy-policy).
- `localStorage` se usa exclusivamente para recordar `mpr-analytics-consent`.
- No se detectó `sessionStorage`, cookies funcionales propias, Meta Pixel, Hotjar, Clarity, iframes, reCAPTCHA ni SDK publicitario.
- Rechazar y aceptar tienen visibilidad equivalente. La preferencia puede reabrirse desde el footer. Al revocar una aceptación se intentan eliminar cookies `_ga*` del origen y se recarga la página sin tags.

## 4. Servicios externos

### THIRD_PARTY_DATA_MAP

| Proveedor | Datos involucrados | Finalidad | Ubicación | Rol aparente | Riesgo | Acción pendiente |
|---|---|---|---|---|---|---|
| Vercel Hosting | IP, user agent, ruta, logs técnicos, archivos públicos | Hosting, CDN y seguridad | No determinable desde el repo | Encargado/proveedor aparente | Medio | Revisar DPA, región, retención y subencargados |
| Vercel Web Analytics | URL, referrer, geolocalización aproximada, dispositivo, navegador, hash diario | Analítica agregada | No determinable desde el repo | Encargado/proveedor aparente | Bajo/medio | Documentar configuración y contrato; evitar datos en URLs |
| Google Analytics / Tag | Cookies/identificadores, página, dispositivo, IP durante recepción y eventos | Analítica | Puede implicar tratamiento fuera de Chile | Encargado/proveedor aparente | Medio | Definir retención, revisar configuración, DPA y transferencias |
| WhatsApp (Meta) | Número destino y datos que el usuario decida enviar | Contacto | No determinable desde el repo | Tercero independiente / por validar | Medio | Informar al usuario y revisar tratamiento real de conversaciones |
| Proveedor de correo | Dirección y contenido enviado por el usuario | Contacto | No determinable desde el repo | Encargado o tercero / por validar | Medio | Identificar proveedor, acceso y retención |
| LinkedIn / GitHub / demos externas | Referrer reducido por la política, IP y navegación al abandonar el sitio | Perfiles y demostraciones | Según proveedor | Tercero independiente aparente | Bajo | Mantener `noopener noreferrer` en nuevas pestañas |

Los servicios cloud indicados pueden implicar **POSIBLE TRANSFERENCIA INTERNACIONAL — REQUIERE VALIDACIÓN LEGAL**. No puede concluirse adecuación, garantías ni ubicación solo con el repositorio.

## 5. Autenticación y autorización

**NO APLICA.** No existen cuentas, login, contraseñas, tokens, sesiones, roles ni rutas privadas. Las rutas React son públicas y contienen solo información pública.

## 6. Seguridad frontend

- React escapa el contenido renderizado y no se detectó `dangerouslySetInnerHTML`, `eval`, `innerHTML` ni construcción de código desde entradas externas.
- Las rutas de proyectos se resuelven contra un arreglo local; no consumen datos remotos.
- No existen formularios ni cargas de archivos.
- Enlaces con `target="_blank"` quedaron protegidos con `rel="noopener noreferrer"`.
- Se configuraron HSTS, `nosniff`, denegación de framing, `Referrer-Policy`, `Permissions-Policy` y COOP mediante `vercel.json`.
- CSP no se impuso en esta iteración para evitar romper JSON-LD, estilos inline y analítica sin una etapa de observación. Debe probarse primero en modo `Report-Only` y luego aplicarse. Estado: **CUMPLE PARCIALMENTE**.
- No se detectó mixed content HTTP.

## 7. Seguridad backend/API

**NO APLICA.** No existe backend, API, CORS, SQL, endpoints, CSRF, subida de archivos, envío de emails del servidor ni almacenamiento de datos. Si el portafolio incorpora un formulario o API, esta conclusión deja de ser válida y deben revisarse validación servidor, rate limiting, spam, CSRF, inyecciones y logging.

## 8. Protección de datos

- Minimización: **CUMPLE TÉCNICAMENTE** para la funcionalidad actual; no hay formularios y la analítica es opcional.
- Privacidad por defecto: **CUMPLE TÉCNICAMENTE** tras bloquear analítica hasta aceptar.
- Canal de derechos: el email público puede utilizarse proporcionalmente para solicitudes. Falta documentar el procedimiento interno para localizar, exportar, bloquear o eliminar datos en Google, Vercel, correo y WhatsApp.
- Transparencia: **NO IMPLEMENTADO** como aviso de privacidad público completo. El banner explica la analítica, pero no sustituye una política revisada.
- Retención: **REQUIERE INFORMACIÓN DEL RESPONSABLE** para Google, Vercel, correo y WhatsApp.
- Bases de licitud: hipótesis indicadas en DATA_INVENTORY; **REQUIERE VALIDACIÓN LEGAL**.
- Derechos desde el 01-12-2026: acceso, rectificación, supresión, oposición, portabilidad y bloqueo están contemplados por la ley; el sistema debe respaldar un procedimiento sencillo: [BCN — derechos y deberes](https://www.bcn.cl/leychile/Navegar?idNorma=1209272&idParte=10527471&idVersion=2026-12-01).
- La Ley 21.719 incorpora protección desde el diseño/por defecto y medidas de seguridad adecuadas al riesgo: [BCN — texto legal](https://www.bcn.cl/leychile/navegar?idNorma=1209272).
- Incidentes: se agregó `DATA_BREACH_RESPONSE.md`; responsables, canales y decisiones de notificación necesitan completarse y validarse.

## 9. Comercio electrónico

**NO APLICA.** El portafolio describe proyectos, pero no vende, cobra, contrata, procesa pagos ni ofrece carrito. La Ley N.º 19.496 y reglas de comercio electrónico deberán reevaluarse si se incorporan ventas o contratación.

## 10. Hallazgos

### 🟠 ALTO — analítica no esencial previa a la elección

**Archivo:** `index.html`, `src/main.jsx`  
**Problema:** Google y Vercel Analytics se cargaban automáticamente.  
**Riesgo:** tratamiento no transparente y ausencia de control previo.  
**Norma/principio relacionado:** licitud, transparencia, privacidad por defecto y minimización.  
**Corrección:** carga condicional tras elección afirmativa y opción de rechazo/cambio.  
**Estado:** **CORREGIDO TÉCNICAMENTE; REQUIERE VALIDACIÓN LEGAL** del texto y base aplicable.

### 🟡 MEDIO — aviso de privacidad completo ausente

**Archivo:** no existe ruta/documento público.  
**Problema:** falta informar responsable, finalidades, bases, terceros, transferencias, retención y derechos de forma consolidada.  
**Riesgo:** transparencia insuficiente.  
**Norma/principio relacionado:** deberes de información y responsabilidad demostrable.  
**Corrección:** redactar y revisar un aviso con las decisiones reales del responsable.  
**Estado:** **PENDIENTE LEGAL / ADMINISTRATIVO**; no se inventó contenido.

### 🟡 MEDIO — retención y gestión de derechos no documentadas

**Archivo:** práctica fuera del repositorio.  
**Problema:** no constan plazos, responsables ni procesos de búsqueda/supresión en proveedores.  
**Riesgo:** conservación indefinida o incapacidad de responder solicitudes.  
**Corrección:** aprobar matriz de retención y procedimiento de derechos.  
**Estado:** **REQUIERE INFORMACIÓN DEL RESPONSABLE Y VALIDACIÓN LEGAL**.

### 🟡 MEDIO — vulnerabilidades de dependencias

**Archivo:** `package-lock.json`.  
**Problema:** `npm audit` detectó inicialmente 10 vulnerabilidades (7 altas, 3 moderadas).  
**Riesgo:** principalmente tooling de desarrollo; React Router incluye avisos de redirección/SSR.  
**Corrección:** `npm audit fix` actualizó versiones compatibles y redujo el resultado a 2 moderadas. La corrección restante exige React Router 7 (`--force`), migración potencialmente disruptiva. La SPA no usa SSR ni rutas construidas desde entrada del usuario, reduciendo la exposición observada.  
**Estado:** **MITIGADO / RIESGO RESIDUAL ACEPTABLE TEMPORALMENTE; PLANIFICAR MIGRACIÓN**.

### 🟡 MEDIO — CSP no aplicada

**Archivo:** `vercel.json`.  
**Problema:** no existe Content-Security-Policy.  
**Riesgo:** menor defensa en profundidad ante inyección de scripts.  
**Corrección:** desplegar CSP Report-Only compatible con JSON-LD, Google y Vercel; observar y luego hacerla exigible.  
**Estado:** **PENDIENTE TÉCNICO**.

### 🟡 MEDIO — configuración de terceros no verificable

**Archivo:** cuentas externas, no disponible.  
**Problema:** no se conocen retención de GA, accesos, contratos, región ni subencargados.  
**Riesgo:** falta de control demostrable y posibles transferencias internacionales.  
**Corrección:** inventariar contratos/cuentas y restringir accesos.  
**Estado:** **REQUIERE INFORMACIÓN DEL RESPONSABLE**.

### 🔵 BAJO — enlaces externos sin protección completa

**Archivo:** `ProjectDetail.jsx`, `CertificationCard.jsx`.  
**Problema:** algunos enlaces usaban solo `noreferrer`.  
**Riesgo:** defensa inconsistente frente a control de `window.opener`.  
**Corrección:** `noopener noreferrer`.  
**Estado:** **CORREGIDO**.

### 🔵 BAJO — headers defensivos ausentes

**Archivo:** `vercel.json`.  
**Problema:** solo existía rewrite SPA.  
**Riesgo:** clickjacking, MIME sniffing, permisos innecesarios y referrer excesivo.  
**Corrección:** headers compatibles con Vercel.  
**Estado:** **CORREGIDO; VERIFICAR EN DESPLIEGUE**.

### 🟢 CORRECTO — secretos y superficie de ataque

**Archivo:** repositorio completo.  
**Problema:** no se detectaron claves privadas, passwords, tokens, API secrets, `.env` rastreado, backend, formularios ni endpoints. El ID de medición de GA es un identificador público, no una credencial.  
**Estado:** **CORRECTO dentro del alcance del escaneo**.

## 11. Cambios implementados

- `index.html`: retirada de carga incondicional de Google Analytics.
- `src/main.jsx`: retirada de Vercel Analytics incondicional.
- `src/components/PrivacyConsent/PrivacyConsent.jsx`: elección previa, carga condicional, revocación y limpieza de cookies GA del origen.
- `src/components/PrivacyConsent/PrivacyConsent.module.css`: banner accesible y responsive.
- `src/components/Layout/Layout.jsx`: integración global del control.
- `src/components/Footer/Footer.jsx` y `Footer.module.css`: acceso permanente a preferencias.
- `src/pages/ProjectDetail/ProjectDetail.jsx` y `src/components/Certifications/CertificationCard.jsx`: `noopener noreferrer`.
- `vercel.json`: headers defensivos.
- `package-lock.json`: actualizaciones compatibles mediante `npm audit fix`.
- `DATA_BREACH_RESPONSE.md`: procedimiento base de incidentes.
- `LEGAL_SECURITY_AUDIT.md`: evidencia de auditoría, inventario, mapa de terceros y pendientes.

## 12. Pendientes

### TÉCNICOS

1. Probar headers en el despliegue real con `curl -I` o herramienta equivalente.
2. Implementar CSP inicialmente como `Report-Only`, observar y hacerla exigible.
3. Planificar migración probada a React Router 7 para resolver las 2 vulnerabilidades moderadas restantes.
4. Verificar que la propiedad GA tenga retención mínima, acceso restringido y funciones publicitarias desactivadas si no se usan.
5. Verificar en navegador que no existan solicitudes a Google/Vercel antes de aceptar y que la revocación detenga eventos.
6. Revisar periódicamente dependencias y secretos, idealmente en CI.

### LEGALES / ADMINISTRATIVOS

1. **REQUIERE VALIDACIÓN LEGAL:** base de licitud de analítica, hosting y contacto bajo el régimen aplicable.
2. Redactar y aprobar aviso de privacidad con identidad/canal del responsable, finalidades, terceros, transferencias, retención y derechos.
3. **REQUIERE DEFINIR POLÍTICA DE RETENCIÓN** para GA, Vercel, correo y WhatsApp.
4. Aprobar un procedimiento para acceso, rectificación, supresión, oposición, portabilidad y bloqueo.
5. Completar responsables y contactos en `DATA_BREACH_RESPONSE.md` y validar criterios de notificación.
6. Revisar contratos/DPA, subencargados y transferencias internacionales de Vercel, Google, correo y WhatsApp.
7. Confirmar que la publicación del teléfono en la URL de WhatsApp es voluntaria y proporcional.

## 13. Checklist final

- [x] HTTPS previsto por despliegue Vercel y HSTS configurado; verificar producción
- [x] secretos protegidos en el repositorio inspeccionado
- [x] formularios validados — NO APLICA, no existen
- [x] datos minimizados técnicamente
- [ ] política de privacidad cuando corresponde — pendiente revisión humana
- [x] cookies revisadas
- [x] trackers revisados
- [x] consentimiento previo implementado para analítica
- [ ] derechos de titulares — canal disponible, procedimiento interno pendiente
- [x] endpoints protegidos — NO APLICA
- [x] autorización backend — NO APLICA
- [x] CORS revisado — NO APLICA
- [x] CSRF revisado — NO APLICA
- [x] XSS revisado en código fuente
- [x] SQL injection revisado — NO APLICA
- [x] rate limiting revisado — NO APLICA
- [x] headers revisados y configurados; despliegue pendiente de verificación
- [x] dependencias revisadas; 2 vulnerabilidades moderadas residuales
- [x] logs revisados — no hay logging de aplicación
- [x] terceros identificados
- [x] responsive conservado a nivel de código
- [x] build de producción exitoso con Vite 8.0.16
- [x] lint ejecutado sin errores; no existe una suite de tests automatizados en el proyecto

## Conclusión

El riesgo general del código es **BAJO A MEDIO**: la aplicación tiene una superficie de ataque pequeña, pero usa proveedores analíticos y carece todavía de documentación organizativa completa. No se detectaron incumplimientos técnicos evidentes adicionales dentro del alcance de esta auditoría, pero el cumplimiento jurídico definitivo depende de las prácticas reales de tratamiento, configuraciones de proveedores y decisiones del responsable, y debe validarse profesionalmente.
