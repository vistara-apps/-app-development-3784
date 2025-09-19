import React, { useState } from 'react';
import { ShoppingBag, Star, Search, Filter, Tag, Download, DollarSign } from 'lucide-react';

const Marketplace = () => {
  const [activeTab, setActiveTab] = useState('browse');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'templates', name: 'Video Templates' },
    { id: 'assets', name: 'Media Assets' },
    { id: 'music', name: 'Music & Audio' },
    { id: 'services', name: 'Services' },
  ];

  const marketplaceItems = [
    {
      id: 1,
      title: 'Modern YouTube Intro Template',
      description: 'Professional intro template with customizable text and colors',
      price: 29.99,
      category: 'templates',
      rating: 4.8,
      downloads: 1247,
      creator: 'ProCreator Studios',
      thumbnail: 'template-1.jpg',
      tags: ['youtube', 'intro', 'modern', 'customizable']
    },
    {
      id: 2,
      title: 'Social Media Asset Pack',
      description: '50+ high-quality images and graphics for social media',
      price: 19.99,
      category: 'assets',
      rating: 4.9,
      downloads: 2156,
      creator: 'DesignMaster',
      thumbnail: 'assets-1.jpg',
      tags: ['social media', 'graphics', 'pack', 'instagram']
    },
    {
      id: 3,
      title: 'Upbeat Background Music Pack',
      description: '10 royalty-free upbeat tracks perfect for videos',
      price: 39.99,
      category: 'music',
      rating: 4.7,
      downloads: 892,
      creator: 'AudioCraft',
      thumbnail: 'music-1.jpg',
      tags: ['music', 'upbeat', 'royalty-free', 'background']
    },
    {
      id: 4,
      title: 'Video Editing Service',
      description: 'Professional video editing with 24-hour turnaround',
      price: 149.99,
      category: 'services',
      rating: 4.9,
      downloads: 345,
      creator: 'EditPro Team',
      thumbnail: 'service-1.jpg',
      tags: ['editing', 'professional', 'fast', 'custom']
    }
  ];

  const myListings = [
    {
      id: 1,
      title: 'Minimalist Product Demo Template',
      price: 24.99,
      status: 'active',
      sales: 67,
      revenue: 1674.33,
      views: 1245
    },
    {
      id: 2,
      title: 'Corporate Presentation Pack',
      price: 34.99,
      status: 'pending',
      sales: 0,
      revenue: 0,
      views: 23
    }
  ];

  const filteredItems = marketplaceItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const MarketplaceItem = ({ item }) => (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      <div className="aspect-video bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg mb-4 flex items-center justify-center">
        <ShoppingBag className="h-12 w-12 text-white" />
      </div>
      
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-text-primary">{item.title}</h3>
          <p className="text-sm text-text-secondary">{item.description}</p>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="text-sm text-text-secondary ml-1">{item.rating}</span>
            </div>
            <span className="text-sm text-text-secondary">•</span>
            <span className="text-sm text-text-secondary">{item.downloads} downloads</span>
          </div>
          <span className="text-lg font-bold text-primary">${item.price}</span>
        </div>
        
        <div className="flex flex-wrap gap-1">
          {item.tags.slice(0, 3).map(tag => (
            <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t border-gray-200">
          <span className="text-sm text-text-secondary">by {item.creator}</span>
          <button className="btn-primary py-2 px-4 text-sm">
            Purchase
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Marketplace</h1>
        <p className="mt-2 text-text-secondary">
          Discover premium templates, assets, and services from the creator community
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('browse')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'browse'
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
            }`}
          >
            Browse Marketplace
          </button>
          <button
            onClick={() => setActiveTab('my-listings')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'my-listings'
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
            }`}
          >
            My Listings
          </button>
          <button
            onClick={() => setActiveTab('create-listing')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'create-listing'
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
            }`}
          >
            Create Listing
          </button>
        </nav>
      </div>

      {/* Browse Tab */}
      {activeTab === 'browse' && (
        <div className="space-y-6">
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-text-secondary" />
              <input
                type="text"
                placeholder="Search templates, assets, services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 input-field"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input-field sm:w-48"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map(item => (
              <MarketplaceItem key={item.id} item={item} />
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <ShoppingBag className="h-16 w-16 text-text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-text-primary mb-2">No items found</h3>
              <p className="text-text-secondary">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      )}

      {/* My Listings Tab */}
      {activeTab === 'my-listings' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold text-text-primary">My Listings</h2>
            <button 
              onClick={() => setActiveTab('create-listing')}
              className="btn-primary"
            >
              Create New Listing
            </button>
          </div>

          <div className="space-y-4">
            {myListings.map(listing => (
              <div key={listing.id} className="card">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-text-primary">{listing.title}</h3>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-text-secondary">
                      <span>${listing.price}</span>
                      <span>•</span>
                      <span>{listing.sales} sales</span>
                      <span>•</span>
                      <span>{listing.views} views</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                    <div className="text-right">
                      <p className="font-semibold text-text-primary">${listing.revenue.toFixed(2)}</p>
                      <p className="text-sm text-text-secondary">Revenue</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      listing.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {listing.status}
                    </span>
                    <button className="text-primary hover:text-blue-600">
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Create Listing Tab */}
      {activeTab === 'create-listing' && (
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold text-text-primary mb-6">Create New Listing</h2>
          
          <div className="card space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Listing Type
              </label>
              <select className="input-field">
                <option>Video Template</option>
                <option>Media Assets</option>
                <option>Music & Audio</option>
                <option>Editing Service</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Title
              </label>
              <input
                type="text"
                placeholder="Enter a descriptive title for your listing"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Description
              </label>
              <textarea
                rows={4}
                placeholder="Describe your template, asset, or service in detail"
                className="input-field"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Commission Fee
                </label>
                <input
                  type="text"
                  value="10% platform fee"
                  disabled
                  className="input-field bg-gray-50"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Tags (comma separated)
              </label>
              <input
                type="text"
                placeholder="video, template, modern, social media"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Upload Files
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Download className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                <p className="text-text-secondary">
                  Drag and drop your files here, or click to browse
                </p>
              </div>
            </div>

            <div className="flex justify-end space-x-4">
              <button className="btn-secondary">
                Save as Draft
              </button>
              <button className="btn-primary">
                Submit for Review
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Marketplace;