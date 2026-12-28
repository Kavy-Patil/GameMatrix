import React from 'react';
import { ThumbsUp } from 'lucide-react';
import { FACTS_CHECKED_ON } from '../../data/catalog/facts';
import { formatCount } from '../../utils/gameText';

interface SteamReviewScoreProps {
  reviews: { positive: number; total: number };
  /** Adds the number of reviews and says where the score comes from */
  detailed?: boolean;
}

const scoreColor = (positive: number) =>
  positive >= 80 ? 'text-emerald-400' : positive >= 60 ? 'text-amber-400' : 'text-rose-400';

export const SteamReviewScore: React.FC<SteamReviewScoreProps> = ({ reviews, detailed = false }) => {
  const { positive, total } = reviews;
  const description = `${positive}% of ${total.toLocaleString('en-US')} Steam user reviews are positive (checked ${FACTS_CHECKED_ON})`;

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${scoreColor(positive)}`}
      title={description}
      aria-label={description}
    >
      <ThumbsUp className="w-3.5 h-3.5" />
      <span>
        {positive}%{detailed && ` positive on Steam (${formatCount(total)} reviews)`}
      </span>
    </span>
  );
};
