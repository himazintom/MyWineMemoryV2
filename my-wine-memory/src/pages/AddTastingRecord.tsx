import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthHooks';
import { tastingRecordService } from '../services/tastingRecordService';
import { wineMasterService } from '../services/wineMasterService';
import { userService, goalService } from '../services/userService';
import { learningInsightService, type LearningInsight } from '../services/learningInsightService';
import type { WineMaster } from '../types';
import type { TastingRecordFormData, NestedFormSection } from '../types/tastingRecordForm';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import LoginPrompt from '../components/LoginPrompt';
import WineCard from '../components/WineCard';
import DrawingCanvas from '../components/DrawingCanvas';
import {
  VisualAnalysisSection,
  AromaAnalysisSection,
  TasteAnalysisSection,
  ComponentAnalysisSection,
  EnvironmentalFactorsSection,
  ImageUploader,
} from '../components/tasting-record';
import { useAsyncOperation } from '../hooks/useAsyncOperation';

const INITIAL_FORM_DATA: TastingRecordFormData = {
  overallRating: 5.0,
  notes: '',
  tastingDate: new Date().toISOString().split('T')[0],
  images: [],
  drawingDataUrl: '',
  visualAnalysis: {
    color: '',
    clarity: '',
    viscosity: ''
  },
  aromaAnalysis: {
    firstImpression: '',
    afterSwirling: '',
    aromaIntensity: 5,
    aromaCategories: []
  },
  tasteAnalysis: {
    attack: '',
    development: '',
    finish: '',
    finishLength: 5
  },
  componentAnalysis: {
    acidity: 5,
    tannins: 5,
    sweetness: 5,
    body: 5,
    alcohol: 5
  },
  environmentalFactors: {
    temperature: '',
    glassware: '',
    decantingTime: ''
  },
  foodPairings: '',
  personalNotes: '',
  referenceUrls: [],
  purchaseLocation: '',
  price: undefined,
  isPublic: false
};

const AddTastingRecord: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { wineId } = useParams<{ wineId: string }>();
  const { currentUser } = useAuth();

  // Wine state
  const [wine, setWine] = useState<WineMaster | null>(null);

  const [recordMode, setRecordMode] = useState<'quick' | 'detailed'>('quick');
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [pendingSave, setPendingSave] = useState(false);
  const [showInsightModal, setShowInsightModal] = useState(false);
  const [learningInsight, setLearningInsight] = useState<LearningInsight | null>(null);
  const [isLoadingInsight, setIsLoadingInsight] = useState(false);

  const { loading: wineLoading, error: wineError, execute: executeLoadWine } = useAsyncOperation<WineMaster | null>();
  const { loading: saveLoading, error: saveError, execute: executeSave } = useAsyncOperation<void>();

  const [formData, setFormData] = useState<TastingRecordFormData>(INITIAL_FORM_DATA);

  // New wine data from location state (if creating new wine)
  const newWineData = location.state?.newWineData;

  const loadWineData = useCallback(async () => {
    if (!wineId || wineId === 'new' || !currentUser) return;

    try {
      const wineData = await executeLoadWine(() => wineMasterService.getWineMaster(wineId, currentUser.uid));
      setWine(wineData);
    } catch (error) {
      console.error('Failed to load wine data:', error);
    }
  }, [wineId, currentUser, executeLoadWine]);

  useEffect(() => {
    if (wineId) {
      loadWineData();
    } else if (!wineId) {
      navigate('/select-wine');
    }
  }, [wineId, loadWineData, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNestedInputChange = (section: NestedFormSection, field: string, value: string | number) => {
    setFormData(prev => {
      const currentSection = prev[section];
      return {
        ...prev,
        [section]: {
          ...currentSection,
          [field]: value
        }
      };
    });
  };

  const handleAromaCategoryToggle = (category: string) => {
    setFormData(prev => ({
      ...prev,
      aromaAnalysis: {
        ...prev.aromaAnalysis,
        aromaCategories: prev.aromaAnalysis.aromaCategories.includes(category)
          ? prev.aromaAnalysis.aromaCategories.filter(c => c !== category)
          : [...prev.aromaAnalysis.aromaCategories, category]
      }
    }));
  };

  const addReferenceUrl = () => {
    setFormData(prev => ({
      ...prev,
      referenceUrls: [...prev.referenceUrls, '']
    }));
  };

  const updateReferenceUrl = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      referenceUrls: prev.referenceUrls.map((url, i) => i === index ? value : url)
    }));
  };

  const removeReferenceUrl = (index: number) => {
    setFormData(prev => ({
      ...prev,
      referenceUrls: prev.referenceUrls.filter((_, i) => i !== index)
    }));
  };

  const handleImagesChange = (newImages: File[]) => {
    setFormData(prev => ({ ...prev, images: newImages }));
  };

  const handleDrawingSave = (dataUrl: string) => {
    setFormData(prev => ({ ...prev, drawingDataUrl: dataUrl }));
  };

  const clearDrawing = () => {
    setFormData(prev => ({ ...prev, drawingDataUrl: '' }));
  };

  const handleRatingChange = (rating: number) => {
    setFormData(prev => ({ ...prev, overallRating: rating }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser) {
      setPendingSave(true);
      setShowLoginPrompt(true);
      return;
    }

    await saveTastingRecord();
  };

  const saveTastingRecord = async () => {
    if (!wine || !currentUser) return;

    try {
      await executeSave(async () => {
        let finalWineId = wine.id;

        // If creating new wine, create wine master first
        if (wine.id === 'new' && newWineData) {
          finalWineId = await wineMasterService.createOrFindWineMaster(
            {
              wineName: wine.wineName,
              producer: wine.producer,
              country: wine.country,
              region: wine.region,
              vintage: wine.vintage,
              wineType: wine.wineType,
              grapeVarieties: wine.grapeVarieties,
              alcoholContent: wine.alcoholContent
            },
            currentUser.uid
          );
        }

        // Upload images if any (including drawing)
        const imageUrls: string[] = [];
        try {
          for (const image of formData.images) {
            if (image) {
              if (image.size > 5 * 1024 * 1024) {
                console.warn(`Image ${image.name} is too large (${(image.size / 1024 / 1024).toFixed(2)}MB), skipping`);
                continue;
              }
              const url = await tastingRecordService.uploadWineImage(image, currentUser.uid);
              imageUrls.push(url);
            }
          }

          if (formData.drawingDataUrl) {
            try {
              const response = await fetch(formData.drawingDataUrl);
              const blob = await response.blob();
              const drawingFile = new File([blob], `sketch-${Date.now()}.png`, { type: 'image/png' });
              const drawingUrl = await tastingRecordService.uploadWineImage(drawingFile, currentUser.uid);
              imageUrls.push(drawingUrl);
            } catch (drawingError) {
              console.warn('Failed to upload drawing, proceeding without it:', drawingError);
            }
          }
        } catch (imageError) {
          console.warn('Failed to upload some images, proceeding without them:', imageError);
        }

        const removeUndefined = <T extends Record<string, unknown>>(obj: T): T => {
          const cleaned = { ...obj };
          Object.keys(cleaned).forEach(key => {
            if (cleaned[key] === undefined) {
              delete cleaned[key];
            } else if (cleaned[key] && typeof cleaned[key] === 'object' && !Array.isArray(cleaned[key])) {
              (cleaned as Record<string, unknown>)[key] = removeUndefined(cleaned[key] as Record<string, unknown>);
            }
          });
          return cleaned;
        };

        const tastingDataRaw = {
          wineId: finalWineId,
          wineName: wine.wineName,
          producer: wine.producer,
          country: wine.country,
          region: wine.region,
          vintage: wine.vintage,
          grapeVarieties: wine.grapeVarieties,
          wineType: wine.wineType,
          alcoholContent: wine.alcoholContent,
          overallRating: formData.overallRating,
          tastingDate: formData.tastingDate,
          recordMode,
          notes: formData.notes || undefined,
          price: formData.price,
          purchaseLocation: formData.purchaseLocation || undefined,
          images: imageUrls.length > 0 ? imageUrls : undefined,
          isPublic: formData.isPublic,

          detailedAnalysis: recordMode === 'detailed' ? {
            appearance: {
              color: formData.visualAnalysis.color || '',
              clarity: formData.visualAnalysis.clarity || '',
              viscosity: formData.visualAnalysis.viscosity || '',
              intensity: 3
            },
            aroma: {
              firstImpression: {
                intensity: formData.aromaAnalysis.aromaIntensity,
                notes: formData.aromaAnalysis.firstImpression || ''
              },
              afterSwirling: {
                intensity: formData.aromaAnalysis.aromaIntensity,
                notes: formData.aromaAnalysis.afterSwirling || ''
              },
              categories: {
                fruity: formData.aromaAnalysis.aromaCategories.includes('果実') ? 1 : 0,
                floral: formData.aromaAnalysis.aromaCategories.includes('花') ? 1 : 0,
                spicy: formData.aromaAnalysis.aromaCategories.includes('スパイス') ? 1 : 0,
                herbal: formData.aromaAnalysis.aromaCategories.includes('ハーブ') ? 1 : 0,
                earthy: formData.aromaAnalysis.aromaCategories.includes('土') ? 1 : 0,
                woody: formData.aromaAnalysis.aromaCategories.includes('木') ? 1 : 0,
                other: formData.aromaAnalysis.aromaCategories.filter(c =>
                  !['果実', '花', 'スパイス', 'ハーブ', '土', '木'].includes(c)
                ).length
              },
              specificAromas: formData.aromaAnalysis.aromaCategories
            },
            taste: {
              attack: {
                intensity: 5,
                notes: formData.tasteAnalysis.attack || ''
              },
              development: {
                complexity: 5,
                notes: formData.tasteAnalysis.development || ''
              },
              finish: {
                length: formData.tasteAnalysis.finishLength,
                notes: formData.tasteAnalysis.finish || ''
              }
            },
            structure: {
              acidity: { intensity: formData.componentAnalysis.acidity },
              tannins: { intensity: formData.componentAnalysis.tannins },
              sweetness: formData.componentAnalysis.sweetness,
              body: formData.componentAnalysis.body
            }
          } : undefined,

          environment: recordMode === 'detailed' ? {
            temperature: formData.environmentalFactors.temperature ?
              parseFloat(formData.environmentalFactors.temperature) : undefined,
            glassType: formData.environmentalFactors.glassware || undefined,
            decanted: formData.environmentalFactors.decantingTime ?
              formData.environmentalFactors.decantingTime !== 'なし' : undefined,
            occasion: formData.personalNotes || undefined,
            companions: formData.personalNotes || undefined
          } : undefined,

          referenceUrls: formData.referenceUrls.filter(url => url.trim() !== '') || undefined
        };

        const tastingData = removeUndefined(tastingDataRaw);
        await tastingRecordService.createTastingRecord(currentUser.uid, tastingData);

        await userService.updateStatsAfterWineRecord(currentUser.uid, {
          wineName: wine.wineName,
          producer: wine.producer,
          country: wine.country,
          region: wine.region,
          overallRating: formData.overallRating,
          recordMode,
          createdAt: new Date(),
          updatedAt: new Date()
        } as Parameters<typeof userService.updateStatsAfterWineRecord>[1]);

        const xpToAdd = recordMode === 'detailed' ? 20 : 10;
        await userService.addXP(currentUser.uid, xpToAdd);
        await goalService.updateGoalProgress(currentUser.uid, 'wine');

        setIsLoadingInsight(true);
        setShowInsightModal(true);
        try {
          const insight = await learningInsightService.generateWineInsight({
            wineName: wine.wineName,
            wineType: wine.wineType,
            country: wine.country,
            region: wine.region,
            rating: formData.overallRating,
            notes: formData.notes,
            grapeVarieties: wine.grapeVarieties
          });
          setLearningInsight(insight);
        } catch (error) {
          console.error('Failed to generate insight:', error);
        } finally {
          setIsLoadingInsight(false);
        }
      });

      setTimeout(() => {
        navigate('/records');
      }, 5000);
    } catch (error) {
      console.error('Failed to save tasting record:', error);
    }
  };

  const handleLoginSuccess = async () => {
    setShowLoginPrompt(false);
    if (pendingSave) {
      setPendingSave(false);
      await saveTastingRecord();
    }
  };

  const isFormValid = formData.overallRating > 0;

  if (wineLoading) {
    return (
      <div className="page-container">
        <LoadingSpinner size="large" message="ワイン情報を読み込み中..." />
      </div>
    );
  }

  if (wineError || !wine) {
    return (
      <div className="page-container">
        <ErrorMessage
          title="ワイン情報の読み込みに失敗しました"
          message={wineError || 'ワイン情報が見つかりませんでした'}
          onRetry={loadWineData}
        />
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Learning Insight Modal */}
      {showInsightModal && (
        <div className="insight-modal-overlay" onClick={() => setShowInsightModal(false)}>
          <div className="insight-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="insight-modal-header">
              <h2>✅ 記録が保存されました！</h2>
              <button className="close-button" onClick={() => setShowInsightModal(false)}>×</button>
            </div>
            <div className="insight-modal-body">
              {(learningInsight || isLoadingInsight) && (
                <div className="learning-insight">
                  <div className="insight-header">💡 学習インサイト</div>
                  {isLoadingInsight ? (
                    <div className="insight-loading">分析中...</div>
                  ) : (
                    <div className="insight-message">{learningInsight?.message}</div>
                  )}
                </div>
              )}
              <button
                className="btn-primary"
                onClick={() => {
                  setShowInsightModal(false);
                  navigate('/records');
                }}
              >
                記録一覧へ
              </button>
            </div>
          </div>
        </div>
      )}

      <header className="page-header">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← 戻る
        </button>
        <h1>テイスティング記録</h1>

        <div className="mode-toggle">
          <button
            className={`mode-button ${recordMode === 'quick' ? 'active' : ''}`}
            onClick={() => setRecordMode('quick')}
          >
            クイック
          </button>
          <button
            className={`mode-button ${recordMode === 'detailed' ? 'active' : ''}`}
            onClick={() => setRecordMode('detailed')}
          >
            詳細
          </button>
        </div>
      </header>

      <main className="add-tasting-content">
        {/* Wine Information Display */}
        <div className="selected-wine-info">
          <h2>選択されたワイン</h2>
          <WineCard wine={wine} variant="simple" />
        </div>

        <form onSubmit={handleSubmit} className="tasting-form">
          {/* Basic Information Section */}
          <div className="form-section">
            <h3>基本情報</h3>
            <div className="form-group">
              <label htmlFor="tastingDate">テイスティング日 *</label>
              <input
                id="tastingDate"
                name="tastingDate"
                type="date"
                value={formData.tastingDate}
                onChange={handleInputChange}
                max={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
          </div>

          {/* Photos Section */}
          <ImageUploader
            images={formData.images}
            onImagesChange={handleImagesChange}
          />

          {/* Detailed Mode Fields */}
          {recordMode === 'detailed' && (
            <>
              <VisualAnalysisSection
                data={formData.visualAnalysis}
                wineType={wine?.wineType}
                onNestedChange={handleNestedInputChange}
              />

              <AromaAnalysisSection
                data={formData.aromaAnalysis}
                onNestedChange={handleNestedInputChange}
                onCategoryToggle={handleAromaCategoryToggle}
              />

              <TasteAnalysisSection
                data={formData.tasteAnalysis}
                onNestedChange={handleNestedInputChange}
              />

              <ComponentAnalysisSection
                data={formData.componentAnalysis}
                onNestedChange={handleNestedInputChange}
              />

              <EnvironmentalFactorsSection
                data={formData.environmentalFactors}
                foodPairings={formData.foodPairings}
                referenceUrls={formData.referenceUrls}
                onNestedChange={handleNestedInputChange}
                onInputChange={handleInputChange}
                onAddReferenceUrl={addReferenceUrl}
                onUpdateReferenceUrl={updateReferenceUrl}
                onRemoveReferenceUrl={removeReferenceUrl}
              />
            </>
          )}

          {/* Final Evaluation Section */}
          <div className="form-section">
            <h3>最終評価</h3>

            {recordMode === 'quick' && (
              <div className="form-group">
                <label htmlFor="notes">テイスティングメモ</label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="香り、味わい、印象など自由に記入してください"
                  rows={4}
                />
              </div>
            )}

            {recordMode === 'detailed' && (
              <div className="form-group">
                <label htmlFor="personalNotes">個人的なメモ</label>
                <textarea
                  id="personalNotes"
                  name="personalNotes"
                  value={formData.personalNotes}
                  onChange={handleInputChange}
                  placeholder="シチュエーション、同席者、特別な思い出など"
                  rows={3}
                />
              </div>
            )}

            {/* Drawing Section */}
            <div className="form-group">
              <label>手書きメモ・スケッチ</label>
              <p className="text-muted" style={{fontSize: '0.9rem', marginBottom: '1rem'}}>
                テイスティングの印象をスケッチしたり、手書きでメモを残すことができます
              </p>

              {formData.drawingDataUrl ? (
                <div className="drawing-preview">
                  <img
                    src={formData.drawingDataUrl}
                    alt="手書きスケッチ"
                    className="drawing-preview-image"
                  />
                  <div className="drawing-preview-actions">
                    <button
                      type="button"
                      onClick={clearDrawing}
                      className="btn-secondary small"
                    >
                      削除
                    </button>
                  </div>
                </div>
              ) : (
                <DrawingCanvas
                  onSave={handleDrawingSave}
                  width={400}
                  height={300}
                />
              )}
            </div>

            {/* Overall Rating */}
            <div className="form-group">
              <label>総合評価 * ({formData.overallRating.toFixed(1)}/10)</label>
              <div className="rating-container">
                <div className="rating-slider-container">
                  <input
                    type="range"
                    className="rating-slider"
                    min="0"
                    max="10"
                    step="0.1"
                    value={formData.overallRating}
                    onChange={(e) => handleRatingChange(parseFloat(e.target.value))}
                  />
                  <div className="rating-labels">
                    <span>0.0</span>
                    <span>5.0</span>
                    <span>10.0</span>
                  </div>
                </div>
                <div className="rating-display">
                  <span className="rating-value">{formData.overallRating.toFixed(1)}</span>
                  <span className="rating-scale">/10</span>
                </div>
              </div>
            </div>
          </div>

          {/* Privacy Settings */}
          <div className="form-section privacy-settings">
            <h3>公開設定</h3>
            <div className="privacy-toggle-container">
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={formData.isPublic}
                  onChange={(e) => setFormData(prev => ({ ...prev, isPublic: e.target.checked }))}
                />
                <span className="toggle-slider"></span>
              </label>
              <div className="privacy-label">
                <span className="privacy-status">
                  {formData.isPublic ? '🌐 公開' : '🔒 非公開'}
                </span>
                <p className="privacy-description">
                  {formData.isPublic
                    ? 'この記録は他のユーザーに表示されます（価格・購入場所は非表示）'
                    : 'この記録はあなただけが閲覧できます'}
                </p>
              </div>
            </div>
          </div>

          {/* Save Buttons */}
          <div className="form-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate(-1)}
            >
              キャンセル
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={!isFormValid || saveLoading}
            >
              {saveLoading ? (
                <span className="loading-content">
                  <LoadingSpinner size="small" message="" />
                  <span className="loading-text">保存中...</span>
                </span>
              ) : (
                '記録を保存'
              )}
            </button>
          </div>

          {saveError && (
            <ErrorMessage
              title="保存エラー"
              message={saveError}
              onRetry={saveTastingRecord}
              showIcon={false}
            />
          )}
        </form>
      </main>

      <LoginPrompt
        isOpen={showLoginPrompt}
        onClose={() => {
          setShowLoginPrompt(false);
          setPendingSave(false);
        }}
        onLoginSuccess={handleLoginSuccess}
        title="記録を保存するにはログインが必要です"
        message="Googleアカウントでログインして、テイスティング記録を保存しましょう。"
      />
    </div>
  );
};

export default AddTastingRecord;
