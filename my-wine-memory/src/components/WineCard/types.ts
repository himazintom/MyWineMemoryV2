/**
 * WineCard component types and shared interfaces
 */

import type { WineRecord, WineMaster, TastingRecord, PublicWineRecord } from '../../types';

// WineCard accepts only types that have wine information (not pure TastingRecord)
export type WineData = WineRecord | WineMaster | PublicWineRecord;

export type WineCardVariant = 'photo' | 'list' | 'group' | 'record' | 'detail' | 'simple';

export interface GroupStats {
  averageRating: number;
  recordCount: number;
  latestDate: Date;
  recentRecords?: TastingRecord[];
}

export interface BaseWineCardProps {
  wine: WineData;
  onClick?: () => void;
  index?: number;
}

export interface WineCardPhotoProps extends BaseWineCardProps {
  showImage?: boolean;
  showRating?: boolean;
  showDate?: boolean;
  showPrice?: boolean;
  showRecordMode?: boolean;
}

export interface WineCardListProps extends BaseWineCardProps {}

export interface WineCardGroupProps extends BaseWineCardProps {
  groupStats: GroupStats;
  showImage?: boolean;
  showStats?: boolean;
  showPrice?: boolean;
  showPurchaseLocation?: boolean;
  showPrivacyToggle?: boolean;
  onTogglePrivacy?: (record: TastingRecord) => void;
  onAddTasting?: (wineId: string) => void;
}

export interface WineCardRecordProps extends BaseWineCardProps {
  showImage?: boolean;
  showRating?: boolean;
  showDate?: boolean;
  showRecordMode?: boolean;
}

export interface WineCardDetailProps extends BaseWineCardProps {
  showRating?: boolean;
  showRecordMode?: boolean;
  showActions?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

export interface WineCardSimpleProps {
  wine: WineData;
}

// Full WineCard props for backwards compatibility
export interface WineCardProps {
  wine: WineData;
  onClick?: () => void;
  index?: number;
  variant?: WineCardVariant;
  showImage?: boolean;
  showRating?: boolean;
  showStats?: boolean;
  showDate?: boolean;
  showPrice?: boolean;
  showPurchaseLocation?: boolean;
  showRecordMode?: boolean;
  showPrivacyToggle?: boolean;
  showActions?: boolean;
  groupStats?: GroupStats;
  onEdit?: () => void;
  onDelete?: () => void;
  onTogglePrivacy?: (record: TastingRecord) => void;
  onAddTasting?: (wineId: string) => void;
}
