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
  Mail, 
  Send, 
  Inbox, 
  Loader2, 
  AlertCircle, 
  Check, 
  LogOut, 
  RefreshCw, 
  ChevronRight,
  UserCheck,
  Sparkles,
  Paperclip,
  Trash2,
  Lock
} from 'lucide-react';
import { cn } from '../lib/utils';
import firebaseConfig from '../../firebase-applet-config.json';

// Reuse existing Firebase app setup
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

// Use Google Auth Provider configured with required scopes
const provider = new GoogleAuthProvider();
provider.addScope('https://www.googleapis.com/auth/gmail.readonly');
provider.addScope('https://www.googleapis.com/auth/gmail.send');
provider.addScope('https://www.googleapis.com/auth/drive'); // Keep unified workspace connectivity

interface GmailMessage {
  id: string;
  threadId: string;
  snippet: string;
  subject: string;
  from: string;
  date: string;
}

interface GmailInboxProps {
  activeRecipe: any; // TechRecipe type
}

export function GmailInbox({ activeRecipe }: GmailInboxProps) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [loadingEmails, setLoadingEmails] = useState(false);
  const [emails, setEmails] = useState<GmailMessage[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  // Composer state
  const [toEmail, setToEmail] = useState("jcabanaherrera@gmail.com");
  const [subject, setSubject] = useState("");
  const [messageBody, setMessageBody] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'inbox' | 'compose'>('inbox');

  // Sync composer body when the active recipe changes
  useEffect(() => {
    if (activeRecipe) {
      setSubject(`[Reynax IA - LuminaX] Arquitectura de ${activeRecipe.projectName}`);
      setMessageBody(`Hola,\n\nTe comparto el dossier de arquitectura técnica de nuestro ecosistema inteligente:\n\n=========================================\nPROYECTO: ${activeRecipe.projectName}\nTAGLINE: ${activeRecipe.tagline}\n=========================================\n\nTECNOLOGÍA STACK:\n- Frontend: ${activeRecipe.stack.frontend}\n- Backend: ${activeRecipe.stack.backend}\n- Database: ${activeRecipe.stack.database}\n- Auth: ${activeRecipe.stack.auth}\n- Despliegue: ${activeRecipe.stack.deployment}\n\nARQUITECTURA DE SISTEMA:\n${activeRecipe.architecture}\n\nCARACTERÍSTICAS CLAVE:\n${activeRecipe.features.map((f: string, i: number) => `[${i+1}] ${f}`).join('\n')}\n\nPASOS DE HOJA DE RUTA:\n${activeRecipe.steps.map((s: string, i: number) => `0${i+1}. ${s}`).join('\n')}\n\n-----------------------------------------\nEnviado de forma segura desde Reynax IA - LuminaX Workspace Client.`);
    }
  }, [activeRecipe]);

  // Read auth tokens
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setAccessToken(null);
        setEmails([]);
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
        fetchEmails(token);
      } else {
        setError("No se pudo extraer el token de acceso de Google. Inténtalo de nuevo.");
      }
    } catch (err: any) {
      console.error("Gmail Popup Auth Error:", err);
      setError(err.message || "Error al autenticar y otorgar permisos de Gmail.");
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setAccessToken(null);
      setUser(null);
      setEmails([]);
    } catch (err: any) {
      setError("Error al cerrar la sesión de Workspace.");
    }
  };

  const fetchEmails = async (token = accessToken) => {
    const activeToken = token || accessToken;
    if (!activeToken) return;

    setLoadingEmails(true);
    setError(null);
    try {
      // Step 1: List the latest 5 messages
      const listRes = await fetch(
        'https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=5',
        {
          headers: { Authorization: `Bearer ${activeToken}` }
        }
      );

      if (listRes.status === 401) {
        setAccessToken(null);
        setError("La sesión de Gmail ha caducado. Vuelve a iniciar sesión.");
        return;
      }

      if (!listRes.ok) {
        throw new Error(`Gmail API List Error: ${listRes.statusText}`);
      }

      const listData = await listRes.json();
      const messagesList = listData.messages || [];

      if (messagesList.length === 0) {
        setEmails([]);
        setLoadingEmails(false);
        return;
      }

      // Step 2: Fetch metadata/details of each of the 5 messages in parallel
      const detailedMessages = await Promise.all(
        messagesList.map(async (msg: { id: string; threadId: string }) => {
          const detailRes = await fetch(
            `https://gmail.googleapis.com/gmail/v1/users/me/messages/${msg.id}?format=metadata&metadataHeaders=Subject&metadataHeaders=From&metadataHeaders=Date`,
            {
              headers: { Authorization: `Bearer ${activeToken}` }
            }
          );
          
          if (!detailRes.ok) {
            return {
              id: msg.id,
              threadId: msg.threadId,
              snippet: "No se pudo cargar la vista previa",
              subject: "(Sin asunto)",
              from: "Remitente desconocido",
              date: ""
            };
          }

          const details = await detailRes.json();
          const headers = details.payload?.headers || [];
          const subjectHeader = headers.find((h: any) => h.name.toLowerCase() === 'subject')?.value || '(Sin asunto)';
          const fromHeader = headers.find((h: any) => h.name.toLowerCase() === 'from')?.value || 'Remitente desconocido';
          const dateHeader = headers.find((h: any) => h.name.toLowerCase() === 'date')?.value || '';

          // Format date simplified
          let formattedDate = dateHeader;
          try {
            const parsed = new Date(dateHeader);
            if (!isNaN(parsed.getTime())) {
              formattedDate = parsed.toLocaleDateString() + ' ' + parsed.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            }
          } catch (_) {}

          return {
            id: msg.id,
            threadId: msg.threadId,
            snippet: details.snippet || '',
            subject: subjectHeader,
            from: fromHeader,
            date: formattedDate
          };
        })
      );

      setEmails(detailedMessages);
    } catch (err: any) {
      console.error("Gmail list fetch error:", err);
      setError("No se pudo sincronizar la bandeja de entrada. Asegúrate de verificar los alcances de Gmail.");
    } finally {
      setLoadingEmails(false);
    }
  };

  // Safe utf-8 base64url encoder matching RFC 4648
  const base64urlEncode = (str: string): string => {
    const utf8Bytes = unescape(encodeURIComponent(str));
    const base64 = window.btoa(utf8Bytes);
    return base64
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
  };

  const handleSendEmail = async () => {
    if (!accessToken) return;
    if (!toEmail.trim() || !subject.trim() || !messageBody.trim()) {
      setError("Por favor, completa el destinatario, asunto y cuerpo del mensaje.");
      return;
    }

    // MANDATORY confirmation dialog for sending on behalf of user
    const confirmed = window.confirm(
      `¿Deseas enviar este correo electrónico de arquitectura a "${toEmail}" de forma segura desde tu cuenta?`
    );
    if (!confirmed) return;

    setIsSending(true);
    setError(null);
    setSendSuccess(false);

    try {
      // Formulate complete RFC 822 email headers and content
      const rfc822Email = [
        `To: ${toEmail.trim()}`,
        `Subject: ${subject.trim()}`,
        'Content-Type: text/plain; charset="UTF-8"',
        'MIME-Version: 1.0',
        '',
        messageBody
      ].join('\r\n');

      const encodedRawMsg = base64urlEncode(rfc822Email);

      const res = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          raw: encodedRawMsg
        })
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || "Fallo el envío asíncrono.");
      }

      setSendSuccess(true);
      setTimeout(() => setSendSuccess(false), 5000);
      
      // Auto return to inbox
      setActiveTab('inbox');
      fetchEmails(accessToken);
    } catch (err: any) {
      console.error("Gmail send error:", err);
      setError("No se pudo enviar el correo electrónico. Verifica las restricciones de red y el token.");
    } finally {
      setIsSending(false);
    }
  };

  if (loadingAuth) {
    return (
      <div className="flex items-center justify-center py-6">
        <Loader2 className="w-5 h-5 animate-spin text-luminax-primary animate-pulse" />
        <span className="text-xs text-white/40 ml-2 font-mono">Autenticando servicio de mensajería...</span>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-[32px] border border-white/10 bg-gradient-to-b from-black/70 to-slate-950/80 p-6 md:p-8 backdrop-blur-2xl relative overflow-hidden transition-all shadow-2xl">
      {/* Light design flare */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 blur-3xl rounded-full pointer-events-none" />
      
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2 py-0.5 rounded-full bg-red-500/10 border border-red-500/30 text-[10px] font-mono text-red-400 font-bold uppercase tracking-widest flex items-center gap-1">
              <Mail className="w-3 h-3" /> Gmail Enterprise Gateway
            </span>
            <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-white/50">
              v1 API Web Integration
            </span>
          </div>
          <h3 className="text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            LuminaX Mail Agent
          </h3>
          <p className="text-xs text-white/40 mt-1 max-w-xl">
            Centro de comunicaciones integrado con firma cuántica. Envía planos tecnológicos, reportes y especificaciones del sistema a tu equipo y clientes.
          </p>
        </div>

        {user && (
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 pl-3 pr-2.5 py-1.5 rounded-2xl">
            <div className="text-right">
              <p className="text-[10px] font-bold text-white/80 font-mono leading-none truncate max-w-[150px]">{user.displayName || "LuminaX Member"}</p>
              <p className="text-[9px] text-white/30 truncate max-w-[150px] mt-0.5">{user.email}</p>
            </div>
            <button 
              onClick={handleLogout}
              className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-all cursor-pointer"
              title="Cerrar sesión de Workspace"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {!accessToken ? (
        <div className="flex flex-col items-center justify-center p-8 text-center bg-black/40 border border-white/5 rounded-3xl min-h-[220px]">
          <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
            <Lock className="w-6 h-6 text-red-400" />
          </div>
          <h4 className="text-sm font-bold text-white mb-1.5">Conexión Segura Requerida</h4>
          <p className="text-xs text-white/50 max-w-sm mb-6 leading-relaxed">
            Para ver tu bandeja y enviar especificaciones de sistemas, autoriza la conexión con tu cuenta de Google.
          </p>
          
          <button 
            onClick={handleLogin}
            className="gsi-material-button relative overflow-hidden group hover:scale-[1.01] transition-transform active:scale-98 shadow-xl"
          >
            <div className="gsi-material-button-state"></div>
            <div className="gsi-material-button-content-wrapper">
              <div className="gsi-material-button-icon">
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: "block" }}>
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                </svg>
              </div>
              <span className="gsi-material-button-contents font-mono text-xs text-black font-semibold">Vincular con Google Gmail</span>
            </div>
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Navigation tabs */}
          <div className="flex items-center justify-between gap-4 border-b border-white/5 pb-2">
            <div className="flex gap-2">
              <button 
                onClick={() => { setActiveTab('inbox'); fetchEmails(); }}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all flex items-center gap-2 border",
                  activeTab === 'inbox' 
                    ? "bg-red-500/10 border-red-500/25 text-red-400"
                    : "bg-transparent border-transparent text-white/50 hover:text-white hover:bg-white/5"
                )}
              >
                <Inbox className="w-3.5 h-3.5" /> Bandeja de Entrada
              </button>
              <button 
                onClick={() => setActiveTab('compose')}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all flex items-center gap-2 border",
                  activeTab === 'compose' 
                    ? "bg-red-500/10 border-red-500/25 text-red-400"
                    : "bg-transparent border-transparent text-white/50 hover:text-white hover:bg-white/5"
                )}
              >
                <Send className="w-3.5 h-3.5" /> Enviar Arquitectura
              </button>
            </div>

            <button
              onClick={() => fetchEmails()}
              disabled={loadingEmails}
              className="p-2 rounded-xl bg-white/5 border border-white/5 text-white/40 hover:text-white hover:border-white/10 transition-all flex items-center justify-center cursor-pointer duration-300 disabled:opacity-40"
              title="Refrescar bandeja"
            >
              <RefreshCw className={cn("w-3.5 h-3.5", loadingEmails ? "animate-spin text-red-400" : "")} />
            </button>
          </div>

          {/* Feedback errors */}
          {error && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-xs text-red-400 font-mono flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Success messages */}
          {sendSuccess && (
            <div className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20 text-xs text-green-400 font-mono flex items-start gap-2.5">
              <Check className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold uppercase block mb-0.5">MENSAJE ENVIADO SATISFACTORIAMENTE</span>
                La arquitectura del sistema ha sido cifrada y enviada de forma segura a su destinatario.
              </div>
            </div>
          )}

          {/* Tab contents */}
          {activeTab === 'inbox' ? (
            <div className="space-y-3">
              {loadingEmails ? (
                <div className="flex flex-col items-center justify-center py-10">
                  <Loader2 className="w-6 h-6 animate-spin text-red-400 mb-2" />
                  <span className="text-xs text-white/30 font-mono">Consultando servidores de Gmail...</span>
                </div>
              ) : emails.length === 0 ? (
                <div className="text-center py-10 bg-black/20 rounded-3xl border border-white/5">
                  <Mail className="w-8 h-8 text-white/20 mx-auto mb-2" />
                  <p className="text-xs text-white/40 font-mono">Bandeja de entrada vacía o sin permisos de lectura.</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="text-[10px] uppercase font-mono font-bold text-white/30 tracking-widest pl-2 mb-1">Últimos Mensajes Recibidos</div>
                  {emails.map((email) => (
                    <div 
                      key={email.id} 
                      className="group p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left"
                    >
                      <div className="space-y-1 overflow-hidden min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white font-mono truncate max-w-[170px] sm:max-w-xs">{email.from}</span>
                          <span className="w-1 h-1 rounded-full bg-red-400 shrink-0" />
                          <span className="text-[10px] text-white/30 font-mono shrink-0">{email.date}</span>
                        </div>
                        <h4 className="text-xs font-bold text-red-400/90 truncate group-hover:text-red-400 transition-colors leading-relaxed">{email.subject}</h4>
                        <p className="text-[11px] text-white/50 truncate font-sans leading-relaxed">{email.snippet}</p>
                      </div>
                      <div className="flex items-center justify-end shrink-0">
                        <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-white/50 transition-colors hidden sm:block" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4 pt-1 bg-black/10 p-5 rounded-3xl border border-white/5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest pl-1">Destinatario (To)*</label>
                  <input 
                    type="email" 
                    value={toEmail}
                    onChange={(e) => setToEmail(e.target.value)}
                    placeholder="jcabanaherrera@gmail.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-red-500/40 transition-colors"
                  />
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest pl-1">Asunto (Subject)*</label>
                  <input 
                    type="text" 
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Arquitectura de Sistema Inteligente"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-red-500/40 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <div className="flex items-center justify-between pl-1">
                  <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Cuerpo del Correo (Message Body)</label>
                  {activeRecipe && (
                    <span className="text-[9px] font-mono font-bold text-red-400 bg-red-400/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5" /> Receta de {activeRecipe.projectName} Acoplada
                    </span>
                  )}
                </div>
                <textarea 
                  rows={8}
                  value={messageBody}
                  onChange={(e) => setMessageBody(e.target.value)}
                  placeholder="Detalles sobre la arquitectura..."
                  className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white font-mono text-xs leading-relaxed focus:outline-none focus:border-red-500/40 transition-colors resize-none"
                />
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <div className="flex items-center gap-2 text-[9px] font-mono text-white/30">
                  <UserCheck className="w-3.5 h-3.5 text-red-500/50" />
                  <span>Enviando como: <strong className="text-white/60">{user.email}</strong></span>
                </div>

                <button
                  onClick={handleSendEmail}
                  disabled={isSending}
                  className={cn(
                    "px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 transition-all shadow-md",
                    isSending 
                      ? "bg-red-950/40 border border-red-900/30 text-red-400 cursor-not-allowed"
                      : "bg-red-500 text-black hover:bg-red-400 border border-transparent"
                  )}
                >
                  {isSending ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Enviando Dossier...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Enviar Correo de Arquitectura
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
