import React from 'react';
import { Check, Copy, Trash2, X } from 'lucide-react';
import type { SavedPreparation } from '../types/liturgy';
import { CatholicEmblem } from './CatholicEmblems';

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
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1815]/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-drawer-title"
    >
      <div className="w-full max-w-lg bg-[#FCFBF7] h-full shadow-xl border-l border-[#DFD5C3] flex flex-col">
        <div className="px-6 py-5 border-b border-[#DFD5C3] border-t-[3px] border-t-[#9E1C20] bg-[#F3EEE3] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CatholicEmblem name="anchorCross" className="w-8 h-8" />
            <div>
              <h2 id="saved-drawer-title" className="font-serif text-2xl font-semibold text-[#1C1815]">
                Mis Preparaciones Guardadas
              </h2>
              <p className="text-xs text-[#5A5046] mt-0.5">
                Hojas litúrgicas, preces y moniciones guardadas en este dispositivo.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de preparaciones guardadas"
            className="p-2 min-h-[40px] min-w-[40px] flex items-center justify-center text-[#5A5046] hover:text-[#9E1C20] border border-[#D4C7B2] bg-[#FCFBF7] rounded-sm cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {preparations.length === 0 ? (
            <div className="p-8 border border-[#DFD5C3] bg-[#F3EEE3] rounded-sm text-center flex flex-col items-center">
              <CatholicEmblem name="wheatGrapes" className="w-11 h-11 mb-3" />
              <p className="font-serif text-xl text-[#1C1815]">
                Aún no tienes preparaciones guardadas
              </p>
              <p className="mt-2 text-sm text-[#5A5046]">
                Configura la hora canónica, las preces y las moniciones del día y pulsa «Guardar preparación».
              </p>
            </div>
          ) : (
            preparations.map((prep) => (
              <article
                key={prep.id}
                className="p-5 border border-[#DFD5C3] rounded-sm bg-[#F8F5EE] space-y-3"
              >
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#5A5046]">
                  <span className="tabular-nums font-semibold text-[#9E1C20]">{prep.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="uppercase">{prep.hour}</span>
                  <span aria-hidden="true">·</span>
                  <span>{prep.color}</span>
                </div>

                <h3 className="font-serif text-xl font-semibold text-[#1C1815]">
                  {prep.celebrationTitle}
                </h3>

                <p className="text-xs text-[#5A5046]">
                  Ocasión: {prep.occasion}
                </p>

                {prep.customNotes && (
                  <p className="text-xs text-[#5A5046] italic">
                    Notas: {prep.customNotes}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#DFD5C3]/80">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onLoadPreparation(prep)}
                      className="min-h-[36px] px-3 py-1.5 text-xs font-medium text-[#FCFBF7] bg-[#9E1C20] hover:bg-[#7D1418] rounded-sm cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Cargar en editor
                    </button>
                    <button
                      type="button"
                      onClick={() => onCopyPreparation(prep)}
                      className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 text-xs font-medium text-[#1C1815] bg-[#FCFBF7] border border-[#D4C7B2] hover:bg-[#EAE1D0] rounded-sm cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copiedId === prep.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#2D5A36]" />
                          <span>Copiada</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#9E1C20]" />
                          <span>Copiar texto</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeletePreparation(prep.id)}
                    aria-label={`Eliminar preparación ${prep.celebrationTitle} del ${prep.date}`}
                    className="p-2 text-[#5A5046] hover:text-[#9E1C20] cursor-pointer"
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
