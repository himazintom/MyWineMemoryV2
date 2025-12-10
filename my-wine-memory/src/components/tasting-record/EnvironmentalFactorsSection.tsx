import React from 'react';
import type { EnvironmentalFactorsData, NestedInputChangeHandler } from '../../types/tastingRecordForm';

interface EnvironmentalFactorsSectionProps {
  data: EnvironmentalFactorsData;
  foodPairings: string;
  referenceUrls: string[];
  onNestedChange: NestedInputChangeHandler;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onAddReferenceUrl: () => void;
  onUpdateReferenceUrl: (index: number, value: string) => void;
  onRemoveReferenceUrl: (index: number) => void;
}

const EnvironmentalFactorsSection: React.FC<EnvironmentalFactorsSectionProps> = ({
  data,
  foodPairings,
  referenceUrls,
  onNestedChange,
  onInputChange,
  onAddReferenceUrl,
  onUpdateReferenceUrl,
  onRemoveReferenceUrl,
}) => {
  return (
    <>
      {/* Environmental Factors */}
      <div className="form-section">
        <h3>環境・条件</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="temperature">サービス温度</label>
            <input
              id="temperature"
              name="temperature"
              type="text"
              value={data.temperature}
              onChange={(e) => onNestedChange('environmentalFactors', 'temperature', e.target.value)}
              placeholder="例: 16-18℃"
            />
          </div>
          <div className="form-group">
            <label htmlFor="glassware">グラス</label>
            <input
              id="glassware"
              name="glassware"
              type="text"
              value={data.glassware}
              onChange={(e) => onNestedChange('environmentalFactors', 'glassware', e.target.value)}
              placeholder="例: ボルドーグラス"
            />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="decantingTime">デカンタージュ時間</label>
          <input
            id="decantingTime"
            name="decantingTime"
            type="text"
            value={data.decantingTime}
            onChange={(e) => onNestedChange('environmentalFactors', 'decantingTime', e.target.value)}
            placeholder="例: 1時間、なし"
          />
        </div>
      </div>

      {/* Food Pairings */}
      <div className="form-section">
        <h3>フードペアリング</h3>
        <div className="form-group">
          <label htmlFor="foodPairings">料理との相性</label>
          <textarea
            id="foodPairings"
            name="foodPairings"
            value={foodPairings}
            onChange={onInputChange}
            placeholder="一緒に楽しんだ料理や、合いそうな料理"
            rows={3}
          />
        </div>
      </div>

      {/* Reference URLs */}
      <div className="form-section">
        <h3>参考リンク</h3>
        {referenceUrls.map((url, index) => (
          <div key={index} className="reference-url-item">
            <input
              type="url"
              value={url}
              onChange={(e) => onUpdateReferenceUrl(index, e.target.value)}
              placeholder="https://example.com"
            />
            <button
              type="button"
              className="remove-url-button"
              onClick={() => onRemoveReferenceUrl(index)}
            >
              削除
            </button>
          </div>
        ))}
        <button
          type="button"
          className="add-url-button"
          onClick={onAddReferenceUrl}
        >
          + 参考リンクを追加
        </button>
      </div>
    </>
  );
};

export default EnvironmentalFactorsSection;
