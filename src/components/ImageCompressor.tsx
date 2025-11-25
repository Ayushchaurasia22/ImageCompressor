import { useState, useRef } from 'react';
import { Upload, Download, Image as ImageIcon, Settings, X, RefreshCw } from 'lucide-react';
import ImagePreview from './ImagePreview';
import CompressionControls from './CompressionControls';
import FileUpload from './FileUpload';

export interface CompressedImage {
  original: File;
  compressed: string;
  originalSize: number;
  compressedSize: number;
  quality: number;
}

function ImageCompressor() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [compressedImage, setCompressedImage] = useState<CompressedImage | null>(null);
  const [quality, setQuality] = useState<number>(80);
  const [isCompressing, setIsCompressing] = useState(false);

  const handleImageSelect = (file: File) => {
    setSelectedImage(file);
    setCompressedImage(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewUrl(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const compressImage = async () => {
    if (!selectedImage || !previewUrl) return;

    setIsCompressing(true);

    const img = new Image();
    img.src = previewUrl;

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0);

      canvas.toBlob(
        (blob) => {
          if (blob) {
            const compressedUrl = URL.createObjectURL(blob);
            setCompressedImage({
              original: selectedImage,
              compressed: compressedUrl,
              originalSize: selectedImage.size,
              compressedSize: blob.size,
              quality: quality,
            });
          }
          setIsCompressing(false);
        },
        'image/jpeg',
        quality / 100
      );
    };
  };

  const downloadImage = () => {
    if (!compressedImage) return;

    const link = document.createElement('a');
    link.href = compressedImage.compressed;
    link.download = `compressed-${compressedImage.original.name.replace(/\.[^/.]+$/, '')}.jpg`;
    link.click();
  };

  const reset = () => {
    setSelectedImage(null);
    setPreviewUrl('');
    setCompressedImage(null);
    setQuality(80);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const compressionPercentage = compressedImage
    ? Math.round(((compressedImage.originalSize - compressedImage.compressedSize) / compressedImage.originalSize) * 100)
    : 0;

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-blue-600 p-3 rounded-2xl">
              <ImageIcon className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-3">Image Compressor</h1>
          <p className="text-gray-600 text-lg">Reduce image file size without losing quality</p>
        </header>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {!selectedImage ? (
            <FileUpload onImageSelect={handleImageSelect} />
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Compression Settings
                </h2>
                <button
                  onClick={reset}
                  className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Reset
                </button>
              </div>

              <CompressionControls
                quality={quality}
                onQualityChange={setQuality}
                onCompress={compressImage}
                isCompressing={isCompressing}
                hasCompressed={!!compressedImage}
              />

              <div className="grid md:grid-cols-2 gap-6">
                <ImagePreview
                  title="Original Image"
                  imageUrl={previewUrl}
                  size={formatFileSize(selectedImage.size)}
                  label="Original"
                />

                {compressedImage && (
                  <ImagePreview
                    title="Compressed Image"
                    imageUrl={compressedImage.compressed}
                    size={formatFileSize(compressedImage.compressedSize)}
                    label="Compressed"
                  />
                )}
              </div>

              {compressedImage && (
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">Compression Results</h3>
                      <div className="space-y-1 text-sm text-gray-600">
                        <p>Original: {formatFileSize(compressedImage.originalSize)}</p>
                        <p>Compressed: {formatFileSize(compressedImage.compressedSize)}</p>
                        <p className="font-semibold text-green-700">
                          Saved: {compressionPercentage}% ({formatFileSize(compressedImage.originalSize - compressedImage.compressedSize)})
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={downloadImage}
                      className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
                    >
                      <Download className="w-5 h-5" />
                      Download Compressed Image
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <footer className="mt-8 text-center text-gray-600 text-sm">
          <p>All processing happens in your browser. Your images are never uploaded to any server.</p>
        </footer>
      </div>
    </div>
  );
}

export default ImageCompressor;
