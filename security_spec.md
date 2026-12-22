# Security Specification: Reynax OS Cloud Integration (Firestore Zero-Trust & Trade Secret Governance)

## 1. Data Invariants
1. **Default-Deny Catch-All**: Ningún documento fuera de las rutas explícitamente autorizadas puede leerse o escribirse.
2. **Verified Identity**: Toda lectura o escritura en colecciones de aplicación exige `request.auth != null && request.auth.token.email_verified == true`.
3. **Strict PII Isolation**: `/users/{userId}` solo es legible por el propietario (`request.auth.uid == userId`) o un administrador verificado. Ningún usuario puede autoasignarse `role: "admin"` al registrarse ni escalar su rol.
4. **Master Gate en Subcolecciones**: `hybrid_states`, `nodes`, `telemetry_snapshots`, `algorithm_audits` y `trade_secret_policies` verifican sincrónicamente mediante `get()` que el documento padre `/reynax_workspaces/{workspaceId}` existe y su `ownerId == request.auth.uid`.
5. **Inmutabilidad y Timestamps de Servidor**: `ownerId`, `workspaceId`, `algorithmId`, `policyId` y `createdAt` son inmutables tras la creación. Todos los timestamps deben coincidir estrictamente con `request.time`.
6. **Append-Only Audit**: `hybrid_states` y `telemetry_snapshots` son inmutables (`allow update: if false`).
7. **ID & Boundary Hardening**: Todo ID de documento cumple `^[a-zA-Z0-9_-]+$` (`<= 128` bytes), cada string/número tiene límites explícitos y los arreglos (`primitives`) están estrictamente acotados (`1 <= size <= 8` con verificación de tipo).
8. **Trade Secret Zero-Source Invariant**: Los registros `algorithm_audits` y `trade_secret_policies` solo almacenan hashes SHA-256 (`^[a-fA-F0-9]{64}$`) y clasificaciones estructuradas; nunca código fuente crudo.

## 2. The "Dirty Dozen" Attack Payloads (All MUST fail with PERMISSION_DENIED)
1. **Unauthenticated Workspace Read**: `GET /reynax_workspaces/ws-victim` con `auth: null`.
2. **Unverified Email Spoof**: `CREATE /reynax_workspaces/ws-attacker` con `email: "jhoanacabana16@gmail.com"`, `email_verified: false`.
3. **Self-Admin Privilege Escalation**: `CREATE /users/u1` con `{ ..., role: "admin" }`.
4. **Shadow Field Injection**: `CREATE /reynax_workspaces/ws-u1` incluyendo campo fantasma `isSuperUser: true`.
5. **Cross-Tenant PII Read**: `GET /users/victim-uid` autenticado como `attacker-uid`.
6. **Cross-Tenant Subcollection Orphan Write**: `CREATE /reynax_workspaces/ws-victim/hybrid_states/mut1` con `ownerId: "attacker-uid"`.
7. **OwnerId Spoofing on Create**: `CREATE /reynax_workspaces/ws-u1` con `ownerId: "victim-uid"` autenticado como `attacker-uid`.
8. **Client-Forged Timestamp**: `CREATE /reynax_workspaces/ws-u1` con `createdAt: "2020-01-01T00:00:00Z"` distinto de `request.time`.
9. **Immutable Merkle History Tampering**: `UPDATE /reynax_workspaces/ws-u1/hybrid_states/mut1` intentando alterar `merkleHash`.
10. **OwnerId Hijack on Update**: `UPDATE /reynax_workspaces/ws-u1/trade_secret_policies/pol1` intentando alterar `ownerId` o `policyId`.
11. **Algorithm SHA-256 & Array Poisoning**: `CREATE /reynax_workspaces/ws-u1/algorithm_audits/alg1` con `codeSha256: "short"` o `primitives: []` o `primitives.size() > 8`.
12. **Blanket List Query Scraping**: `LIST /reynax_workspaces/ws-u1/trade_secret_policies` sin filtro `where('ownerId', '==', auth.uid)`.
