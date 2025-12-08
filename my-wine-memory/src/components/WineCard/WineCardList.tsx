/**
 * WineCardList - List variant for SelectWine page
 */

import React from 'react';
import { motion } from 'framer-motion';
import type { WineCardListProps } from './types';
import { hasReferenceCount } from './utils';

const WineCardList: React.FC<WineCardListProps> = ({ wine, onClick, index = 0 }) => {
  return (
    <motion.div
      className="wine-list-item"
      onClick={onClick}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2, delay: index * 0.03 }}
      whileHover={{ x: 4 }}
    >
      <div className="wine-info">
        <h3 className="wine-name">{wine.wineName}</h3>
        <p className="wine-producer">{wine.producer}</p>
        <div className="wine-details-mobile">
          <p className="wine-location">
            {wine.country} - {wine.region}
          </p>
          {wine.vintage && <p className="wine-vintage">{wine.vintage}年</p>}
        </div>
      </div>
      <div className="wine-stats">
        {hasReferenceCount(wine) && (
          <span className="reference-count">
            {wine.referenceCount > 0 ? `${wine.referenceCount}回記録` : '新規ワイン'}
          </span>
        )}
        <span className="select-arrow">→</span>
      </div>
    </motion.div>
  );
};

export default WineCardList;
