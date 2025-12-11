import React from 'react';
import type { AromaAnalysisData, NestedInputChangeHandler } from '../../types/tastingRecordForm';

const AROMA_CATEGORIES = ['果実', '花', 'スパイス', '木', '土', 'ハーブ', 'ミネラル', '動物的', '化学的'];

interface AromaAnalysisSectionProps {
  data: AromaAnalysisData;
  onNestedChange: NestedInputChangeHandler;
  onCategoryToggle: (category: string) => void;
}

const AromaAnalysisSection: React.FC<AromaAnalysisSectionProps> = ({
  data,
  onNestedChange,
  onCategoryToggle,
}) => {
  return (
    <div className="form-section">
      <h3>香り分析</h3>
      <div className="form-group">
        <label htmlFor="firstImpression">第一印象</label>
        <select
          id="firstImpressionSelect"
          value={data.firstImpression}
          onChange={(e) => onNestedChange('aromaAnalysis', 'firstImpression', e.target.value)}
          style={{ marginBottom: '0.5rem' }}
        >
          <option value="">選択してください</option>
          <option value="非常に弱い（ほとんど香らない）">非常に弱い（ほとんど香らない）</option>
          <option value="弱い（かすかに香る）">弱い（かすかに香る）</option>
          <option value="中程度（適度に香る）">中程度（適度に香る）</option>
          <option value="強い（はっきりと香る）">強い（はっきりと香る）</option>
          <option value="非常に強い（非常に香りが高い）">非常に強い（非常に香りが高い）</option>
          <option value="若々しい果実の香り">若々しい果実の香り</option>
          <option value="花のような上品な香り">花のような上品な香り</option>
          <option value="熻製香やバニラの香り">熻製香やバニラの香り</option>
          <option value="土やミネラルの香り">土やミネラルの香り</option>
        </select>
        <textarea
          id="firstImpression"
          name="firstImpression"
          value={data.firstImpression}
          onChange={(e) => onNestedChange('aromaAnalysis', 'firstImpression', e.target.value)}
          placeholder="または自由記入（グラスに注いだ直後の香りの印象）"
          rows={2}
          style={{ fontSize: '0.9rem' }}
        />
        <small className="field-help">選択肢から選ぶか、自由に記入してください</small>
      </div>
      <div className="form-group">
        <label htmlFor="afterSwirling">スワリング後</label>
        <select
          id="afterSwirlingSelect"
          value={data.afterSwirling}
          onChange={(e) => onNestedChange('aromaAnalysis', 'afterSwirling', e.target.value)}
          style={{ marginBottom: '0.5rem' }}
        >
          <option value="">選択してください</option>
          <option value="香りが強くなった">香りが強くなった</option>
          <option value="香りが弱くなった">香りが弱くなった</option>
          <option value="新しい香りが登場した">新しい香りが登場した</option>
          <option value="香りの層が展開した">香りの層が展開した</option>
          <option value="果実の香りが際立つ">果実の香りが際立つ</option>
          <option value="スパイシーな香りが登場">スパイシーな香りが登場</option>
          <option value="ミネラルや土の香りが登場">ミネラルや土の香りが登場</option>
          <option value="樽の香りが際立つ">樽の香りが際立つ</option>
          <option value="あまり変化なし">あまり変化なし</option>
        </select>
        <textarea
          id="afterSwirling"
          name="afterSwirling"
          value={data.afterSwirling}
          onChange={(e) => onNestedChange('aromaAnalysis', 'afterSwirling', e.target.value)}
          placeholder="または自由記入（グラスを回した後の香りの変化）"
          rows={2}
          style={{ fontSize: '0.9rem' }}
        />
        <small className="field-help">選択肢から選ぶか、自由に記入してください</small>
      </div>

      <div className="form-group">
        <label>香りの強さ ({data.aromaIntensity}/10)</label>
        <input
          type="range"
          className="component-slider"
          min="1"
          max="10"
          step="1"
          value={data.aromaIntensity}
          onChange={(e) => onNestedChange('aromaAnalysis', 'aromaIntensity', parseInt(e.target.value))}
        />
        <div className="slider-labels">
          <span>弱い</span>
          <span>強い</span>
        </div>
      </div>

      <div className="form-group">
        <label>香りのカテゴリー</label>
        <div className="aroma-categories">
          {AROMA_CATEGORIES.map(category => (
            <button
              key={category}
              type="button"
              className={`category-button ${data.aromaCategories.includes(category) ? 'active' : ''}`}
              onClick={() => onCategoryToggle(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AromaAnalysisSection;
