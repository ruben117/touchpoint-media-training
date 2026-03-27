import React, { useEffect, useState } from 'react';
import { ChevronRight, Play, Video, Edit, Share2, FileVideo, Loader2 } from 'lucide-react';
import { useParams, Link } from 'react-router-dom';
import { api, Session } from '../services/api';

const SessionDetail = () => {
  const { id } = useParams();
  const [session, setSession] = useState<Session | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [requestingVideo, setRequestingVideo] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      try {
        const [sessionData, urlData] = await Promise.all([
          api.getSessionDetail(id),
          api.getSignedUrl(id).catch((err) => {
            console.warn('Initial signed URL fetch failed:', err);
            return { url: null };
          })
        ]);
        setSession(sessionData);
        setVideoUrl(urlData.url);
      } catch (err) {
        setError('Error al cargar el detalle de la sesión');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleRequestSignedUrl = async () => {
    if (!id) return;
    setRequestingVideo(true);
    try {
      const data = await api.getSignedUrl(id);
      if (data && data.url) {
        setVideoUrl(data.url);
      } else {
        alert('No se pudo obtener la URL del video. Es posible que el video aún se esté procesando o no esté disponible para este registro.');
      }
    } catch (err) {
      console.error('Error requesting signed URL:', err);
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        alert('Error de conexión: No se pudo contactar con el servidor de videos. Esto puede deberse a un problema de red, un bloqueo de seguridad (CORS) o que el servidor de videos está temporalmente fuera de servicio. Por favor, intenta de nuevo en unos momentos.');
      } else {
        alert('Error al solicitar el video: ' + (err instanceof Error ? err.message : 'Error desconocido') + '. Por favor, intenta de nuevo.');
      }
    } finally {
      setRequestingVideo(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (error || !session) {
    return (
      <div className="flex-1 flex items-center justify-center text-secondary font-bold">
        {error || 'Sesión no encontrada'}
      </div>
    );
  }

  return (
    <div className="px-12 py-10 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex items-end justify-between mb-12">
        <div>
          <nav className="flex items-center gap-2 mb-4 text-primary text-[10px] font-bold uppercase tracking-widest">
            <Link to="/sessions">Sesiones</Link>
            <ChevronRight className="w-3 h-3" />
            <span>{session.Categoría?.replace('_', ' ') || 'General'}</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-on-surface opacity-50">{session.Nombre} {session.Apellido}</span>
          </nav>
          <h2 className="text-5xl font-extrabold tracking-tighter text-on-surface leading-none">{session.Nombre} {session.Apellido}</h2>
          <div className="mt-4 flex items-center gap-4">
            <span className="bg-secondary/10 text-secondary text-[10px] font-bold px-3 py-1 rounded-md uppercase tracking-tighter">
              {session.Categoría?.replace('_', ' ') || 'General'}
            </span>
            <span className="text-on-surface-variant text-sm font-medium">{session.Empresa} · {session["Nivel de Responsabilidad"]}</span>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-3 bg-surface-container-high text-on-surface font-bold text-xs uppercase tracking-widest rounded-md hover:bg-surface-container-highest transition-colors">
            Descargar Reporte
          </button>
          <button className="px-6 py-3 bg-secondary text-on-secondary font-bold text-xs uppercase tracking-widest rounded-md hover:opacity-90 transition-all shadow-lg shadow-secondary/20">
            Solicitar Video de GCS
          </button>
        </div>
      </div>

      {/* Bento Grid Content */}
      <div className="grid grid-cols-12 gap-8">
        {/* Video Player Section */}
        <div className="col-span-8 space-y-8">
          <div className="aspect-video bg-surface-container-highest rounded-xl overflow-hidden relative group border border-outline-variant/30">
            {videoUrl ? (
              <video 
                src={videoUrl} 
                controls 
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <img
                  alt="Video Placeholder"
                  className="w-full h-full object-cover opacity-80"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkPXfeRzExUs5xLygx9PqO6ikBcEZe1SqLr4OQPsadIcEh8eoFBHg7-7DLuxsW9wNzob3KAfdg3-Cwku0rkZh23g4KNDdTe4oRiyNt8WCx9ED8KUePhAmf17unGYkDIpFUZyUYsrzX8vFpFTyAawXbP4LQinq8BUvRtpXRCG_Sasq5Rm-YNuSaJA2GHR0u7GMx3wfxlqa6QI29YjCLlCVJ9YYEqJIzmdB9FRpZMKos-gyQxssxBHHQUBcOMuiuKAAuceGqsWwco88h"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div 
                    onClick={handleRequestSignedUrl}
                    className="w-20 h-20 bg-secondary/90 text-on-secondary shadow-2xl rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                  >
                    <Play className="w-10 h-10 fill-current" />
                  </div>
                </div>
              </>
            )}
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent pointer-events-none">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                    <Video className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-secondary-container uppercase tracking-widest">Grabación Principal</p>
                    <p className="text-sm font-semibold text-white">Media Training - {session.Nombre} {session.Apellido}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-white/70 uppercase tracking-widest">Duración Total</p>
                  <p className="text-xl font-black text-white">{session["Tiempo Total (segundos)"] || 0}s</p>
                </div>
              </div>
            </div>
            {!videoUrl && (
              <button 
                onClick={handleRequestSignedUrl}
                disabled={requestingVideo}
                className={`absolute top-4 right-4 z-10 flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary font-bold text-[10px] uppercase tracking-[0.15em] rounded-full shadow-lg shadow-primary/30 transition-all duration-300 border border-white/20 backdrop-blur-sm ${requestingVideo ? 'opacity-70 cursor-not-allowed' : 'hover:scale-105'}`}
              >
                {requestingVideo ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <FileVideo className="w-4 h-4" />
                )}
                <span>{requestingVideo ? 'Solicitando...' : 'Solicitar Video (Signed URL)'}</span>
              </button>
            )}
          </div>

          {/* Interview Details & Timeline */}
          <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/20">
            <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-8">Estructura de la Entrevista</h3>
            <div className="space-y-6">
              {/* Question 1 */}
              {session["Pregunta 1"] && (
                <div className="flex items-start gap-6 group">
                  <div className="mt-1 flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-secondary ring-4 ring-secondary/20"></div>
                    <div className="w-px h-16 bg-outline-variant/50 mt-2"></div>
                  </div>
                  <div className="flex-1 pb-6 border-b border-outline-variant/20">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-sm font-bold text-on-surface">Pregunta 01</h4>
                      <span className="text-xs font-mono text-secondary font-bold">{session["Tiempo 1 (segundos)"] || 0}s</span>
                    </div>
                    <p className="text-sm text-on-surface-variant leading-relaxed">{session["Pregunta 1"]}</p>
                  </div>
                </div>
              )}
              {/* Question 2 */}
              {session["Pregunta 2"] && (
                <div className="flex items-start gap-6 group">
                  <div className="mt-1 flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-primary ring-4 ring-primary/20"></div>
                    <div className="w-px h-16 bg-outline-variant/50 mt-2"></div>
                  </div>
                  <div className="flex-1 pb-6 border-b border-outline-variant/20">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-sm font-bold text-on-surface">Pregunta 02</h4>
                      <span className="text-xs font-mono text-secondary font-bold">{session["Tiempo 2 (segundos)"] || 0}s</span>
                    </div>
                    <p className="text-sm text-on-surface-variant leading-relaxed">{session["Pregunta 2"]}</p>
                  </div>
                </div>
              )}
              {/* Question 3 */}
              {session["Pregunta 3"] && (
                <div className="flex items-start gap-6 group">
                  <div className="mt-1 flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-primary ring-4 ring-primary/20"></div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-sm font-bold text-on-surface">Pregunta 03</h4>
                      <span className="text-xs font-mono text-secondary font-bold">{session["Tiempo 3 (segundos)"] || 0}s</span>
                    </div>
                    <p className="text-sm text-on-surface-variant leading-relaxed">{session["Pregunta 3"]}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Content */}
        <div className="col-span-4 space-y-8">
          {/* Information Card */}
          <div className="bg-surface-container-high p-8 rounded-xl relative overflow-hidden border border-outline-variant/30">
            <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-6">Información del Perfil</h3>
            <div className="space-y-6">
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Email Corporativo</p>
                <p className="text-sm font-semibold text-on-surface">{session.Email}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Empresa / Organización</p>
                <p className="text-sm font-semibold text-on-surface">{session.Empresa}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Descripción del Negocio</p>
                <p className="text-sm text-on-surface leading-relaxed italic">"{session["Descripción del Negocio"]}"</p>
              </div>
              <div className="pt-4 flex items-center gap-4">
                <div className="flex-1 h-1 bg-outline-variant/50 rounded-full overflow-hidden">
                  <div className="h-full w-full bg-primary"></div>
                </div>
                <span className="text-[10px] font-black text-primary uppercase">Verified Partner</span>
              </div>
            </div>
          </div>

          {/* IA Performance Scorecard */}
          <div className="bg-white p-8 rounded-xl border border-outline-variant shadow-sm">
            <div className="flex justify-between items-start mb-8">
              <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em]">IA Performance Note</h3>
              <span className="text-3xl font-black text-primary leading-none">8.4</span>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
                  <span className="text-on-surface">Claridad de Mensaje</span>
                  <span className="text-primary">92%</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: '92%' }}></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
                  <span className="text-on-surface">Control de Tiempo</span>
                  <span className="text-secondary">78%</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-secondary" style={{ width: '78%' }}></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
                  <span className="text-on-surface">Lenguaje Corporal</span>
                  <span className="text-primary">85%</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: '85%' }}></div>
                </div>
              </div>
            </div>
            <div className="mt-10 p-4 rounded-lg bg-surface-container-low border-l-4 border-primary">
              <p className="text-xs font-bold text-on-surface mb-1 uppercase tracking-widest">IA Insight:</p>
              <p className="text-xs text-on-surface-variant leading-relaxed">Excelente dominio técnico. Se recomienda reducir el uso de tecnicismos para audiencias no especializadas.</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-col gap-3">
            <button className="flex items-center justify-between p-4 bg-surface-container hover:bg-surface-container-high rounded-xl transition-colors group border border-outline-variant/30">
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface">Editar Perfil</span>
              <Edit className="w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </button>
            <button className="flex items-center justify-between p-4 bg-surface-container hover:bg-surface-container-high rounded-xl transition-colors group border border-outline-variant/30">
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface">Compartir Acceso</span>
              <Share2 className="w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Quote Signature */}
      <div className="mt-24 max-w-3xl border-l-4 border-primary-container pl-12 py-4">
        <blockquote className="text-3xl font-bold tracking-tight text-primary leading-tight">
          "La comunicación efectiva en tecnología no se trata de lo que construyes, sino del impacto que automatizas en la vida de los demás."
        </blockquote>
        <p className="mt-6 text-xs font-black text-on-surface-variant uppercase tracking-[0.3em]">Insights del Media Trainer · Touchpoint</p>
      </div>
    </div>
  );
};

export default SessionDetail;
