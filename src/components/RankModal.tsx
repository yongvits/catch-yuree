import React, { useState, useEffect, useMemo } from 'react';
import { Trophy, Star, X, Trash2, Medal } from 'lucide-react';
import { GameDifficulty, RankEntry } from '../types/game';
import { TranslationStrings } from '../i18n/translations';
import { filterRankEntriesByDifficulty } from '../utils/rankStorage';

interface RankModalProps {
  isOpen: boolean;
  entries: RankEntry[];
  activeDifficulty: GameDifficulty;
  highlightEntryId?: string | null;
  t: TranslationStrings;
  onClearAll: () => void;
  onClose: () => void;
}

const FILTER_OPTIONS: ('all' | GameDifficulty)[] = ['all', 'easy', 'normal', 'hard', 'extreme'];

export const RankModal: React.FC<RankModalProps> = ({
  isOpen,
  entries,
  activeDifficulty,
  highlightEntryId,
  t,
  onClearAll,
  onClose,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | GameDifficulty>(activeDifficulty);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedFilter(activeDifficulty);
      setConfirmClear(false);
    }
  }, [isOpen, activeDifficulty]);

  const visibleEntries = useMemo(
    () => filterRankEntriesByDifficulty(entries, selectedFilter),
    [entries, selectedFilter]
  );

  if (!isOpen) return null;

  const formatTime = (sec: number) => `${sec.toFixed(1)} ${t.victorySecUnit}`;

  const renderRankBadge = (idx: number) => {
    const rank = idx + 1;
    if (rank === 1) {
      return (
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-amber-300 to-yellow-600 text-amber-950 font-black font-mono tabular-nums text-xs shadow-md">
          1
        </span>
      );
    }
    if (rank === 2) {
      return (
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-zinc-200 to-zinc-400 text-zinc-900 font-black font-mono tabular-nums text-xs shadow-md">
          2
        </span>
      );
    }
    if (rank === 3) {
      return (
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-amber-700 text-amber-950 font-black font-mono tabular-nums text-xs shadow-md">
          3
        </span>
      );
    }
    return (
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/10 text-amber-200/80 font-mono tabular-nums font-bold text-xs">
        {rank}
      </span>
    );
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50 p-4 font-['Kanit',sans-serif]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-gradient-to-b from-[#2a170e] to-[#1a0d05] border border-amber-500/40 rounded-3xl p-5 md:p-6 max-w-md md:max-w-lg w-full max-h-[88dvh] flex flex-col shadow-2xl text-amber-50 animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-amber-900/60 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="font-extrabold text-base md:text-lg text-amber-200 leading-tight">
                {t.rankTitle}
              </h3>
              <p className="text-[11px] text-amber-200/65">{t.rankSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.rankClose}
            className="w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 flex items-center justify-center text-zinc-400 hover:text-white transition cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Difficulty Filter Tabs */}
        <div className="flex items-center gap-1 p-1 bg-black/40 border border-amber-900/50 rounded-xl mt-3 shrink-0 overflow-x-auto">
          {FILTER_OPTIONS.map((opt) => {
            const isActive = selectedFilter === opt;
            const label = opt === 'all' ? t.rankFilterAll : t.rankDiffShort[opt];
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedFilter(opt)}
                className={`flex-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-amber-500 text-amber-950 shadow-sm'
                    : 'text-amber-200/75 hover:text-white hover:bg-white/5'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Rankings List */}
        <div className="flex-1 overflow-y-auto my-3 pr-1 space-y-2 min-h-[160px]">
          {visibleEntries.length === 0 ? (
            <div className="h-full min-h-[180px] flex flex-col items-center justify-center text-center px-4 py-8 bg-black/30 rounded-2xl border border-amber-900/40">
              <Medal className="w-10 h-10 text-amber-500/40 mb-2" />
              <p className="text-xs md:text-sm text-amber-200/70">{t.rankEmpty}</p>
            </div>
          ) : (
            visibleEntries.slice(0, 25).map((entry, idx) => {
              const isHighlighted = highlightEntryId === entry.id;
              return (
                <div
                  key={entry.id}
                  className={`rounded-2xl px-3.5 py-2.5 border flex items-center gap-3 transition ${
                    isHighlighted
                      ? 'bg-amber-500/20 border-amber-400 shadow-lg shadow-amber-500/15'
                      : idx === 0
                      ? 'bg-amber-950/60 border-amber-500/35'
                      : 'bg-black/35 border-amber-900/40'
                  }`}
                >
                  <div className="shrink-0">{renderRankBadge(idx)}</div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-white truncate">
                        {entry.name}
                      </span>
                      <div className="flex items-center gap-0.5 shrink-0" aria-label={`${entry.stars}/3 stars`}>
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${
                              s <= entry.stars
                                ? 'text-amber-400 fill-amber-400'
                                : 'text-amber-950/80 fill-amber-950/50 stroke-amber-800/60'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-amber-200/65">
                      <span>{t.rankDiffShort[entry.difficulty]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{entry.accuracy}%</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">x{entry.maxCombo}</span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-mono tabular-nums font-bold text-xs md:text-sm text-amber-200">
                      {formatTime(entry.elapsedTime)}
                    </div>
                    <div className="text-[10px] text-zinc-400 font-mono tabular-nums">
                      {entry.totalWeevils} {t.hudUnits}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-amber-900/60 flex items-center justify-between gap-2 shrink-0">
          {entries.length > 0 ? (
            confirmClear ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  className="min-h-[40px] px-3 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition whitespace-nowrap cursor-pointer"
                >
                  {t.rankClearConfirm}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="min-h-[40px] px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium transition whitespace-nowrap cursor-pointer"
                >
                  {t.rankCancel}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-black/40 hover:bg-red-950/60 border border-white/10 hover:border-red-500/40 text-zinc-400 hover:text-red-300 text-xs font-medium transition whitespace-nowrap cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t.rankClearBtn}</span>
              </button>
            )
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-5 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold text-xs md:text-sm shadow-lg transition whitespace-nowrap cursor-pointer"
          >
            {t.rankClose}
          </button>
        </div>
      </div>
    </div>
  );
};
