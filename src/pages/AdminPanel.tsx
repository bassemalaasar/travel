import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LogOut, 
  Plus, 
  Edit, 
  Trash2, 
  MapPin, 
  Tag, 
  Route,
  Save,
  X
} from 'lucide-react';
import { 
  getDestinations, 
  getOffers, 
  getTrips,
  saveDestinations,
  saveOffers,
  saveTrips
} from '../utils/dataManager';
import { Destination, Offer, Trip } from '../types';
import DestinationCard from '../components/DestinationCard';
import OfferCard from '../components/OfferCard';
import TripCard from '../components/TripCard';

interface AdminPanelProps {
  onLogout: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onLogout }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'destinations' | 'offers' | 'trips'>('destinations');
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setDestinations(getDestinations());
    setOffers(getOffers());
    setTrips(getTrips());
  };

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const handleEdit = (item: any) => {
    setEditingItem({ ...item });
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!editingItem) return;

    if (activeTab === 'destinations') {
      const updatedDestinations = editingItem.id 
        ? destinations.map(d => d.id === editingItem.id ? editingItem : d)
        : [...destinations, { ...editingItem, id: Date.now().toString() }];
      
      setDestinations(updatedDestinations);
      saveDestinations(updatedDestinations);
    } else if (activeTab === 'offers') {
      const updatedOffers = editingItem.id
        ? offers.map(o => o.id === editingItem.id ? editingItem : o)
        : [...offers, { ...editingItem, id: Date.now().toString() }];
      
      setOffers(updatedOffers);
      saveOffers(updatedOffers);
    } else if (activeTab === 'trips') {
      const updatedTrips = editingItem.id
        ? trips.map(t => t.id === editingItem.id ? editingItem : t)
        : [...trips, { ...editingItem, id: Date.now().toString() }];
      
      setTrips(updatedTrips);
      saveTrips(updatedTrips);
    }

    setIsEditing(false);
    setEditingItem(null);
  };

  const handleDelete = (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    if (activeTab === 'destinations') {
      const updated = destinations.filter(d => d.id !== id);
      setDestinations(updated);
      saveDestinations(updated);
    } else if (activeTab === 'offers') {
      const updated = offers.filter(o => o.id !== id);
      setOffers(updated);
      saveOffers(updated);
    } else if (activeTab === 'trips') {
      const updated = trips.filter(t => t.id !== id);
      setTrips(updated);
      saveTrips(updated);
    }
  };

  const handleAdd = () => {
    const newItem = activeTab === 'destinations' 
      ? {
          id: '',
          name: '',
          country: '',
          description: '',
          image: 'https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg?auto=compress&cs=tinysrgb&w=800',
          price: 0,
          duration: '',
          featured: false
        }
      : activeTab === 'offers'
      ? {
          id: '',
          title: '',
          description: '',
          discount: 0,
          originalPrice: 0,
          finalPrice: 0,
          image: 'https://images.pexels.com/photos/1268855/pexels-photo-1268855.jpeg?auto=compress&cs=tinysrgb&w=800',
          validUntil: '',
          featured: false
        }
      : {
          id: '',
          title: '',
          description: '',
          destinations: [],
          price: 0,
          duration: '',
          image: 'https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg?auto=compress&cs=tinysrgb&w=800',
          popular: false,
          included: []
        };

    setEditingItem(newItem);
    setIsEditing(true);
  };

  const renderEditForm = () => {
    if (!editingItem) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {editingItem.id ? 'Edit' : 'Add'} {activeTab.slice(0, -1).charAt(0).toUpperCase() + activeTab.slice(1, -1)}
            </h2>
            <button
              onClick={() => setIsEditing(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="space-y-4">
            {activeTab === 'destinations' && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Destination Name"
                    value={editingItem.name || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Country"
                    value={editingItem.country || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, country: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <textarea
                  placeholder="Description"
                  rows={3}
                  value={editingItem.description || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="url"
                  placeholder="Image URL"
                  value={editingItem.image || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, image: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="number"
                    placeholder="Price"
                    value={editingItem.price || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, price: parseInt(e.target.value) || 0 })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Duration (e.g., 7 days)"
                    value={editingItem.duration || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, duration: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={editingItem.featured || false}
                    onChange={(e) => setEditingItem({ ...editingItem, featured: e.target.checked })}
                    className="mr-2"
                  />
                  Featured Destination
                </label>
              </>
            )}

            {activeTab === 'offers' && (
              <>
                <input
                  type="text"
                  placeholder="Offer Title"
                  value={editingItem.title || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <textarea
                  placeholder="Description"
                  rows={3}
                  value={editingItem.description || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="url"
                  placeholder="Image URL"
                  value={editingItem.image || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, image: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <div className="grid grid-cols-3 gap-4">
                  <input
                    type="number"
                    placeholder="Discount %"
                    value={editingItem.discount || ''}
                    onChange={(e) => {
                      const discount = parseInt(e.target.value) || 0;
                      const finalPrice = editingItem.originalPrice * (1 - discount / 100);
                      setEditingItem({ 
                        ...editingItem, 
                        discount,
                        finalPrice: Math.round(finalPrice)
                      });
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="number"
                    placeholder="Original Price"
                    value={editingItem.originalPrice || ''}
                    onChange={(e) => {
                      const originalPrice = parseInt(e.target.value) || 0;
                      const finalPrice = originalPrice * (1 - (editingItem.discount || 0) / 100);
                      setEditingItem({ 
                        ...editingItem, 
                        originalPrice,
                        finalPrice: Math.round(finalPrice)
                      });
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="number"
                    placeholder="Final Price"
                    value={editingItem.finalPrice || ''}
                    readOnly
                    className="px-4 py-2 border border-gray-300 rounded-lg bg-gray-100"
                  />
                </div>
                <input
                  type="date"
                  value={editingItem.validUntil || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, validUntil: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={editingItem.featured || false}
                    onChange={(e) => setEditingItem({ ...editingItem, featured: e.target.checked })}
                    className="mr-2"
                  />
                  Featured Offer
                </label>
              </>
            )}

            {activeTab === 'trips' && (
              <>
                <input
                  type="text"
                  placeholder="Trip Title"
                  value={editingItem.title || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <textarea
                  placeholder="Description"
                  rows={3}
                  value={editingItem.description || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="url"
                  placeholder="Image URL"
                  value={editingItem.image || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, image: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Destinations (comma-separated)"
                  value={Array.isArray(editingItem.destinations) ? editingItem.destinations.join(', ') : ''}
                  onChange={(e) => setEditingItem({ 
                    ...editingItem, 
                    destinations: e.target.value.split(',').map(d => d.trim()).filter(d => d)
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="number"
                    placeholder="Price"
                    value={editingItem.price || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, price: parseInt(e.target.value) || 0 })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Duration (e.g., 14 days)"
                    value={editingItem.duration || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, duration: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Included items (comma-separated)"
                  value={Array.isArray(editingItem.included) ? editingItem.included.join(', ') : ''}
                  onChange={(e) => setEditingItem({ 
                    ...editingItem, 
                    included: e.target.value.split(',').map(i => i.trim()).filter(i => i)
                  })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={editingItem.popular || false}
                    onChange={(e) => setEditingItem({ ...editingItem, popular: e.target.checked })}
                    className="mr-2"
                  />
                  Popular Trip
                </label>
              </>
            )}
          </div>

          <div className="flex space-x-4 mt-6 pt-4 border-t">
            <button
              onClick={handleSave}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
            >
              <Save className="h-4 w-4 mr-2" />
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">Admin Panel</h1>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex space-x-8">
            {[
              { key: 'destinations', label: 'Destinations', icon: MapPin },
              { key: 'offers', label: 'Offers', icon: Tag },
              { key: 'trips', label: 'Trips', icon: Route }
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`flex items-center py-4 px-2 border-b-2 font-medium ${
                  activeTab === key
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon className="h-5 w-5 mr-2" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">
            Manage {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
          </h2>
          <button
            onClick={handleAdd}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add New
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeTab === 'destinations' && destinations.map((destination) => (
            <div key={destination.id} className="relative group">
              <DestinationCard destination={destination} />
              <div className="absolute top-2 right-2 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleEdit(destination)}
                  className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(destination.id)}
                  className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}

          {activeTab === 'offers' && offers.map((offer) => (
            <div key={offer.id} className="relative group">
              <OfferCard offer={offer} />
              <div className="absolute top-2 right-2 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleEdit(offer)}
                  className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(offer.id)}
                  className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}

          {activeTab === 'trips' && trips.map((trip) => (
            <div key={trip.id} className="relative group">
              <TripCard trip={trip} />
              <div className="absolute top-2 right-2 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleEdit(trip)}
                  className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(trip.id)}
                  className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Modal */}
      {isEditing && renderEditForm()}
    </div>
  );
};

export default AdminPanel;