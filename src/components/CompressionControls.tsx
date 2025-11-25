import { Loader2 } from 'lucide-react';

interface CompressionControlsProps {
  quality: number;
  onQualityChange: (quality: number) => void;
  onCompress: () => void;
  isCompressing: boolean;
  hasCompressed: boolean;
}

function CompressionControls({
  quality,
  onQualityChange,
  onCompress,
  isCompressing,
  hasCompressed,
}: CompressionControlsProps) {
  const getQualityLabel = (value: number): string => {
    if (value >= 90) return 'Very High';
    if (value >= 70) return 'High';
    if (value >= 50) return 'Medium';
    if (value >= 30) return 'Low';
    return 'Very Low';
  };

  return (
    <div className="bg-gray-50 rounded-xl p-6 space-y-4">
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-semibold text-gray-700">
            Compression Quality
          </label>
          <span className="text-sm font-bold text-blue-600">
            {quality}% - {getQualityLabel(quality)}
          </span>
        </div>
        <input
          type="range"
          min="10"
          max="100"
          value={quality}
          onChange={(e) => onQualityChange(Number(e.target.value))}
          className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, #2563eb 0%, #2563eb ${quality}%, #e5e7eb ${quality}%, #e5e7eb 100%)`
          }}
        />
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>Smaller file</span>
          <span>Better quality</span>
        </div>
      </div>

      <button
        onClick={onCompress}
        disabled={isCompressing}
        className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
      >
        {isCompressing ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Compressing...
          </>
        ) : (
          <>{hasCompressed ? 'Recompress Image' : 'Compress Image'}</>
        )}
      </button>
    </div>
  );
}

export default CompressionControls;
