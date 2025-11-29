import { MapPin } from 'lucide-react';

interface LocationHeaderProps {
  mainArea: string;
  subArea: string;
}

export function LocationHeader({ mainArea, subArea }: LocationHeaderProps) {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="px-4 py-3">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-gray-600 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-sm text-gray-900 truncate">{mainArea}</p>
            <p className="text-xs text-gray-500 truncate">{subArea}</p>
          </div>
        </div>
      </div>
    </div>
  );
}