/**
 * WineCard - Main component that delegates to variant-specific components
 *
 * This provides backwards compatibility while internally using
 * smaller, focused components for each variant.
 */

import React from 'react';
import type { WineCardProps } from './types';
import WineCardPhoto from './WineCardPhoto';
import WineCardList from './WineCardList';
import WineCardGroup from './WineCardGroup';
import WineCardRecord from './WineCardRecord';
import WineCardDetail from './WineCardDetail';
import WineCardSimple from './WineCardSimple';

// Re-export types for convenience
export type { WineCardProps, WineCardVariant, GroupStats, WineData } from './types';

// Re-export individual components for direct use
export {
  WineCardPhoto,
  WineCardList,
  WineCardGroup,
  WineCardRecord,
  WineCardDetail,
  WineCardSimple,
};

/**
 * Main WineCard component - delegates to appropriate variant
 * For new code, prefer using the specific variant components directly
 */
const WineCard: React.FC<WineCardProps> = ({
  wine,
  onClick,
  index = 0,
  variant = 'photo',
  showImage = true,
  showRating = true,
  showStats = false,
  showDate = true,
  showPrice = false,
  showPurchaseLocation = false,
  showRecordMode = true,
  showPrivacyToggle = false,
  showActions = false,
  groupStats,
  onEdit,
  onDelete,
  onTogglePrivacy,
  onAddTasting,
}) => {
  switch (variant) {
    case 'photo':
      return (
        <WineCardPhoto
          wine={wine}
          onClick={onClick}
          index={index}
          showImage={showImage}
          showRating={showRating}
          showDate={showDate}
          showPrice={showPrice}
          showRecordMode={showRecordMode}
        />
      );

    case 'list':
      return <WineCardList wine={wine} onClick={onClick} index={index} />;

    case 'group':
      if (!groupStats) {
        console.warn('WineCard: groupStats is required for "group" variant');
        return null;
      }
      return (
        <WineCardGroup
          wine={wine}
          onClick={onClick}
          index={index}
          groupStats={groupStats}
          showImage={showImage}
          showStats={showStats}
          showPrice={showPrice}
          showPurchaseLocation={showPurchaseLocation}
          showPrivacyToggle={showPrivacyToggle}
          onTogglePrivacy={onTogglePrivacy}
          onAddTasting={onAddTasting}
        />
      );

    case 'record':
      return (
        <WineCardRecord
          wine={wine}
          onClick={onClick}
          index={index}
          showImage={showImage}
          showRating={showRating}
          showDate={showDate}
          showRecordMode={showRecordMode}
        />
      );

    case 'detail':
      return (
        <WineCardDetail
          wine={wine}
          onClick={onClick}
          showRating={showRating}
          showRecordMode={showRecordMode}
          showActions={showActions}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      );

    case 'simple':
      return <WineCardSimple wine={wine} />;

    default:
      return null;
  }
};

export default WineCard;
