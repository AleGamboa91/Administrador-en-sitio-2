import React from 'react';
import { FileText, ExternalLink } from 'lucide-react';
import { type Candidate } from '../data';

interface ComparativeDashboardProps {
  candidates: Candidate[];
  onSelect: (candidateId: string, tab?: string) => void;
}

export function ComparativeDashboard({ candidates, onSelect }: ComparativeDashboardProps) {
  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Encabezado */}
      <div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#1F2937] tracking-tight">
          Dashboard Comparativo
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          Vista gerencial de auditoría de talento y dictámenes de viabilidad.
        </p>
      </div>

      {/* Estado vacío */}
      {candidates.length === 0 ? (
        <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-12 text-center shadow-sm">
          <p className="text-gray-500 font-semibold uppercase tracking-widest text-sm">
            Agrega candidatos al archivo data.ts
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {candidates.map((candidate) => (
            <div
              key={candidate.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between gap-5"
            >
              <div className="space-y-5">
                {/* Avatar y Nombre centrados */}
                <div className="flex flex-col items-center text-center gap-2.5">
                  {candidate.avatar ? (
                    <img
                      src={candidate.avatar}
                      alt={candidate.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm aspect-square"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-gray-100 border border-gray-300 flex items-center justify-center text-sm font-bold text-gray-500">
                      {candidate.name
                        .split(' ')
                        .filter((w) => w.length > 2)
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join('')}
                    </div>
                  )}
                  <h3 className="font-extrabold text-sm text-[#1F2937] uppercase tracking-wide">
                    {candidate.name}
                  </h3>
                </div>

                {/* Caja de datos generales */}
                <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-3 pb-2.5 border-b border-gray-200/70">
                    <div>
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">
                        EDAD:
                      </span>
                      <span className="text-xs font-medium text-gray-700">
                        {candidate.age || 'No especificada'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">
                        RADICA EN:
                      </span>
                      <span className="text-xs font-medium text-gray-700">
                        {candidate.location || 'No especificado'}
                      </span>
                    </div>
                  </div>

                  <div className="pb-2.5 border-b border-gray-200/70">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">
                      INCORPORACIÓN:
                    </span>
                    <span className="text-xs font-medium text-gray-700">
                      {candidate.disponibilidad || 'No especificada'}
                    </span>
                  </div>

                  <div className="pb-2.5 border-b border-gray-200/70">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">
                      {candidate.trabajoLabel || 'TRABAJO ACTUAL:'}
                    </span>
                    <span className="text-xs font-bold text-[#1F2937] block mt-0.5">
                      {candidate.title}
                    </span>
                    {candidate.empresaActual && (
                      <span className="text-[11px] text-gray-500 block">
                        {candidate.empresaActual}
                      </span>
                    )}
                  </div>

                  <div>
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">
                      EXPERIENCIA:
                    </span>
                    <span className="text-xs font-semibold text-gray-700 leading-snug block mt-0.5 text-justify">
                      {candidate.experienciaResumen || candidate.sub}
                    </span>
                  </div>
                </div>

                {/* Perfil Académico */}
                <div className="space-y-1.5">
                  <h4 className="text-[10px] font-extrabold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></span>
                    PERFIL ACADÉMICO:
                  </h4>
                  <p className="text-xs text-gray-700 leading-relaxed pl-3 text-justify">
                    {candidate.school}
                  </p>
                </div>

                {/* Trayectoria Destacada */}
                {candidate.trayectoriaDestacada && candidate.trayectoriaDestacada.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-extrabold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></span>
                      TRAYECTORIA DESTACADA:
                    </h4>
                    <ul className="space-y-2 pl-3">
                      {candidate.trayectoriaDestacada.map((item, idx) => (
                        <li key={idx} className="text-[11px] text-gray-600 leading-relaxed flex items-start gap-1.5">
                          <span className="text-gray-400 mt-0.5 shrink-0">•</span>
                          <span className="text-justify">
                            <strong className="text-[#1F2937]">{item.title}</strong> — {item.desc}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Análisis Integral */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-extrabold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></span>
                    ANÁLISIS INTEGRAL:
                  </h4>
                  <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3.5 text-[11px] text-gray-700 leading-relaxed text-justify">
                    {candidate.analisisIntegral || candidate.gaps}
                  </div>
                </div>
              </div>

              {/* Botones inferiores */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                {candidate.cv ? (
                  <a
                    href={candidate.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 bg-white hover:bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold text-[#1F2937] flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 text-gray-600" />
                    Ver CV
                  </a>
                ) : (
                  <button
                    onClick={() => onSelect(candidate.id, 'cumplimiento')}
                    className="py-2.5 px-3 bg-white hover:bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold text-[#1F2937] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-gray-600" />
                    Cumplimiento
                  </button>
                )}

                <button
                  onClick={() => onSelect(candidate.id)}
                  className="py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Expediente
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
