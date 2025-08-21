import React from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Percent, Tag } from 'lucide-react';
import { Offer } from '../types';
import LazyImage from './LazyImage';

interface OfferCardProps {
  offer: Offer;
  onEdit?: (offer: Offer) => void;
  isAdmin?: boolean;
}

const OfferCard: React.FC<OfferCardProps> = ({ offer, onEdit, isAdmin }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const lang = i18n.language as 'en' | 'ar';

  const isExpiringSoon = () => {
    const today = new Date();
    const validUntil = new Date(offer.validUntil);
    const diffDays = Math.ceil((validUntil.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays <= 30;
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 group ${isRTL ? 'font-cairo' : ''}`}>
      <div className="relative overflow-hidden">
        <LazyImage
          src={offer.image}
          alt={offer.title[lang]}
          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        <div className="absolute top-4 left-4">
          <div className="bg-red-500 text-white px-4 py-2 rounded-full font-bold text-lg">
            -{offer.discount}%
          </div>
        </div>
        
        {offer.featured && (
          <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {t('common.featured')}
          </div>
        )}
        
        <div className="absolute top-4 left-4 bg-black/70 text-white px-2 py-1 rounded-lg text-sm flex items-center">
          <span className="text-yellow-400 mr-1">★</span>
          <span>{offer.rating}</span>
          <span className="text-xs ml-1">({offer.reviewCount})</span>
        </div>
        
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-2xl font-bold text-white mb-2">{offer.title[lang]}</h3>
          <div className="flex items-center justify-between">
            <div className="text-white">
              <span className="text-lg line-through opacity-75">${offer.originalPrice}</span>
              <span className="text-2xl font-bold ml-2">${offer.finalPrice}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <p className="text-gray-600 mb-4">{offer.description[lang]}</p>
        
        <div className="flex items-center justify-between mb-4">
          <div className={`flex items-center ${isExpiringSoon() ? 'text-red-500' : 'text-gray-500'}`}>
            <Calendar className="h-5 w-5 mr-2" />
            <span className="font-medium">
              {t('common.validUntil')} {new Date(offer.validUntil).toLocaleDateString()}
            </span>
          </div>
          <div className="flex items-center text-green-600 font-bold">
            <Tag className="h-5 w-5 mr-1" />
            <span>{t('common.save')} ${offer.originalPrice - offer.finalPrice}</span>
          </div>
        </div>
        
        {isExpiringSoon() && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
            <p className="text-red-600 text-sm font-medium flex items-center">
              <Percent className="h-4 w-4 mr-2" />
              {t('common.limitedTime')}
            </p>
          </div>
        )}
        
        <div className="flex space-x-3">
          <button className="flex-1 bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors font-semibold">
            {t('common.claimOffer')}
          </button>
          {isAdmin && onEdit && (
            <button
              onClick={() => onEdit(offer)}
              className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors font-semibold"
            >
              {t('admin.edit')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OfferCard;