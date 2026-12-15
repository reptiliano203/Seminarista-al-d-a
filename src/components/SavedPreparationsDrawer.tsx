import React from 'react';
import { Check, Copy, Trash2, X } from 'lucide-react';
import type { SavedPreparation } from '../types/liturgy';

interface SavedPreparationsDrawerProps {
  open: boolean;
  preparations: SavedPreparation[];
  copiedId: string | null;
  onClose: () => void;
  onLoadPreparation: (prep: SavedPreparation) => void;
  onCopyPreparation: (prep: SavedPreparation) => void;
  onDeletePreparation: (id: string) => void;
}

export const SavedPreparationsDrawer: React.FC<SavedPreparationsDrawerProps> = ({
  open,
  preparations,
  copiedId,
  onClose,
  onLoadPreparation,
  onCopyPreparation,
  onDeletePreparation,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-stone-950/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-drawer-title"
    >
      <div className="w-full max-w-lg bg-white h-full shadow-xl border-l border-stone-200 flex flex-col">
        <div className="px-6 py-5 border-b border-stone-200 flex items-center justify-between gap-4">
          <div>
            <h2 id="saved-drawer-title" className="font-serif text-2xl font-semibold text-stone-950">
              Mis Preparaciones Guardadas
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Hojas litúrgicas, preces y moniciones guardadas en este dispositivo.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de preparaciones guardadas"
            className="p-2 min-h-[40px] min-w-[40px] flex items-center justify-center text-stone-600 hover:text-stone-950 border border-stone-200 rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {preparations.length === 0 ? (
            <div className="p-8 border border-stone-200 bg-[#FAFAF9] rounded-sm text-center">
              <p className="font-serif text-xl text-stone-800">
                Aún no tienes preparaciones guardadas
              </p>
              <p className="mt-2 text-sm text-stone-500">
                Configura la hora canónica, las preces y las moniciones del día y pulsa «Guardar preparación».
              </p>
            </div>
          ) : (
            preparations.map((prep) => (
              <article
                key={prep.id}
                className="p-5 border border-stone-200 rounded-sm bg-[#FAFAF9] space-y-3"
              >
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-stone-500">
                  <span className="tabular-nums font-medium text-stone-800">{prep.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="uppercase">{prep.hour}</span>
                  <span aria-hidden="true">·</span>
                  <span>{prep.color}</span>
                </div>

                <h3 className="font-serif text-xl font-semibold text-stone-950">
                  {prep.celebrationTitle}
                </h3>

                <p className="text-xs text-stone-600">
                  Ocasión: {prep.occasion}
                </p>

                {prep.customNotes && (
                  <p className="text-xs text-stone-600 italic">
                    Notas: {prep.customNotes}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-stone-200">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onLoadPreparation(prep)}
                      className="min-h-[36px] px-3 py-1.5 text-xs font-medium text-white bg-stone-900 hover:bg-stone-800 rounded-md cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Cargar en editor
                    </button>
                    <button
                      type="button"
                      onClick={() => onCopyPreparation(prep)}
                      className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 text-xs font-medium text-stone-800 bg-white border border-stone-300 hover:bg-stone-50 rounded-md cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copiedId === prep.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-800" />
                          <span>Copiada</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar texto</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeletePreparation(prep.id)}
                    aria-label={`Eliminar preparación ${prep.celebrationTitle} del ${prep.date}`}
                    className="p-2 text-stone-500 hover:text-rose-700 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
