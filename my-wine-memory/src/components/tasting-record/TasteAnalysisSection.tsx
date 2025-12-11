import React from 'react';
import type { TasteAnalysisData, NestedInputChangeHandler } from '../../types/tastingRecordForm';

interface TasteAnalysisSectionProps {
  data: TasteAnalysisData;
  onNestedChange: NestedInputChangeHandler;
}

const TasteAnalysisSection: React.FC<TasteAnalysisSectionProps> = ({
  data,
  onNestedChange,
}) => {
  return (
    <div className="form-section">
      <h3>味わい分析</h3>
      <div className="form-group">
        <label htmlFor="attack">アタック（第一印象）</label>
        <select
          id="attackSelect"
          value={data.attack}
          onChange={(e) => onNestedChange('tasteAnalysis', 'attack', e.target.value)}
          style={{ marginBottom: '0.5rem' }}
        >
          <option value="">選択してください</option>
          <option value="弱い（あっさりとした入り）">弱い（あっさりとした入り）</option>
          <option value="中程度（バランスの良い入り）">中程度（バランスの良い入り）</option>
          <option value="強い（インパクトのある入り）">強い（インパクトのある入り）</option>
          <option value="果実味が前面に">果実味が前面に</option>
          <option value="酸味が際立つ">酸味が際立つ</option>
          <option value="タンニンが前面に">タンニンが前面に</option>
          <option value="ミネラルや土の味">ミネラルや土の味</option>
          <option value="アルコール感が強い">アルコール感が強い</option>
        </select>
        <textarea
          id="attack"
          name="attack"
          value={data.attack}
          onChange={(e) => onNestedChange('tasteAnalysis', 'attack', e.target.value)}
          placeholder="または自由記入（口に含んだ瞬間の印象）"
          rows={2}
          style={{ fontSize: '0.9rem' }}
        />
        <small className="field-help">選択肢から選ぶか、自由に記入してください</small>
      </div>
      <div className="form-group">
        <label htmlFor="development">展開</label>
        <select
          id="developmentSelect"
          value={data.development}
          onChange={(e) => onNestedChange('tasteAnalysis', 'development', e.target.value)}
          style={{ marginBottom: '0.5rem' }}
        >
          <option value="">選択してください</option>
          <option value="シンプル（変化が少ない）">シンプル（変化が少ない）</option>
          <option value="複雑（層が展開する）">複雑（層が展開する）</option>
          <option value="非常に複雑（多層的）">非常に複雑（多層的）</option>
          <option value="果実味が展開">果実味が展開</option>
          <option value="スパイシーな味が登場">スパイシーな味が登場</option>
          <option value="ミネラルや土の味が登場">ミネラルや土の味が登場</option>
          <option value="樽由来の味が登場">樽由来の味が登場</option>
          <option value="タンニンが展開">タンニンが展開</option>
          <option value="酸味が際立つ">酸味が際立つ</option>
        </select>
        <textarea
          id="development"
          name="development"
          value={data.development}
          onChange={(e) => onNestedChange('tasteAnalysis', 'development', e.target.value)}
          placeholder="または自由記入（口の中での味わいの変化）"
          rows={2}
          style={{ fontSize: '0.9rem' }}
        />
        <small className="field-help">選択肢から選ぶか、自由に記入してください</small>
      </div>
      <div className="form-group">
        <label htmlFor="finish">フィニッシュ</label>
        <select
          id="finishSelect"
          value={data.finish}
          onChange={(e) => onNestedChange('tasteAnalysis', 'finish', e.target.value)}
          style={{ marginBottom: '0.5rem' }}
        >
          <option value="">選択してください</option>
          <option value="クリーン（すっきりとした終わり）">クリーン（すっきりとした終わり）</option>
          <option value="スムース（穏やかな終わり）">スムース（穏やかな終わり）</option>
          <option value="エレガント（上品な終わり）">エレガント（上品な終わり）</option>
          <option value="果実味が残る">果実味が残る</option>
          <option value="スパイシーな余韻">スパイシーな余韻</option>
          <option value="ミネラルや土の余韻">ミネラルや土の余韻</option>
          <option value="樽由来の余韻">樽由来の余韻</option>
          <option value="タンニンが残る">タンニンが残る</option>
          <option value="苦味が残る">苦味が残る</option>
        </select>
        <textarea
          id="finish"
          name="finish"
          value={data.finish}
          onChange={(e) => onNestedChange('tasteAnalysis', 'finish', e.target.value)}
          placeholder="または自由記入（飲み込んだ後の余韻）"
          rows={2}
          style={{ fontSize: '0.9rem' }}
        />
        <small className="field-help">選択肢から選ぶか、自由に記入してください</small>
      </div>
      <div className="form-group">
        <label>余韻の長さ ({data.finishLength}/10)</label>
        <input
          type="range"
          className="component-slider"
          min="1"
          max="10"
          step="1"
          value={data.finishLength}
          onChange={(e) => onNestedChange('tasteAnalysis', 'finishLength', parseInt(e.target.value))}
        />
        <div className="slider-labels">
          <span>短い</span>
          <span>長い</span>
        </div>
      </div>
    </div>
  );
};

export default TasteAnalysisSection;
