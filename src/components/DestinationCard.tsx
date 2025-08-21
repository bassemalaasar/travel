import React from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Clock, DollarSign } from 'lucide-react';
import { Destination } from '../types';
import LazyImage from './LazyImage';

interface DestinationCardProps {
  destination: Destination;
  onEdit?: (destination: Destination) => void;
  isAdmin?: boolean;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ destination, onEdit, isAdmin }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const lang = i18n.language as 'en' | 'ar';

  return (
    <div className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 group ${isRTL ? 'font-cairo' : ''}`}>
      <div className="relative overflow-hidden">
        <LazyImage
          src={destination.image}
          alt={destination.name[lang]}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-2xl font-bold">{destination.name[lang]}</h3>
          <p className="flex items-center text-white/90">
            <MapPin className="h-4 w-4 mr-1" />
            {destination.country[lang]}
          </p>
        </div>
        {destination.featured && (
          <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {t('common.featured')}
          </div>
        )}
        <div className="absolute top-4 left-4 bg-black/70 text-white px-2 py-1 rounded-lg text-sm flex items-center">
          <span className="text-yellow-400 mr-1">★</span>
          <span>{destination.rating}</span>
          <span className="text-xs ml-1">({destination.reviewCount})</span>
        </div>
      </div>
      
      <div className="p-6">
        <p className="text-gray-600 mb-4 line-clamp-3">{destination.description[lang]}</p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-blue-600">
            <Clock className="h-5 w-5 mr-2" />
            <span className="font-medium">{destination.duration}</span>
          </div>
          <div className="flex items-center text-green-600 font-bold text-xl">
            <DollarSign className="h-5 w-5" />
            <span>{destination.price.toLocaleString()}</span>
          </div>
        </div>
        
        <div className="flex space-x-3">
          <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
            {t('common.bookNow')}
          </button>
          {isAdmin && onEdit && (
            <button
              onClick={() => onEdit(destination)}
              className="bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors font-semibold"
            >
              {t('admin.edit')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;