# Procedimiento base de respuesta a incidentes de datos

Estado: borrador técnico pendiente de aprobación.  
Responsable del procedimiento: **REQUIERE DEFINICIÓN DEL RESPONSABLE**.  
Canal interno de incidentes: **REQUIERE DEFINICIÓN DEL RESPONSABLE**.

## 1. Alcance actual

Este portafolio no mantiene cuentas, formularios ni una base de datos propia. Los incidentes previsibles se relacionan principalmente con:

- compromiso del repositorio, despliegue o cuenta Vercel;
- alteración maliciosa del sitio;
- exposición o uso indebido de datos de analítica;
- compromiso de las cuentas de Google Analytics, correo o WhatsApp usadas para contacto;
- inclusión accidental de secretos o datos personales en código, URLs o eventos.

El alcance debe reevaluarse si se agregan formularios, API, autenticación, base de datos o pagos.

## 2. Detección y registro inicial

1. Registrar fecha/hora, persona que detecta, sistema afectado y evidencia disponible.
2. No copiar datos personales en canales innecesarios.
3. Conservar logs, alertas, commits, IDs de despliegue y capturas relevantes sin alterar originales.
4. Abrir un registro interno con identificador único del incidente.

## 3. Contención

1. Revocar sesiones, tokens o accesos comprometidos en proveedores.
2. Rotar credenciales afectadas sin publicarlas en tickets o chats.
3. Deshabilitar temporalmente analítica o despliegue si continúa la exposición.
4. Revertir a un despliegue conocido solo después de preservar evidencia.
5. Restringir acceso al grupo mínimo necesario.

## 4. Investigación

Documentar:

- causa y vector probable;
- sistemas y proveedores afectados;
- datos afectados y si estaban cifrados o seudonimizados;
- cantidad y tipo estimado de titulares;
- periodo de exposición;
- acceso, alteración, pérdida o indisponibilidad producida;
- países o proveedores involucrados;
- medidas ejecutadas y evidencia que las respalda.

## 5. Evaluación de riesgo

Evaluar probabilidad y gravedad para los derechos de las personas, considerando sensibilidad, volumen, posibilidad de identificación, uso malicioso, duración y personas potencialmente vulnerables.

Clasificación interna sugerida:

- **Bajo:** sin datos personales o sin impacto razonablemente probable.
- **Medio:** datos limitados con impacto posible y controlado.
- **Alto:** credenciales, datos sensibles, exposición amplia o daño probable.

Esta clasificación es operativa y no reemplaza la calificación legal.

## 6. Notificaciones

- Determinar si corresponde informar a la Agencia de Protección de Datos Personales.
- Determinar si corresponde comunicar el incidente a titulares afectados.
- Determinar si Vercel, Google, Meta, proveedor de correo u otro encargado debe participar.
- Preparar comunicaciones claras que indiquen naturaleza, datos afectados, medidas y canal de ayuda.
- No se fijan plazos en este documento: **REQUIERE VALIDACIÓN LEGAL** conforme a la norma vigente, reglamentos e instrucciones aplicables al momento del incidente.

## 7. Recuperación

1. Corregir la causa raíz.
2. Validar integridad del repositorio y build.
3. Revisar dependencias, accesos y configuraciones.
4. Desplegar desde una fuente verificada.
5. Monitorear recurrencia y efectos posteriores.

## 8. Cierre y mejora

1. Documentar cronología, decisiones y responsables.
2. Registrar notificaciones realizadas o su justificación de no realización.
3. Actualizar inventario de datos, mapa de terceros y controles.
4. Definir acciones, responsable y fecha objetivo.
5. Conservar el expediente conforme a una política de retención aprobada.

## 9. Contactos por completar

| Rol | Nombre | Canal | Alternativa |
|---|---|---|---|
| Responsable del tratamiento | REQUIERE DEFINICIÓN | REQUIERE DEFINICIÓN | REQUIERE DEFINICIÓN |
| Responsable técnico | REQUIERE DEFINICIÓN | REQUIERE DEFINICIÓN | REQUIERE DEFINICIÓN |
| Asesoría legal | REQUIERE DEFINICIÓN | REQUIERE DEFINICIÓN | REQUIERE DEFINICIÓN |
| Contacto Vercel | REQUIERE DEFINICIÓN | Portal de soporte / cuenta | REQUIERE DEFINICIÓN |
| Contacto Google | REQUIERE DEFINICIÓN | Consola / soporte | REQUIERE DEFINICIÓN |
