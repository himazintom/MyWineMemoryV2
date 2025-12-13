/**
 * WineCardDetail - Detail variant for WineDetail page tasting records
 */

import React from 'react';
import { motion } from 'framer-motion';
import type { WineRecord } from '../../types';
import type { WineCardDetailProps } from './types';
import { formatDate, getRatingColor, hasTastingDate } from './utils';

const WineCardDetail: React.FC<WineCardDetailProps> = ({
  wine,
  onClick,
  showRating = true,
  showRecordMode = true,
  showActions = false,
  onEdit,
  onDelete,
}) => {
  // This variant requires a WineRecord (combined wine + tasting data)
  if (!hasTastingDate(wine)) {
    return null;
  }

  const record = wine as WineRecord;

  return (
    <motion.div
      className="tasting-record-card"
      onClick={onClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      <div className="record-header">
        <div className="record-date">{formatDate(record.tastingDate)}</div>
        {showRating && (
          <div
            className="record-rating"
            style={{ color: getRatingColor(record.overallRating) }}
          >
            {record.overallRating.toFixed(1)}/10
          </div>
        )}
        {showRecordMode && (
          <div className="record-mode-badge">
            {record.recordMode === 'quick' ? 'クイック' : '詳細'}
          </div>
        )}
      </div>

      {showActions && (
        <div className="record-actions">
          {onEdit && (
            <button
              className="edit-record-button"
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              aria-label="編集"
            >
              ✏️ 編集
            </button>
          )}
          {onDelete && (
            <button
              className="delete-record-button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              aria-label="削除"
            >
              🗑️ 削除
            </button>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default WineCardDetail;
