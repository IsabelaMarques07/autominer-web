"use client";

interface ImageSelectorProps {
  images: string[];
  selectedImages: number[];
  onToggleImage: (imageIndex: number) => void;
  resultIndex: number;
}

export function ImageSelector({ images, selectedImages, onToggleImage, resultIndex }: ImageSelectorProps) {
  if (!images || images.length === 0) {
    return null;
  }

  return (
    <div className="mt-4">
      <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        Imagens ({selectedImages.length} selecionadas)
      </h4>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {images.map((imageUrl, imageIndex) => {
          const isSelected = selectedImages.includes(imageIndex);
          
          return (
            <div
              key={`${resultIndex}-${imageIndex}`}
              className={`relative group cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                isSelected
                  ? 'border-blue-500 shadow-lg'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => onToggleImage(imageIndex)}
            >
              {/* Imagem */}
              <div className="aspect-square bg-gray-100">
                <img
                  src={imageUrl}
                  alt={`Imagem ${imageIndex + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Se a imagem falhar em carregar, mostra um placeholder
                    e.currentTarget.src = `https://via.placeholder.com/150x150/e5e7eb/6b7280?text=Imagem+${imageIndex + 1}`;
                  }}
                />
              </div>
              
              {/* Overlay de seleção */}
              <div className={`absolute inset-0 transition-opacity ${
                isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
              } bg-blue-500 bg-opacity-20 flex items-center justify-center`}>
                {isSelected && (
                  <div className="bg-blue-500 text-white rounded-full p-1">
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
              </div>
              
              {/* Badge de seleção */}
              {isSelected && (
                <div className="absolute top-2 right-2 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                  {selectedImages.indexOf(imageIndex) + 1}
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      {selectedImages.length > 0 && (
        <div className="mt-3 text-sm text-gray-600">
          <span className="font-medium">Imagens selecionadas:</span> {selectedImages.length}
          {selectedImages.length === 1 ? ' imagem' : ' imagens'} serão incluídas no verso do card
        </div>
      )}
    </div>
  );
}
