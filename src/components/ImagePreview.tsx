interface ImagePreviewProps {
  title: string;
  imageUrl: string;
  size: string;
  label: string;
}

function ImagePreview({ title, imageUrl, size, label }: ImagePreviewProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">{title}</h3>
      <div className="relative aspect-square bg-gray-100 rounded-xl overflow-hidden border-2 border-gray-200">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-contain"
        />
        <div className="absolute top-3 right-3 bg-black/70 text-white px-3 py-1 rounded-lg text-xs font-semibold">
          {label}
        </div>
      </div>
      <div className="bg-gray-100 rounded-lg px-4 py-2">
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Size:</span> {size}
        </p>
      </div>
    </div>
  );
}

export default ImagePreview;
