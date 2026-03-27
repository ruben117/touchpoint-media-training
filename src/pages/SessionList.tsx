import React, { useEffect, useState } from 'react';
import { Download, ChevronLeft, ChevronRight, Search, FilterX, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api, Session } from '../services/api';

const SessionList = () => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [filteredSessions, setFilteredSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter states
  const [categoryFilter, setCategoryFilter] = useState('Todos los temas');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  
  // Sorting states
  const [sortField, setSortField] = useState<keyof Session | 'Fecha de Envío'>('Fecha de Envío');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const data = await api.getSessions();
        setSessions(data);
        setFilteredSessions(data);
      } catch (err) {
        setError('Error al cargar las sesiones');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSessions();
  }, []);

  const handleApplyFilters = () => {
    let result = [...sessions];

    if (categoryFilter !== 'Todos los temas') {
      result = result.filter(s => s.Categoría === categoryFilter);
    }

    if (startDate) {
      const start = new Date(startDate).getTime();
      result = result.filter(s => {
        const d = new Date(s["Fecha de Envío"]).getTime();
        return !isNaN(d) && d >= start;
      });
    }

    if (endDate) {
      const end = new Date(endDate).getTime();
      const endAdjusted = end + (24 * 60 * 60 * 1000);
      result = result.filter(s => {
        const d = new Date(s["Fecha de Envío"]).getTime();
        return !isNaN(d) && d <= endAdjusted;
      });
    }

    setFilteredSessions(result);
  };

  const handleResetFilters = () => {
    setCategoryFilter('Todos los temas');
    setStartDate('');
    setEndDate('');
    setSortField('Fecha de Envío');
    setSortDirection('desc');
    setFilteredSessions(sessions);
  };

  const handleSort = (field: keyof Session | 'Fecha de Envío') => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc'); // Default to desc for dates, asc for others could be better, but desc is fine
    }
  };

  // Apply sorting to filtered sessions before rendering
  const sortedAndFilteredSessions = [...filteredSessions].sort((a, b) => {
    let valA: any = a[sortField];
    let valB: any = b[sortField];

    if (sortField === 'Fecha de Envío') {
      valA = valA ? new Date(valA).getTime() : 0;
      valB = valB ? new Date(valB).getTime() : 0;
      if (isNaN(valA)) valA = 0;
      if (isNaN(valB)) valB = 0;
    } else if (typeof valA === 'string' && typeof valB === 'string') {
      valA = valA.toLowerCase();
      valB = valB.toLowerCase();
    }

    if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
    if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  // Get unique categories for the filter dropdown
  const categories = Array.from(new Set(sessions.map(s => s.Categoría).filter(Boolean)));

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center text-secondary font-bold">
        {error}
      </div>
    );
  }

  return (
    <section className="p-8 flex flex-col gap-8 max-w-7xl mx-auto w-full">
      {/* Page Header & Filters */}
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tighter text-on-surface mb-1">Listado de Sesiones</h2>
            <p className="text-on-surface-variant font-medium tracking-tight">Gestiona y revisa las actividades de media training programadas.</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-white text-on-surface text-sm font-bold rounded-lg flex items-center gap-2 hover:bg-surface-container transition-colors border border-outline-variant">
              <Download className="w-4 h-4" />
              Exportar Reporte
            </button>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="bg-white p-4 flex flex-wrap gap-6 items-center rounded-xl border border-outline-variant shadow-sm">
          <div className="flex flex-col gap-1.5 min-w-[200px]">
            <label className="text-[10px] font-bold uppercase tracking-widest text-primary ml-1">Filtrar por Tema</label>
            <div className="relative">
              <select 
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full bg-surface-container border border-outline-variant focus:border-primary focus:ring-0 text-sm font-manrope text-on-surface py-2 px-3 pr-10 rounded-md appearance-none"
              >
                <option value="Todos los temas">Todos los temas</option>
                {categories.map(cat => (
                  <option key={cat as string} value={cat as string}>{(cat as string)?.replace('_', ' ')}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-1.5 min-w-[240px]">
            <label className="text-[10px] font-bold uppercase tracking-widest text-primary ml-1">Rango de Fechas</label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <input 
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-surface-container border border-outline-variant focus:border-primary focus:ring-0 text-sm font-manrope text-on-surface py-2 px-3 rounded-md" 
                  type="date" 
                />
              </div>
              <span className="text-on-surface-variant text-xs font-bold">a</span>
              <div className="relative flex-1">
                <input 
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full bg-surface-container border border-outline-variant focus:border-primary focus:ring-0 text-sm font-manrope text-on-surface py-2 px-3 rounded-md" 
                  type="date" 
                />
              </div>
            </div>
          </div>
          <div className="ml-auto flex gap-2">
            <button 
              onClick={handleApplyFilters}
              className="bg-primary text-on-primary px-6 py-2.5 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity shadow-sm"
            >
              Aplicar Filtros
            </button>
            <button 
              onClick={handleResetFilters}
              className="text-on-surface-variant hover:text-primary transition-colors p-2"
              title="Limpiar filtros"
            >
              <FilterX className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white overflow-hidden rounded-xl border border-outline-variant shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low border-b border-outline-variant">
              <th 
                className="px-6 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-primary cursor-pointer hover:bg-surface-container-high transition-colors"
                onClick={() => handleSort('Fecha de Envío')}
              >
                Fecha {sortField === 'Fecha de Envío' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                className="px-6 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-primary cursor-pointer hover:bg-surface-container-high transition-colors"
                onClick={() => handleSort('Nombre')}
              >
                Usuario {sortField === 'Nombre' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                className="px-6 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-primary cursor-pointer hover:bg-surface-container-high transition-colors"
                onClick={() => handleSort('Empresa')}
              >
                Empresa {sortField === 'Empresa' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                className="px-6 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-primary cursor-pointer hover:bg-surface-container-high transition-colors"
                onClick={() => handleSort('Categoría')}
              >
                Tema {sortField === 'Categoría' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                className="px-6 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-primary cursor-pointer hover:bg-surface-container-high transition-colors"
                onClick={() => handleSort('Tiempo Total (segundos)')}
              >
                Duración {sortField === 'Tiempo Total (segundos)' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-primary text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {sortedAndFilteredSessions.map((session, index) => (
              <tr key={`${session.id}-${index}`} className="hover:bg-surface-container-low/50 transition-colors group">
                <td className="px-6 py-5">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-on-surface">
                      {new Date(session["Fecha de Envío"]).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </span>
                    <span className="text-[10px] text-on-surface-variant font-medium uppercase">
                      {new Date(session["Fecha de Envío"]).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                      {session.Nombre?.[0] || ''}{session.Apellido?.[0] || ''}
                    </div>
                    <span className="text-sm font-semibold text-on-surface">{session.Nombre} {session.Apellido}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="text-sm text-on-surface-variant">{session.Empresa}</span>
                </td>
                <td className="px-6 py-5">
                  <span className="px-3 py-1 bg-primary-container text-primary text-[10px] font-bold uppercase tracking-wider rounded border-l-2 border-primary">
                    {session.Categoría?.replace('_', ' ') || 'General'}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <span className="text-sm text-on-surface font-manrope">{session["Tiempo Total (segundos)"] || 0} seg</span>
                </td>
                <td className="px-6 py-5 text-right">
                  <Link to={`/sessions/${session.id}`} className="text-primary hover:underline font-bold text-xs uppercase tracking-tighter transition-colors">
                    Ver Detalle
                  </Link>
                </td>
              </tr>
            ))}
            {sortedAndFilteredSessions.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-10 text-center text-on-surface-variant italic">
                  No se encontraron sesiones con los filtros aplicados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        {/* Pagination / Footer */}
        <div className="px-6 py-4 bg-surface-container-low flex justify-between items-center border-t border-outline-variant">
          <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Mostrando {sortedAndFilteredSessions.length} de {sessions.length} sesiones</p>
          <div className="flex gap-1">
            <button className="w-8 h-8 flex items-center justify-center rounded-md border border-outline-variant bg-white text-on-surface hover:bg-surface-container-high transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-md bg-primary text-on-primary text-xs font-bold">1</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-md border border-outline-variant bg-white text-on-surface hover:bg-surface-container-high transition-colors text-xs font-bold">2</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-md border border-outline-variant bg-white text-on-surface hover:bg-surface-container-high transition-colors text-xs font-bold">3</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-md border border-outline-variant bg-white text-on-surface hover:bg-surface-container-high transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SessionList;
