import React, { useState, useEffect } from 'react';
import { Star, Trophy, CheckCircle2 } from 'lucide-react';
import { TranslationStrings } from '../i18n/translations';
import { getLastPlayerName } from '../utils/rankStorage';

interface VictoryModalProps {
  isOpen: boolean;
  totalWeevils: number;
  elapsedTime: number;
  maxCombo: number;
  accuracy: number;
  bestTime: number | null;
  t: TranslationStrings;
  savedRankPosition: number | null;
  onSaveRank: (playerName: string, stars: number) => void;
  onOpenRankModal: () => void;
  onPlayAgain: () => void;
  onNextDifficulty?: () => void;
  hasNextDifficulty?: boolean;
  nextLevelNumber?: number;
  onOpenTitle?: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  isOpen,
  totalWeevils,
  elapsedTime,
  maxCombo,
  accuracy,
  bestTime,
  t,
  savedRankPosition,
  onSaveRank,
  onOpenRankModal,
  onPlayAgain,
  onNextDifficulty,
  hasNextDifficulty,
  nextLevelNumber,
  onOpenTitle,
}) => {
  const [playerName, setPlayerName] = useState('');

  useEffect(() => {
    if (isOpen) {
      const last = getLastPlayerName();
      if (last) {
        setPlayerName(last);
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const formatSecs = (sec: number) => {
    return `${sec.toFixed(1)} ${t.victorySecUnit}`;
  };

  // Classic 3-star rating
  let stars = 1;
  if (accuracy >= 65 && elapsedTime <= totalWeevils * 0.9) {
    stars = 3;
  } else if (accuracy >= 45) {
    stars = 2;
  }

  const isNewBest = bestTime === null || elapsedTime <= bestTime;

  const handleSubmitRank = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = playerName.trim();
    if (!cleaned) return;
    onSaveRank(cleaned, stars);
  };

  return (
    <div className="fixed inset-0 bg-amber-950/85 backdrop-blur-md flex flex-col justify-center items-center z-50 p-4 transition-all duration-300 font-['Kanit',sans-serif]">
      <div className="bg-gradient-to-b from-amber-900 to-amber-950 p-5 md:p-7 rounded-3xl border border-amber-500/40 shadow-2xl text-center max-w-sm md:max-w-md w-full max-h-[92dvh] overflow-y-auto relative animate-in fade-in zoom-in-95 duration-300">
        {/* Glow ambient background */}
        <div className="absolute -top-16 -left-16 w-36 h-36 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-36 h-36 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none" />

        <h2 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-300 to-amber-400 mt-1">
          {t.victoryTitle}
        </h2>

        <p className="text-amber-100/90 mt-1.5 text-xs md:text-sm">
          {t.victorySubtitle(totalWeevils)}
        </p>

        {/* Classic 3-Star Rating */}
        <div className="flex justify-center items-center gap-2 my-4">
          {[1, 2, 3].map((s) => (
            <Star
              key={s}
              className={`w-8 h-8 md:w-9 md:h-9 transition-transform ${
                s <= stars
                  ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.65)] scale-110'
                  : 'text-amber-950/70 fill-amber-950/40 stroke-amber-800/80'
              }`}
            />
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2 bg-black/40 border border-amber-500/20 rounded-2xl p-3 my-3">
          <div className="flex flex-col items-center">
            <span className="text-amber-400/80 text-[10px] md:text-xs font-semibold">
              {t.victoryTime}
            </span>
            <span className="text-white font-mono tabular-nums font-bold text-xs md:text-sm mt-0.5">
              {formatSecs(elapsedTime)}
            </span>
            {isNewBest && (
              <span className="text-[10px] text-emerald-300 mt-0.5 font-semibold">
                {t.victoryNewBest}
              </span>
            )}
          </div>

          <div className="flex flex-col items-center border-x border-amber-500/20">
            <span className="text-amber-400/80 text-[10px] md:text-xs font-semibold">
              {t.victoryCombo}
            </span>
            <span className="text-white font-mono tabular-nums font-bold text-xs md:text-sm mt-0.5">
              x{maxCombo}
            </span>
            <span className="text-[10px] text-zinc-400 mt-0.5">{t.victoryComboSub}</span>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-amber-400/80 text-[10px] md:text-xs font-semibold">
              {t.victoryAccuracy}
            </span>
            <span className="text-white font-mono tabular-nums font-bold text-xs md:text-sm mt-0.5">
              {accuracy}%
            </span>
            <span className="text-[10px] text-zinc-400 mt-0.5">{t.victoryAccuracySub}</span>
          </div>
        </div>

        {/* Player Name & Rank Save Section */}
        <div className="bg-black/45 border border-amber-500/25 rounded-2xl p-3.5 my-3 text-left">
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
              <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{t.rankTitle}</span>
            </div>
            <button
              type="button"
              onClick={onOpenRankModal}
              className="text-xs font-bold text-amber-300 hover:text-amber-100 underline underline-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.rankOpenBtn}
            </button>
          </div>

          {savedRankPosition !== null ? (
            <div className="flex items-center justify-between gap-2 bg-emerald-950/60 border border-emerald-500/40 rounded-xl px-3 py-2.5">
              <div className="flex items-center gap-2 text-emerald-200 text-xs md:text-sm font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{t.rankSavedBadge(savedRankPosition)}</span>
              </div>
              <button
                type="button"
                onClick={onOpenRankModal}
                className="px-3 py-1.5 rounded-lg bg-emerald-500/25 hover:bg-emerald-500/40 text-emerald-100 text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.rankOpenBtn}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitRank} className="flex items-center gap-2">
              <input
                type="text"
                maxLength={24}
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder={t.rankNamePlaceholder}
                className="flex-1 min-w-0 min-h-[44px] bg-amber-950/85 border border-amber-500/40 focus:border-amber-300 rounded-xl px-3.5 py-2 text-sm text-white placeholder-amber-200/45 outline-none select-text"
              />
              <button
                type="submit"
                disabled={!playerName.trim()}
                className="shrink-0 min-h-[44px] px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-45 text-amber-950 font-extrabold text-xs md:text-sm transition active:scale-95 whitespace-nowrap cursor-pointer"
              >
                {t.rankSaveBtn}
              </button>
            </form>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex flex-col gap-2">
          {onOpenTitle && (
            <button
              type="button"
              onClick={onOpenTitle}
              className="w-full min-h-[44px] flex items-center justify-center bg-black/60 hover:bg-zinc-800 font-bold py-2.5 px-4 rounded-xl shadow-lg transition duration-200 active:scale-95 text-xs md:text-sm text-amber-200 border border-white/20 whitespace-nowrap cursor-pointer"
            >
              <span>{t.titleReturnToTitle}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onPlayAgain}
            className="w-full min-h-[44px] flex items-center justify-center bg-gradient-to-r from-amber-600 to-amber-800 hover:from-amber-500 hover:to-amber-700 font-bold py-2.5 px-4 rounded-xl shadow-lg transition duration-200 active:scale-95 text-xs md:text-sm text-white border border-amber-400/30 whitespace-nowrap cursor-pointer"
          >
            <span>{t.victoryPlayAgain}</span>
          </button>

          {hasNextDifficulty && onNextDifficulty && (
            <button
              type="button"
              onClick={onNextDifficulty}
              className="w-full min-h-[44px] flex items-center justify-center bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 font-bold py-2.5 px-4 rounded-xl shadow-lg transition duration-200 active:scale-95 text-xs md:text-sm text-white border border-emerald-400/30 whitespace-nowrap cursor-pointer"
            >
              <span>{t.victoryNextDiff(nextLevelNumber ?? 2)}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
