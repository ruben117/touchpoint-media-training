import React, { useEffect, useState } from 'react';
import { BarChart3, Timer, Megaphone, TrendingUp, TrendingDown, History, Quote, Bolt, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { api, Session } from '../services/api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const data = await api.getSessions();
        setSessions(data);
      } catch (err) {
        console.error('Error fetching sessions for dashboard:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSessions();
  }, []);

  const totalSessions = sessions.length;
  const avgTime = sessions.length > 0 
    ? Math.round(sessions.reduce((acc, s) => acc + (s["Tiempo Total (segundos)"] || 0), 0) / sessions.length)
    : 0;
  
  const recentSessions = [...sessions]
    .sort((a, b) => {
      let valA = a["Fecha de Envío"] ? new Date(a["Fecha de Envío"]).getTime() : 0;
      let valB = b["Fecha de Envío"] ? new Date(b["Fecha de Envío"]).getTime() : 0;
      if (isNaN(valA)) valA = 0;
      if (isNaN(valB)) valB = 0;
      return valB - valA;
    })
    .slice(0, 3);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-10 space-y-12">
      {/* Hero Header */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-surface-container-low border border-outline-variant/20 p-10 flex flex-col md:flex-row items-center gap-10"
      >
        <div className="relative z-10 flex-1">
          <span className="text-primary font-bold tracking-[0.2em] text-xs uppercase mb-4 block">Dashboard Principal</span>
          <h2 className="text-5xl font-extrabold tracking-tighter text-on-surface leading-tight max-w-xl">
            Optimiza tu impacto <span className="text-secondary">mediático</span> hoy.
          </h2>
          <p className="mt-6 text-on-surface-variant text-lg max-w-lg font-light leading-relaxed">
            Bienvenido a Touchpoint Marketing. Revisa tus métricas de entrenamiento, analiza el tiempo de respuesta y domina la narrativa.
          </p>
        </div>
        <div className="flex-shrink-0 w-full md:w-1/3 aspect-video rounded-2xl overflow-hidden relative group">
          <img
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            alt="Dashboard Visual"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuXh8pFkVwORKqMeXrcxCoThEAymMV7NasoxENwfSxxjqN94N8uLOiPBQWIM47wyw4DD1fGbHZVseOi2azA2lVwhMPX6BUdQ2tNxdMJ8Q9BMNWaHNakN6kfzNlYclhHKEsFBaRncJXVa2_C4qZMtveSH4S_NRnSD8Gy0cFJ6Xs3W4_f1GjIDCAvcEv494PrEVuJDGgmWt6_pyxT3yaquT-7k_er3vFyoOVGELEq9K4D7fhNggmFybqpsuZSag-qotxS9yQRG8Y-jA9"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low/80 to-transparent"></div>
        </div>
      </motion.section>

      {/* KPI Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* KPI Card 1 */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-surface-container p-8 rounded-2xl border-l-4 border-primary shadow-sm hover:shadow-md transition-all"
        >
          <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-primary/10 rounded-xl">
              <BarChart3 className="text-primary w-8 h-8" />
            </div>
            <span className="text-primary text-sm font-bold flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              +12%
            </span>
          </div>
          <p className="text-on-surface-variant text-xs font-bold uppercase tracking-widest">Sesiones Totales</p>
          <h3 className="text-4xl font-extrabold mt-2 tracking-tight text-on-surface">{totalSessions}</h3>
        </motion.div>

        {/* KPI Card 2 */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-surface-container p-8 rounded-2xl border-l-4 border-secondary shadow-sm hover:shadow-md transition-all"
        >
          <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-secondary/10 rounded-xl">
              <Timer className="text-secondary w-8 h-8" />
            </div>
            <span className="text-secondary text-sm font-bold flex items-center gap-1">
              <TrendingDown className="w-4 h-4" />
              -2%
            </span>
          </div>
          <p className="text-on-surface-variant text-xs font-bold uppercase tracking-widest">Tiempo Promedio</p>
          <h3 className="text-4xl font-extrabold mt-2 tracking-tight text-on-surface">{avgTime}s</h3>
        </motion.div>

        {/* KPI Card 3 */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-surface-container p-8 rounded-2xl border-l-4 border-primary shadow-sm hover:shadow-md transition-all"
        >
          <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Megaphone className="text-primary w-8 h-8" />
            </div>
            <span className="bg-surface-container-highest text-primary text-[10px] px-2 py-1 rounded-full border border-primary/20 font-bold">TRENDING</span>
          </div>
          <p className="text-on-surface-variant text-xs font-bold uppercase tracking-widest">Temas Populares</p>
          <h3 className="text-2xl font-extrabold mt-2 tracking-tight leading-none text-on-surface">Crisis Management</h3>
        </motion.div>
      </section>

      {/* Main Insights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Session Distribution Chart Placeholder */}
        <section className="lg:col-span-2 bg-surface-container-low rounded-3xl p-10 border border-outline-variant/20">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h4 className="text-2xl font-bold tracking-tight text-on-surface">Distribución de Sesiones</h4>
              <p className="text-on-surface-variant text-sm mt-1">Actividad mensual por canal de entrenamiento</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 text-xs font-bold bg-surface-container-highest rounded-lg text-primary">Semanal</button>
              <button className="px-4 py-2 text-xs font-bold bg-primary text-on-primary rounded-lg">Mensual</button>
            </div>
          </div>
          {/* Asymmetric Visual Distribution */}
          <div className="flex items-end gap-4 h-64">
            <div className="flex-1 bg-primary/20 rounded-t-xl h-[40%] transition-all hover:bg-primary/40 relative group"></div>
            <div className="flex-1 bg-primary/40 rounded-t-xl h-[75%] transition-all hover:bg-primary/60 relative group"></div>
            <div className="flex-1 bg-secondary/20 rounded-t-xl h-[60%] transition-all hover:bg-secondary/40 relative group"></div>
            <div className="flex-1 bg-primary rounded-t-xl h-[90%] transition-all hover:opacity-80 relative group"></div>
            <div className="flex-1 bg-primary/10 rounded-t-xl h-[30%] transition-all hover:bg-primary/30 relative group"></div>
            <div className="flex-1 bg-primary/30 rounded-t-xl h-[55%] transition-all hover:bg-primary/50 relative group"></div>
          </div>
          <div className="flex justify-between mt-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-2">
            <span>Ene</span><span>Feb</span><span>Mar</span><span>Abr</span><span>May</span><span>Jun</span>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="bg-surface-container rounded-3xl p-8 border border-outline-variant/20">
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-xl font-bold tracking-tight text-on-surface">Actividad Reciente</h4>
            <History className="text-primary w-5 h-5" />
          </div>
          <div className="space-y-6">
            {recentSessions.map((s, index) => (
              <Link to={`/sessions/${s.id}`} key={`${s.id}-${index}`} className="flex gap-4 items-start group">
                <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex-shrink-0 flex items-center justify-center border border-outline-variant/30 group-hover:border-primary transition-colors">
                  <Megaphone className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">{s.Nombre} {s.Apellido}</p>
                  <p className="text-xs text-on-surface-variant mt-1 italic">{s.Empresa}</p>
                  <span className="text-[10px] text-primary font-bold uppercase mt-2 block">
                    {new Date(s["Fecha de Envío"]).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}
                  </span>
                </div>
              </Link>
            ))}
            {recentSessions.length === 0 && (
              <p className="text-sm text-on-surface-variant italic">No hay actividad reciente.</p>
            )}
          </div>
          <Link to="/sessions" className="w-full mt-8 py-3 text-xs font-bold text-on-surface-variant hover:text-primary border-t border-outline-variant/30 transition-colors block text-center">
            Ver todo el historial
          </Link>
        </section>
      </div>

      {/* Editorial Signature Component */}
      <section className="mt-20 py-16 border-t border-outline-variant/30">
        <div className="max-w-4xl">
          <div className="flex gap-8 items-start">
            <div className="w-1 bg-secondary h-32 flex-shrink-0"></div>
            <div>
              <Quote className="text-secondary w-12 h-12 mb-6 block" />
              <blockquote className="text-4xl font-bold text-on-surface leading-tight tracking-tight">
                "La narrativa no es solo lo que dices, sino cómo haces sentir a tu audiencia ante la presión."
              </blockquote>
              <cite className="mt-8 block not-italic">
                <span className="text-primary font-bold text-sm tracking-widest uppercase block">Dirección Estratégica</span>
                <span className="text-on-surface-variant text-base">Touchpoint Media Training</span>
              </cite>
            </div>
          </div>
        </div>
      </section>

      {/* Contextual FAB */}
      <div className="fixed bottom-10 right-10 z-50">
        <button className="w-16 h-16 bg-primary text-on-primary rounded-full shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group">
          <Bolt className="w-8 h-8 transition-transform group-hover:rotate-90" />
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
