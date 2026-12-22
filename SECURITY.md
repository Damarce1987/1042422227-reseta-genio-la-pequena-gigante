# Política de Seguridad y Secreto Industrial — Reynax OS

## 1. Versión Soportada y Alcance

| Componente | Estado | Estándar Aplicado |
| --- | --- | --- |
| **Reynax OS Cloud Kernel** (Express + WebSocket) | Activo y auditado | CSPRNG, aislamiento por sesión, cabeceras Zero-Trust |
| **Cloud Firestore** (`ai-studio-lapequeagigante-26293aca-8f33-4e3b-a9fa-08c047bdd6cc`) | Activo y endurecido | 8 Pilares Zero-Trust ABAC + ESLint Security Rules |
| **Bóveda Cifrada AES-256-GCM + GCS CSEK** | Activo y auditado | AES-256-GCM (IV 96 bits, AuthTag 128 bits, AAD) |
| **Escáner SHA-256 de Algoritmos y Componentes** | Activo y optimizado | Cero exportación de código fuente a la nube |

## 2. Reglas Recomendadas de Secreto Industrial (Trade Secret)

Para proteger la propiedad intelectual, algoritmos propietarios y arquitectura del kernel Reynax OS sin comprometer la auditoría en la nube:

1. **Regla de Cero Código Fuente en Cloud Firestore (`SHA-256 Digest Only`)**:
   - Nunca se almacenan cuerpos de funciones ni lógica propietaria en documentos de Firestore.
   - En `/reynax_workspaces/{workspaceId}/algorithm_audits/{algorithmId}` únicamente se sincronizan metadatos auditables, primitivas clasificadas y la huella criptográfica **SHA-256 (64 hex)** verificada en disco para detectar derivas o alteraciones no autorizadas.
2. **Clasificación de Activos y Controles de Acceso**:
   - `SECRETO_INDUSTRIAL_CORE`: Algoritmos criptográficos, filtros Zero-Knowledge y rutinas de respaldo; acceso restringido al propietario verificado (`ownerId == request.auth.uid && email_verified == true`) o administrador certificado.
   - `CONFIDENCIAL_I_D`: Motores de inferencia, telemetría y orquestación de nodos.
   - `USO_INTERNO_RESTRINGIDO`: Módulos auxiliares y adaptadores de interfaz.
3. **Respaldo Cifrado y Soberanía de Claves**:
   - Todo snapshot del kernel se comprime y cifra localmente antes de salir del entorno mediante **AES-256-GCM** con Vector de Inicialización aleatorio de 96 bits, etiqueta de autenticación (AuthTag) y datos adicionales autenticados (`AAD`).
   - Las claves locales de la bóveda (`data/reynax-gcs-vault/aes256_keyring.json`) quedan aisladas fuera de control de versiones (`.gitignore`), con permisos restringidos (`0600`) y rotación con retención controlada para descifrado histórico.
   - Las credenciales externas (OAuth, Gemini, GCS) permanecen estrictamente en `process.env` en el servidor y jamás se exponen al navegador.
4. **Arquitectura Mirror (Cero Retención de Intenciones Personales)**:
   - El Filtro de Frecuencia Zero-Knowledge procesa señales de calibración efímeras sin persistir intención cognitiva ni datos personales fuera de `/users/{userId}` (aislado por UID y verificación de correo).
5. **Cumplimiento y Trazabilidad Inmutable**:
   - Las subcolecciones críticas (`hybrid_states`, `telemetry_snapshots`) operan en modo **append-only** (`allow update: if false`) con marcas de tiempo verificadas por el servidor (`request.time`).
   - Toda regla en `firestore.rules` debe aprobar el análisis estático con `@firebase/eslint-plugin-security-rules` antes del despliegue.

## 3. Reporte de Vulnerabilidades

Si se detecta cualquier anomalía en reglas de acceso, fuga de metadatos o desvío de integridad SHA-256:
- Documentar el módulo afectado, ruta de API o colección Firestore y huella SHA-256 observada.
- Rotar inmediatamente la clave maestra desde el panel **Respaldo GCS AES-256 → Rotar Clave** y validar el inventario con **Re-escanear Código**.
