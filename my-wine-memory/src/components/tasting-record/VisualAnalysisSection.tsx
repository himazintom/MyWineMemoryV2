import React from 'react';
import type { VisualAnalysisData, NestedInputChangeHandler } from '../../types/tastingRecordForm';
import type { WineType } from '../../types';

interface VisualAnalysisSectionProps {
  data: VisualAnalysisData;
  wineType?: WineType;
  onNestedChange: NestedInputChangeHandler;
}

const VisualAnalysisSection: React.FC<VisualAnalysisSectionProps> = ({
  data,
  wineType,
  onNestedChange,
}) => {
  return (
    <div className="form-section">
      <h3>外観分析</h3>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="color">色合い</label>
          <select
            id="colorSelect"
            name="colorSelect"
            value={data.color}
            onChange={(e) => onNestedChange('visualAnalysis', 'color', e.target.value)}
            style={{ marginBottom: '0.5rem' }}
          >
            <option value="">選択してください</option>
            {/* Red wine options */}
            {(!wineType || wineType === 'red') && (
              <>
                <option value="鮮やかな紫">鮮やかな紫（若い赤ワイン）</option>
                <option value="深い紫">深い紫（ミディアムボディ）</option>
                <option value="鮮やかなルビー">鮮やかなルビー（ピノ・ノワール系）</option>
                <option value="深いガーネット">深いガーネット（カベルネ系）</option>
                <option value="茶色がかった赤">茶色がかった赤（熟成）</option>
                <option value="レンガ色">レンガ色（経年変化）</option>
                <option value="深いマホガニー">深いマホガニー（長期熟成）</option>
                <option value="灰色がかった赤">灰色がかった赤（ヴィンテージ）</option>
              </>
            )}
            {/* White wine options */}
            {(!wineType || wineType === 'white') && (
              <>
                <option value="透明に近い無色">透明に近い無色（若い白ワイン）</option>
                <option value="淡いレモンイエロー">淡いレモンイエロー（ソーヴィニヨンブラン系）</option>
                <option value="黄金色">黄金色（シャルドネ系）</option>
                <option value="緑がかった黄色">緑がかった黄色（サンセール系）</option>
                <option value="黄緑色">黄緑色（リースリング系）</option>
                <option value="深い黄金色">深い黄金色（樽熟成）</option>
                <option value="琥珀色">琥珀色（甘口ワイン）</option>
                <option value="茶色がかった黄色">茶色がかった黄色（長期熟成）</option>
              </>
            )}
            {/* Rose wine options */}
            {(!wineType || wineType === 'rose') && (
              <>
                <option value="淡いサーモンピンク">淡いサーモンピンク</option>
                <option value="玄黒ピンク">玄黒ピンク</option>
                <option value="鮮やかなローズ色">鮮やかなローズ色</option>
                <option value="オレンジがかったピンク">オレンジがかったピンク</option>
              </>
            )}
            {/* Sparkling wine options */}
            {(!wineType || wineType === 'sparkling') && (
              <>
                <option value="淡いゴールド（泡付き）">淡いゴールド（泡付き）</option>
                <option value="銀白色（泡付き）">銀白色（泡付き）</option>
                <option value="鮮やかなピンク（泡付き）">鮮やかなピンク（泡付き）</option>
              </>
            )}
          </select>
          <input
            id="color"
            name="color"
            type="text"
            value={data.color}
            onChange={(e) => onNestedChange('visualAnalysis', 'color', e.target.value)}
            placeholder="または自由記入"
            style={{ fontSize: '0.9rem' }}
          />
          <small className="field-help">選択肢から選ぶか、自由に記入してください</small>
        </div>
        <div className="form-group">
          <label htmlFor="clarity">透明度</label>
          <select
            id="clarity"
            name="clarity"
            value={data.clarity}
            onChange={(e) => onNestedChange('visualAnalysis', 'clarity', e.target.value)}
          >
            <option value="">選択してください</option>
            <option value="clear">透明</option>
            <option value="slightly_hazy">わずかに濁り</option>
            <option value="hazy">濁り</option>
            <option value="opaque">不透明</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="viscosity">粘性（脚の様子）</label>
        <select
          id="viscositySelect"
          name="viscositySelect"
          value={data.viscosity}
          onChange={(e) => onNestedChange('visualAnalysis', 'viscosity', e.target.value)}
          style={{ marginBottom: '0.5rem' }}
        >
          <option value="">選択してください</option>
          <option value="非常に軽い（水のよう）">非常に軽い（水のよう）</option>
          <option value="軽い（細い脚が素早く落ちる）">軽い（細い脚が素早く落ちる）</option>
          <option value="やや軽い（適度な脚）">やや軽い（適度な脚）</option>
          <option value="中程度（ゆっくりとした脚）">中程度（ゆっくりとした脚）</option>
          <option value="やや重い（太めの脚がゆっくり）">やや重い（太めの脚がゆっくり）</option>
          <option value="重い（非常に太い脚）">重い（非常に太い脚）</option>
          <option value="非常に重い（シロップのよう）">非常に重い（シロップのよう）</option>
          <option value="油性（グリセリンのよう）">油性（グリセリンのよう）</option>
        </select>
        <textarea
          id="viscosity"
          name="viscosity"
          value={data.viscosity}
          onChange={(e) => onNestedChange('visualAnalysis', 'viscosity', e.target.value)}
          placeholder="または自由記入（例: ゆっくりと落ちる太い脚）"
          rows={2}
          style={{ fontSize: '0.9rem' }}
        />
        <small className="field-help">選択肢から選ぶか、自由に記入してください</small>
      </div>
    </div>
  );
};

export default VisualAnalysisSection;
