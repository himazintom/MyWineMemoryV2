/**
 * WineCardPhoto - Photo variant for home screen display
 */

import React from 'react';
import { motion } from 'framer-motion';
import type { WineCardPhotoProps } from './types';
import { formatDate, hasRating, hasRecordMode, hasPrice, hasImages } from './utils';

const WineCardPhoto: React.FC<WineCardPhotoProps> = ({
  wine,
  onClick,
  index = 0,
  showImage = true,
  showRating = true,
  showDate = true,
  showPrice = false,
  showRecordMode = true,
}) => {
  const cover = hasImages(wine) ? wine.images[0] : undefined;

  return (
    <motion.div
      className="wine-card wine-card--photo"
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        duration: 0.3,
        delay: index * 0.05,
        ease: [0.4, 0.0, 0.2, 1],
      }}
      whileHover={{
        y: -4,
        transition: { duration: 0.2 },
      }}
      whileTap={{ scale: 0.98 }}
      layout
    >
      {showImage && cover && (
        <div className="wine-card-bg" style={{ backgroundImage: `url(${cover})` }} />
      )}
      <div className="wine-card-body">
        <div className="wine-card-header">
          <h3 className="wine-name">{wine.wineName}</h3>
          {showRating && hasRating(wine) && (
            <div className="wine-rating">
              <span className="rating-score">{wine.overallRating.toFixed(1)}</span>
              <span className="rating-scale">/10</span>
            </div>
          )}
        </div>

        <div className="wine-info">
          <p className="producer">
            <span className="label">生産者:</span> {wine.producer}
          </p>
          <p className="location">
            <span className="label">産地:</span> {wine.country} - {wine.region}
          </p>
          {wine.vintage && (
            <p className="vintage">
              <span className="label">年:</span> {wine.vintage}
            </p>
          )}
          {showPrice && hasPrice(wine) && wine.price && (
            <p className="price">
              <span className="label">価格:</span> ¥{wine.price.toLocaleString()}
            </p>
          )}
        </div>

        <div className="wine-card-footer">
          {showDate && 'createdAt' in wine && (
            <span className="record-date">{formatDate(wine.createdAt as Date)}</span>
          )}
          {showRecordMode && hasRecordMode(wine) && (
            <span className="record-mode">
              {wine.recordMode === 'quick' ? 'クイック記録' : '詳細記録'}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default WineCardPhoto;
