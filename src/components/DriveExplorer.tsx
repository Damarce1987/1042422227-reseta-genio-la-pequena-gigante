import React, { useState, useEffect } from 'react';
import { initializeApp, getApp, getApps } from 'firebase/app';
import { 
  getAuth, 
  signInWithPopup, 
  GoogleAuthProvider, 
  onAuthStateChanged, 
  User,
  signOut
} from 'firebase/auth';
import { 
  Folder, 
  FileText, 
  Cloud, 
  Upload, 
  Check, 
  Loader2, 
  ExternalLink, 
  AlertCircle,
  LogOut,
  RefreshCw,
  FolderOpen,
  PlusCircle,
  FileCode,
  Globe
} from 'lucide-react';
import { cn } from '../lib/utils';
import firebaseConfig from '../../firebase-applet-config.json';

// Reuse existing app or initialize a new one
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
provider.addScope('https://www.googleapis.com/auth/drive');

interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  webViewLink?: string;
}

interface DriveExplorerProps {
  activeRecipe: any; // TechRecipe type
}

export function DriveExplorer({ activeRecipe }: DriveExplorerProps) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [files, setFiles] = useState<DriveFile[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [savingRecipe, setSavingRecipe] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Read access token safely from local state on changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setAccessToken(null);
        setFiles([]);
      }
      setLoadingAuth(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    setError(null);
    try {
      const result = await signInWithPopup(auth, provider);
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const token = credential?.accessToken || null;
      if (token) {
        setAccessToken(token);
        fetchFiles(token);
      } else {
        setError("No se obtuvo token de acceso de Google. Reintente.");
      }
    } catch (err: any) {
      console.error("Popup Authentication Error:", err);
      setError(err.message || "Error al autenticar con Google Drive.");
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setAccessToken(null);
      setUser(null);
      setFiles([]);
    } catch (err: any) {
      setError("Error al cerrar sesión.");
    }
  };

  const fetchFiles = async (token = accessToken) => {
    const activeToken = token || accessToken;
    if (!activeToken) return;

    setLoadingFiles(true);
    setError(null);
    try {
      const res = await fetch(
        'https://www.googleapis.com/drive/v3/files?pageSize=6&fields=files(id,name,mimeType,webViewLink)&q=trashed=false',
        {
          headers: {
            Authorization: `Bearer ${activeToken}`,
          },
        }
      );

      if (res.status === 401) {
        // Token might be expired, reset/request login again
        setAccessToken(null);
        setError("La sesión de Google Drive ha expirado. Por favor conéctate de nuevo.");
        return;
      }

      if (!res.ok) {
        throw new Error(`Error en Google Drive API: ${res.statusText}`);
      }

      const data = await res.json();
      setFiles(data.files || []);
    } catch (err: any) {
      console.error(err);
      setError("No se pudieron listar los archivos de tu Google Drive. Asegúrate de otorgar los permisos necesarios.");
    } finally {
      setLoadingFiles(false);
    }
  };

  const handleSaveRecipeToDrive = async () => {
    if (!accessToken || !activeRecipe) return;

    // MANDATORY Confirmation Dialog before mutation
    const confirmSave = window.confirm(
      `¿Confirmas la creación del archivo "${activeRecipe.projectName}_receta.txt" en tu Google Drive?`
    );
    if (!confirmSave) return;

    setSavingRecipe(true);
    setError(null);
    setSaveSuccess(false);

    try {
      const recipeText = `
========================================
${activeRecipe.projectName.toUpperCase()}
========================================
Tagline: ${activeRecipe.tagline}

Alineado con: Ecosistema de Tecnología Nativa Luminax 2026-2030
Protección Cósmica: Filtro de Frecuencia Activo bajo Norma ZKP

------------- TECNOLOGÍA STACK -------------
- Frontend: ${activeRecipe.stack.frontend}
- Backend: ${activeRecipe.stack.backend}
- Database: ${activeRecipe.stack.database}
- Auth: ${activeRecipe.stack.auth}
- Deployment: ${activeRecipe.stack.deployment}

------------- ARCHITECTURA -------------
${activeRecipe.architecture}

------------- CARACTERÍSTICAS -------------
${activeRecipe.features.map((f: string, i: number) => `[${i+1}] ${f}`).join('\n')}

------------- HOJA DE RUTA -------------
${activeRecipe.steps.map((s: string, i: number) => `0${i+1}. ${s}`).join('\n')}

Sincronizado inmutablemente con el Legado Colectivo Luminax en Google Cloud.
      `.trim();

      const fileMetadata = {
        name: `${activeRecipe.projectName}_receta.txt`,
        mimeType: 'text/plain'
      };

      const form = new FormData();
      form.append('metadata', new Blob([JSON.stringify(fileMetadata)], { type: 'application/json' }));
      form.append('file', new Blob([recipeText], { type: 'text/plain' }));

      const res = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`
        },
        body: form
      });

      if (!res.ok) {
        throw new Error(`Error al guardar: ${res.statusText}`);
      }

      setSaveSuccess(true);
      fetchFiles(accessToken);
      setTimeout(() => setSaveSuccess(false), 5000);
    } catch (err: any) {
      console.error(err);
      setError("No se pudo guardar la receta en Google Drive.");
    } finally {
      setSavingRecipe(false);
    }
  };

  if (loadingAuth) {
    return (
      <div className="flex items-center justify-center py-6">
        <Loader2 className="w-5 h-5 animate-spin text-luminax-primary" />
        <span className="text-xs text-white/40 ml-2 font-mono">Inicializando Google Workspace...</span>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 md:p-8 rounded-[32px] border border-white/15 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 blur-3xl rounded-full" />
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center shadow-lg shrink-0">
            <Cloud className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-white">Soberanía de Datos en Google Drive</h3>
            <p className="text-xs text-white/40">Guarda tus recetas y sincroniza tu ecosistema con seguridad Zero-Trust</p>
          </div>
        </div>

        <div>
          {!accessToken ? (
            <button 
              onClick={handleLogin}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-400 to-blue-600 hover:from-sky-500 hover:to-blue-700 text-black font-bold text-xs uppercase tracking-widest transition-all scale-100 hover:scale-[1.03] shadow-lg flex items-center gap-2"
            >
              <Globe className="w-4 h-4" />
              Sincronizar Google Drive
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-xs text-sky-400 font-mono flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Conectado
              </span>
              <button 
                onClick={handleLogout}
                className="text-white/30 hover:text-white transition-colors text-xs flex items-center gap-1 hover:underline"
              >
                <LogOut className="w-3.5 h-3.5" /> Desconectar
              </button>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="p-3 mb-4 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {!accessToken ? (
        <div className="text-center py-6 border border-dashed border-white/10 rounded-2xl bg-white/5">
          <Folder className="w-10 h-10 text-white/10 mx-auto mb-2" />
          <p className="text-sm text-white/50">Tu espacio kármico de almacenamiento está listo.</p>
          <p className="text-[11px] text-white/30 mt-1">Conecta tu cuenta para resguardar tus arquitecturas en la nube de forma privada.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Action to Save Active Recipe */}
          {activeRecipe && (
            <div className="p-4 rounded-2xl bg-sky-500/5 border border-sky-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left">
                <p className="text-xs font-bold text-sky-400 uppercase tracking-wider">Acción de Respaldo</p>
                <p className="text-sm text-white/80 font-medium mt-1">Exportar "{activeRecipe.projectName}" a Google Drive</p>
              </div>

              <button
                onClick={handleSaveRecipeToDrive}
                disabled={savingRecipe}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all",
                  saveSuccess 
                    ? "bg-green-500/20 border border-green-500/30 text-green-400"
                    : "bg-white/10 hover:bg-white/15 border border-white/20 select-none cursor-pointer"
                )}
              >
                {savingRecipe ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Guardando...
                  </>
                ) : saveSuccess ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    ¡Guardado Exitosamente!
                  </>
                ) : (
                  <>
                    <PlusCircle className="w-3.5 h-3.5" />
                    Crear Documento en Drive
                  </>
                )}
              </button>
            </div>
          )}

          {/* Drive File List */}
          <div>
            <div className="flex items-center justify-between mb-3 px-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white/40 flex items-center gap-1.5">
                <FolderOpen className="w-3.5 h-3.5 text-sky-400" />
                Explorador de Archivos Recientes
              </h4>
              <button 
                onClick={() => fetchFiles()}
                disabled={loadingFiles}
                className="text-white/30 hover:text-white transition-colors"
                title="Actualizar Archivos"
              >
                <RefreshCw className={cn("w-3.5 h-3.5", loadingFiles && "animate-spin")} />
              </button>
            </div>

            {loadingFiles ? (
              <div className="py-6 flex items-center justify-center">
                <Loader2 className="w-4 h-4 animate-spin text-sky-400" />
                <span className="text-xs text-white/40 ml-2 font-mono">Leyendo archivos...</span>
              </div>
            ) : files.length === 0 ? (
              <p className="text-xs text-white/30 italic text-center py-4 bg-white/5 rounded-xl">No se encontraron archivos en la raíz de tu Drive.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {files.map((file) => {
                  const isFolder = file.mimeType === 'application/vnd.google-apps.folder';
                  return (
                    <div 
                      key={file.id}
                      className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all hover:bg-white/10 group"
                    >
                      <div className="flex items-center gap-3">
                        {isFolder ? (
                          <Folder className="w-4 h-4 text-sky-400 shrink-0" />
                        ) : file.name.endsWith('.txt') || file.name.endsWith('.doc') || file.name.endsWith('.docx') ? (
                          <FileText className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <FileCode className="w-4 h-4 text-indigo-400 shrink-0" />
                        )}
                        <div className="text-left max-w-[170px] sm:max-w-[200px]">
                          <p className="text-xs font-medium text-white/80 group-hover:text-white transition-colors truncate" title={file.name}>
                            {file.name}
                          </p>
                          <p className="text-[10px] text-white/30 truncate select-all">{file.id}</p>
                        </div>
                      </div>

                      {file.webViewLink && (
                        <a 
                          href={file.webViewLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-white/30 hover:text-sky-400 transition-colors shrink-0"
                          title="Abrir en Google Drive"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
