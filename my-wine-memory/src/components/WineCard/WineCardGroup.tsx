/**
 * WineCardGroup - Group variant for Records page
 */

import React from 'react';
import { motion } from 'framer-motion';
import type { WineCardGroupProps } from './types';
import { formatDate, getRatingColor, hasPrice, hasPurchaseLocation, hasImages } from './utils';

const WineCardGroup: React.FC<WineCardGroupProps> = ({
  wine,
  onClick,
  index = 0,
  groupStats,
  showImage = true,
  showStats = false,
  showPrice = false,
  showPurchaseLocation = false,
  showPrivacyToggle = false,
  onTogglePrivacy,
  onAddTasting,
}) => {
  const cover = hasImages(wine) ? wine.images[0] : undefined;

  return (
    <motion.div
      className="wine-group-card"
      onClick={onClick}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.05 }}
      whileHover={{ y: -1 }}
    >
      {showImage && cover && (
        <div className="wine-card-bg" style={{ backgroundImage: `url(${cover})` }} />
      )}
      <div className="wine-group-header">
        <div className="wine-info">
          <h3 className="wine-name">{wine.wineName}</h3>
          <p className="wine-producer">{wine.producer}</p>
          <p className="wine-location">
            {wine.country} - {wine.region}
          </p>
          {wine.vintage && <p className="wine-vintage">{wine.vintage}年</p>}
          {showPrice && hasPrice(wine) && wine.price > 0 && (
            <p className="wine-price">価格: ¥{wine.price.toLocaleString()}</p>
          )}
          {showPurchaseLocation && hasPurchaseLocation(wine) && wine.purchaseLocation && (
            <p className="wine-purchase-location">購入場所: {wine.purchaseLocation}</p>
          )}
        </div>
        {showStats && (
          <div className="wine-stats">
            <div className="rating-info">
              <span
                className="average-rating"
                style={{ color: getRatingColor(groupStats.averageRating) }}
              >
                {groupStats.averageRating.toFixed(1)}/10
              </span>
              <span className="rating-label">平均評価</span>
            </div>
          </div>
        )}
      </div>

      <div className="tasting-summary">
        <div className="tasting-count">
          <span className="count">{groupStats.recordCount}</span>
          <span className="label">回記録</span>
        </div>
        <div className="latest-tasting">
          <span className="date">最新: {formatDate(groupStats.latestDate)}</span>
        </div>
        {onAddTasting && (
          <button
            className="add-tasting-btn"
            onClick={(e) => {
              e.stopPropagation();
              onAddTasting(wine.id);
            }}
            title="新しいテイスティングを追加"
            aria-label="新しいテイスティングを追加"
          >
            ➕
          </button>
        )}
      </div>

      {groupStats.recentRecords && groupStats.recentRecords.length > 0 && (
        <div className="recent-tastings">
          <h4>最近のテイスティング</h4>
          <div className="tastings-preview">
            {groupStats.recentRecords.slice(0, 3).map((record) => (
              <div key={record.id} className="tasting-preview-item">
                <div className="tasting-date">{formatDate(record.tastingDate)}</div>
                <div
                  className="tasting-rating"
                  style={{ color: getRatingColor(record.overallRating) }}
                >
                  {record.overallRating.toFixed(1)}
                </div>
                <div className="tasting-mode">
                  {record.recordMode === 'quick' ? 'クイック' : '詳細'}
                </div>
                {showPrivacyToggle && onTogglePrivacy && (
                  <button
                    className={`privacy-indicator ${record.isPublic ? 'public' : 'private'}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onTogglePrivacy(record);
                    }}
                    title={record.isPublic ? '非公開にする' : '公開する'}
                    aria-label={record.isPublic ? '非公開にする' : '公開する'}
                  >
                    {record.isPublic ? '🌐' : '🔒'}
                  </button>
                )}
              </div>
            ))}
            {groupStats.recentRecords.length > 3 && (
              <div className="more-tastings">+{groupStats.recentRecords.length - 3}件</div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default WineCardGroup;
