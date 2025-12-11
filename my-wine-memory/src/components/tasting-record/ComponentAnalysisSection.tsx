import React from 'react';
import type { ComponentAnalysisData, NestedInputChangeHandler } from '../../types/tastingRecordForm';

interface ComponentAnalysisSectionProps {
  data: ComponentAnalysisData;
  onNestedChange: NestedInputChangeHandler;
}

const ComponentAnalysisSection: React.FC<ComponentAnalysisSectionProps> = ({
  data,
  onNestedChange,
}) => {
  return (
    <div className="form-section">
      <h3>成分分析</h3>
      <div className="components-grid">
        <div className="component-item">
          <label>酸味 ({data.acidity}/10)</label>
          <input
            type="range"
            className="component-slider"
            min="1"
            max="10"
            step="1"
            value={data.acidity}
            onChange={(e) => onNestedChange('componentAnalysis', 'acidity', parseInt(e.target.value))}
          />
        </div>
        <div className="component-item">
          <label>タンニン ({data.tannins}/10)</label>
          <input
            type="range"
            className="component-slider"
            min="1"
            max="10"
            step="1"
            value={data.tannins}
            onChange={(e) => onNestedChange('componentAnalysis', 'tannins', parseInt(e.target.value))}
          />
        </div>
        <div className="component-item">
          <label>甘味 ({data.sweetness}/10)</label>
          <input
            type="range"
            className="component-slider"
            min="1"
            max="10"
            step="1"
            value={data.sweetness}
            onChange={(e) => onNestedChange('componentAnalysis', 'sweetness', parseInt(e.target.value))}
          />
        </div>
        <div className="component-item">
          <label>ボディ ({data.body}/10)</label>
          <input
            type="range"
            className="component-slider"
            min="1"
            max="10"
            step="1"
            value={data.body}
            onChange={(e) => onNestedChange('componentAnalysis', 'body', parseInt(e.target.value))}
          />
        </div>
        <div className="component-item">
          <label>アルコール感 ({data.alcohol}/10)</label>
          <input
            type="range"
            className="component-slider"
            min="1"
            max="10"
            step="1"
            value={data.alcohol}
            onChange={(e) => onNestedChange('componentAnalysis', 'alcohol', parseInt(e.target.value))}
          />
        </div>
      </div>
    </div>
  );
};

export default ComponentAnalysisSection;
