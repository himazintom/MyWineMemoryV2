import React from 'react';

interface ImageUploaderProps {
  images: File[];
  maxImages?: number;
  maxFileSize?: number;
  onImagesChange: (files: File[]) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({
  images,
  maxImages = 4,
  maxFileSize = 5 * 1024 * 1024, // 5MB default
  onImagesChange,
}) => {
  const handleImageUpload = (files: FileList | null) => {
    if (!files) return;

    const newFiles: File[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (images.length + newFiles.length >= maxImages) {
        alert(`最大${maxImages}枚まで登録できます`);
        break;
      }

      if (file.size > maxFileSize) {
        alert(`ファイルサイズが大きすぎます（最大5MB）: ${file.name}`);
        continue;
      }

      if (!file.type.startsWith('image/')) {
        alert(`画像ファイルのみアップロードできます: ${file.name}`);
        continue;
      }

      newFiles.push(file);
    }

    if (newFiles.length > 0) {
      onImagesChange([...images, ...newFiles]);
    }
  };

  const removeImage = (index: number) => {
    onImagesChange(images.filter((_, i) => i !== index));
  };

  return (
    <div className="form-section">
      <h3>ワインや食事、同席者の写真</h3>

      <div className="form-group">
        <label>写真登録 (最大{maxImages}枚)</label>
        <div className="image-suggestion-text">
          <p className="text-muted">
            おすすめ：お店の雰囲気、ペアリングした料理、一緒に楽しんだ人との記念写真など
          </p>
          <p className="text-muted" style={{ fontSize: '0.85rem', fontWeight: '500' }}>
            ※1枚目の写真はメインサムネイルとして記録一覧で表示されます
          </p>
        </div>

        <div className="image-gallery">
          {images.map((image, index) => (
            <div key={index} className="image-gallery-item">
              <img
                src={URL.createObjectURL(image)}
                alt={`アップロード画像 ${index + 1}`}
                className="gallery-image"
              />
              <button
                type="button"
                className="remove-image-button"
                onClick={() => removeImage(index)}
                aria-label={`画像 ${index + 1} を削除`}
              >
                ×
              </button>
            </div>
          ))}

          {images.length < maxImages && (
            <div className={`image-gallery-add pos-${images.length + 1}`}>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => handleImageUpload(e.target.files)}
                className="image-input"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="image-add-button">
                <div className="add-icon">+</div>
                <span>写真を追加</span>
              </label>
            </div>
          )}
        </div>

        {images.length > 0 && (
          <p className="image-count">
            {images.length}/{maxImages}枚の画像を選択中
          </p>
        )}
      </div>
    </div>
  );
};

export default ImageUploader;
