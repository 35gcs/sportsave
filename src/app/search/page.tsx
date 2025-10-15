'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, ArrowLeft } from "lucide-react";
import Link from "next/link";
import OfferCard from "@/components/OfferCard";

interface Offer {
  id: string;
  title: string;
  brand: string;
  sport: string;
  store: string;
  url: string;
  base_price: number;
  coupon_code?: string;
  discount_type?: string;
  discount_value?: number;
  final_price: number;
  verified_at: string;
  image_url: string;
}

interface OffersResponse {
  offers: Offer[];
  total: number;
  query: {
    search: string;
    sport: string;
    store: string;
    sort: string;
  };
}

const SPORTS = [
  'All Sports',
  'Basketball',
  'Soccer', 
  'Baseball',
  'Football',
  'Tennis',
  'Running',
  'Golf',
  'Hockey',
  'Volleyball',
  'Lacrosse',
  'Badminton',
  'Bowling',
  'Archery',
  'Ping Pong',
  'Rock Climbing',
  'Fishing',
  'General'
];

const STORES = [
  'All Stores',
  'Dick\'s Sporting Goods',
  'Academy Sports',
  'Amazon',
  'Nike',
  'Adidas',
  'Under Armour',
  'Walmart',
  'Target',
  'Kohl\'s',
  'Tennis Express'
];

const SORT_OPTIONS = [
  { value: 'relevance', label: 'Best Deals' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
  { value: 'discount', label: 'Highest Discount' },
  { value: 'recent', label: 'Most Recent' }
];

function SearchPageContent() {
  const searchParams = useSearchParams();
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  
  // Search and filter state
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedSport, setSelectedSport] = useState('All Sports');
  const [selectedStore, setSelectedStore] = useState('All Stores');
  const [sortBy, setSortBy] = useState('relevance');
  const [showFilters, setShowFilters] = useState(false);

  const fetchOffers = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.set('q', searchQuery);
      if (selectedSport !== 'All Sports') params.set('sport', selectedSport);
      if (selectedStore !== 'All Stores') params.set('store', selectedStore);
      if (sortBy) params.set('sort', sortBy);

      const response = await fetch(`/api/offers?${params.toString()}`);
      const data: OffersResponse = await response.json();
      
      setOffers(data.offers);
      setTotal(data.total);
    } catch (err) {
      setError('Failed to fetch offers. Please try again.');
      console.error('Error fetching offers:', err);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, selectedSport, selectedStore, sortBy]);

  useEffect(() => {
    fetchOffers();
  }, [fetchOffers]);

  useEffect(() => {
    const query = searchParams.get('q');
    if (query) {
      setSearchQuery(query);
    }
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchOffers();
  };

  const clearFilters = () => {
    setSelectedSport('All Sports');
    setSelectedStore('All Stores');
    setSortBy('relevance');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-blue-600">SportSave</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/signup">
                <Button variant="outline" size="sm">
                  Sign Up
                </Button>
              </Link>
              <Link href="/admin">
                <Button variant="ghost" size="sm">
                  Admin
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'All Sports Deals'}
          </h2>
          <p className="text-gray-600">
            {total} {total === 1 ? 'offer' : 'offers'} found
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <form onSubmit={handleSearch} className="space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Search for sports gear..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 text-lg"
                />
                <Button type="submit" className="absolute right-2 top-2 bottom-2 px-6">
                  Search
                </Button>
              </div>

              {/* Filter Toggle */}
              <div className="flex items-center justify-between">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                  {(selectedSport !== 'All Sports' || selectedStore !== 'All Stores' || sortBy !== 'relevance') && (
                    <Badge className="ml-2 bg-blue-100 text-blue-800">
                      {[
                        selectedSport !== 'All Sports',
                        selectedStore !== 'All Stores',
                        sortBy !== 'relevance'
                      ].filter(Boolean).length}
                    </Badge>
                  )}
                </Button>
                
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-gray-300 rounded-md px-3 py-1 text-sm"
                  >
                    {SORT_OPTIONS.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Filter Options */}
              {showFilters && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Sport
                    </label>
                    <select
                      value={selectedSport}
                      onChange={(e) => setSelectedSport(e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                    >
                      {SPORTS.map(sport => (
                        <option key={sport} value={sport}>
                          {sport}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Store
                    </label>
                    <select
                      value={selectedStore}
                      onChange={(e) => setSelectedStore(e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                    >
                      {STORES.map(store => (
                        <option key={store} value={store}>
                          {store}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="md:col-span-2 flex justify-end">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={clearFilters}
                      className="text-gray-600"
                    >
                      Clear All Filters
                    </Button>
                  </div>
                </div>
              )}
            </form>
          </CardContent>
        </Card>

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <div className="aspect-square bg-gray-200 rounded-t-lg"></div>
                <CardContent className="p-6">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : error ? (
          <Card className="text-center py-12">
            <CardContent>
              <p className="text-red-600 mb-4">{error}</p>
              <Button onClick={fetchOffers}>Try Again</Button>
            </CardContent>
          </Card>
        ) : offers.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <p className="text-gray-600 mb-4">No offers found matching your criteria.</p>
              <Button onClick={clearFilters}>Clear Filters</Button>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Active Filters */}
            {(selectedSport !== 'All Sports' || selectedStore !== 'All Stores' || sortBy !== 'relevance') && (
              <div className="mb-6 flex flex-wrap gap-2">
                {selectedSport !== 'All Sports' && (
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                    {selectedSport}
                    <button
                      onClick={() => setSelectedSport('All Sports')}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </Badge>
                )}
                {selectedStore !== 'All Stores' && (
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    {selectedStore}
                    <button
                      onClick={() => setSelectedStore('All Stores')}
                      className="ml-2 text-green-600 hover:text-green-800"
                    >
                      ×
                    </button>
                  </Badge>
                )}
                {sortBy !== 'relevance' && (
                  <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                    {SORT_OPTIONS.find(opt => opt.value === sortBy)?.label}
                    <button
                      onClick={() => setSortBy('relevance')}
                      className="ml-2 text-purple-600 hover:text-purple-800"
                    >
                      ×
                    </button>
                  </Badge>
                )}
              </div>
            )}

            {/* Offers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {offers.map((offer) => (
                <OfferCard key={offer.id} offer={offer} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading search...</p>
        </div>
      </div>
    }>
      <SearchPageContent />
    </Suspense>
  );
}
