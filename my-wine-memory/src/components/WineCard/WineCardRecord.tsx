/**
 * WineCardRecord - Record variant for public profile display
 */

import React from 'react';
import { motion } from 'framer-motion';
import type { WineCardRecordProps } from './types';
import { formatDate, hasRating, hasTastingDate, hasRecordMode, hasImages } from './utils';

const WineCardRecord: React.FC<WineCardRecordProps> = ({
  wine,
  onClick,
  index = 0,
  showImage = true,
  showRating = true,
  showDate = true,
  showRecordMode = true,
}) => {
  const cover = hasImages(wine) ? wine.images[0] : undefined;

  return (
    <motion.div
      className="wine-record-card"
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2, delay: index * 0.05 }}
      whileHover={{ scale: 1.02 }}
    >
      {showImage && hasImages(wine) && (
        <div className="record-image">
          <img src={cover} alt={wine.wineName} loading="lazy" />
        </div>
      )}

      <div className="record-content">
        <div className="wine-header">
          <h4 className="wine-name">{wine.wineName}</h4>
          <p className="wine-producer">{wine.producer}</p>
          <p className="wine-location">
            {wine.country} - {wine.region}
          </p>
          {wine.vintage && <p className="wine-vintage">{wine.vintage}年</p>}
        </div>

        {showRating && hasRating(wine) && (
          <div className="wine-rating">
            <span className="rating-value">{wine.overallRating.toFixed(1)}</span>
            <span className="rating-scale">/10.0</span>
            <div className="rating-stars">
              {'★'.repeat(Math.floor(wine.overallRating / 2))}
              {'☆'.repeat(5 - Math.floor(wine.overallRating / 2))}
            </div>
          </div>
        )}

        <div className="wine-meta">
          {showDate && hasTastingDate(wine) && (
            <span className="tasting-date">{formatDate(wine.tastingDate)}</span>
          )}
          {showRecordMode && hasRecordMode(wine) && (
            <span className="record-mode">
              {wine.recordMode === 'detailed' ? '詳細記録' : 'クイック記録'}
            </span>
          )}
        </div>

        {'notes' in wine && wine.notes && (
          <div className="wine-notes">
            <p>{wine.notes as string}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default WineCardRecord;
