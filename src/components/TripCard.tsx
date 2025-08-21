import React from 'react';
import { Clock, Users, MapPin, CheckCircle } from 'lucide-react';
import { Trip } from '../types';

interface TripCardProps {
  trip: Trip;
  onEdit?: (trip: Trip) => void;
  isAdmin?: boolean;
}

const TripCard: React.FC<TripCardProps> = ({ trip, onEdit, isAdmin }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 group">
      <div className="relative overflow-hidden">
        <img
          src={trip.image}
          alt={trip.title}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-2xl font-bold text-white mb-2">{trip.title}</h3>
          <div className="flex items-center text-white/90 mb-2">
            <MapPin className="h-4 w-4 mr-2" />
            <span>{trip.destinations.join(' • ')}</span>
          </div>
        </div>
        
        {trip.popular && (
          <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
            <Users className="h-4 w-4 mr-1" />
            Popular
          </div>
        )}
      </div>
      
      <div className="p-6">
        <p className="text-gray-600 mb-4">{trip.description}</p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-blue-600">
            <Clock className="h-5 w-5 mr-2" />
            <span className="font-medium">{trip.duration}</span>
          </div>
          <div className="text-2xl font-bold text-green-600">
            ${trip.price.toLocaleString()}
          </div>
        </div>
        
        <div className="mb-4">
          <h4 className="font-semibold text-gray-800 mb-2">What's Included:</h4>
          <div className="space-y-1">
            {trip.included.slice(0, 3).map((item, index) => (
              <div key={index} className="flex items-center text-sm text-gray-600">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
            {trip.included.length > 3 && (
              <div className="text-sm text-gray-500 font-medium">
                +{trip.included.length - 3} more included
              </div>
            )}
          </div>
        </div>
        
        <div className="flex space-x-3">
          <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
            View Details
          </button>
          {isAdmin && onEdit && (
            <button
              onClick={() => onEdit(trip)}
              className="bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors font-semibold"
            >
              Edit
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TripCard;