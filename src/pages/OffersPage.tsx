import React, { useState, useEffect } from 'react';
import { Tag, Calendar, Percent } from 'lucide-react';
import { getOffers } from '../utils/dataManager';
import { Offer } from '../types';
import OfferCard from '../components/OfferCard';

const OffersPage: React.FC = () => {
  const [offers, setOffers] = useState<Offer[]>([]);

  useEffect(() => {
    const data = getOffers();
    setOffers(data);
  }, []);

  const featuredOffers = offers.filter(offer => offer.featured);
  const regularOffers = offers.filter(offer => !offer.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Exclusive Travel Offers</h1>
          <p className="text-xl max-w-2xl mx-auto mb-8">
            Discover incredible deals and limited-time promotions on your favorite destinations
          </p>
          <div className="flex justify-center items-center space-x-8 text-lg">
            <div className="flex items-center">
              <Percent className="h-6 w-6 mr-2" />
              <span>Up to 50% Off</span>
            </div>
            <div className="flex items-center">
              <Calendar className="h-6 w-6 mr-2" />
              <span>Limited Time</span>
            </div>
            <div className="flex items-center">
              <Tag className="h-6 w-6 mr-2" />
              <span>Best Prices</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Offers */}
      {featuredOffers.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Featured Deals</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Don't miss out on these handpicked exclusive offers
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredOffers.map((offer) => (
                <OfferCard key={offer.id} offer={offer} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Offers */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">All Current Offers</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Browse through all our available deals and special promotions
            </p>
          </div>
          
          {offers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {offers.map((offer) => (
                <OfferCard key={offer.id} offer={offer} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-gray-400 mb-4">
                <Tag className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-2xl font-bold text-gray-600 mb-2">No offers available</h3>
              <p className="text-gray-500">Check back soon for new deals and promotions</p>
            </div>
          )}
        </div>
      </section>

      {/* Offer Benefits */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Our Offers?</h2>
            <p className="text-xl max-w-2xl mx-auto">
              We guarantee the best value for your money with these exclusive benefits
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Percent className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Best Price Guarantee</h3>
              <p className="text-white/90">If you find a lower price elsewhere, we'll match it and give you an additional 5% off.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Flexible Booking</h3>
              <p className="text-white/90">Free cancellation up to 48 hours before departure on most offers.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Tag className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Instant Confirmation</h3>
              <p className="text-white/90">Book now and receive immediate confirmation with all travel documents.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Never Miss a Deal</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and be the first to know about exclusive offers and flash sales
          </p>
          <div className="flex max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-r-lg font-semibold transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OffersPage;