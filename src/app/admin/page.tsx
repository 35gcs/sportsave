'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Lock, Upload, Save, Trash2, Plus, AlertCircle } from "lucide-react";
import Link from "next/link";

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

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [offers, setOffers] = useState<Offer[]>([]);
  const [editingOffer, setEditingOffer] = useState<Offer | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [saving, setSaving] = useState(false);

  // Form state for adding/editing offers
  const [formData, setFormData] = useState({
    title: '',
    brand: '',
    sport: '',
    store: '',
    url: '',
    base_price: 0,
    coupon_code: '',
    discount_type: 'percentage',
    discount_value: 0,
    final_price: 0,
    image_url: ''
  });

  useEffect(() => {
    // Check if already authenticated
    const authStatus = sessionStorage.getItem('admin_authenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      fetchOffers();
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password }),
      });

      if (response.ok) {
        setIsAuthenticated(true);
        sessionStorage.setItem('admin_authenticated', 'true');
        fetchOffers();
      } else {
        const data = await response.json();
        setError(data.error || 'Invalid password');
      }
    } catch {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchOffers = async () => {
    try {
      const response = await fetch('/api/offers');
      const data = await response.json();
      setOffers(data.offers);
    } catch (error) {
      console.error('Failed to fetch offers:', error);
    }
  };

  const handleSaveOffers = async () => {
    setSaving(true);
    try {
      const response = await fetch('/api/admin/offers', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ offers }),
      });

      if (response.ok) {
        alert('Offers saved successfully!');
      } else {
        alert('Failed to save offers. Please try again.');
      }
    } catch {
      alert('Error saving offers. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteOffer = (id: string) => {
    if (confirm('Are you sure you want to delete this offer?')) {
      setOffers(offers.filter(offer => offer.id !== id));
    }
  };

  const handleEditOffer = (offer: Offer) => {
    setEditingOffer(offer);
    setFormData({
      title: offer.title,
      brand: offer.brand,
      sport: offer.sport,
      store: offer.store,
      url: offer.url,
      base_price: offer.base_price,
      coupon_code: offer.coupon_code || '',
      discount_type: offer.discount_type || 'percentage',
      discount_value: offer.discount_value || 0,
      final_price: offer.final_price,
      image_url: offer.image_url
    });
  };

  const handleSaveEdit = () => {
    if (!editingOffer) return;

    const updatedOffers = offers.map(offer => 
      offer.id === editingOffer.id 
        ? { ...offer, ...formData, verified_at: new Date().toISOString() }
        : offer
    );

    setOffers(updatedOffers);
    setEditingOffer(null);
    setFormData({
      title: '',
      brand: '',
      sport: '',
      store: '',
      url: '',
      base_price: 0,
      coupon_code: '',
      discount_type: 'percentage',
      discount_value: 0,
      final_price: 0,
      image_url: ''
    });
  };

  const handleAddOffer = () => {
    const newOffer: Offer = {
      id: (offers.length + 1).toString(),
      ...formData,
      verified_at: new Date().toISOString()
    };

    setOffers([...offers, newOffer]);
    setShowAddForm(false);
    setFormData({
      title: '',
      brand: '',
      sport: '',
      store: '',
      url: '',
      base_price: 0,
      coupon_code: '',
      discount_type: 'percentage',
      discount_value: 0,
      final_price: 0,
      image_url: ''
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const jsonData = JSON.parse(event.target?.result as string);
        if (Array.isArray(jsonData)) {
          setOffers(jsonData);
          alert('Offers loaded successfully!');
        } else {
          alert('Invalid JSON format. Please upload a valid offers file.');
        }
      } catch {
        alert('Failed to parse JSON file. Please check the format.');
      }
    };
    reader.readAsText(file);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <Lock className="h-8 w-8 text-red-600" />
            </div>
            <CardTitle className="text-2xl font-bold">Admin Access</CardTitle>
            <p className="text-gray-600">Enter password to access admin panel</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="mt-1"
                />
              </div>
              {error && (
                <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}
              <Button
                type="submit"
                disabled={loading}
                className="w-full"
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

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
                  Back to Site
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-red-600">SportSave Admin</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                onClick={handleSaveOffers}
                disabled={saving}
                className="bg-green-600 hover:bg-green-700"
              >
                <Save className="h-4 w-4 mr-2" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Manage Offers</h2>
          <p className="text-gray-600">Upload, edit, and manage sports gear offers</p>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">Total Offers</h3>
                  <p className="text-3xl font-bold text-blue-600">{offers.length}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-xl">📊</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">With Coupons</h3>
                  <p className="text-3xl font-bold text-green-600">
                    {offers.filter(o => o.coupon_code).length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-xl">🎫</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">Average Savings</h3>
                  <p className="text-3xl font-bold text-purple-600">
                    ${Math.round(
                      offers.reduce((sum, offer) => 
                        sum + (offer.base_price - offer.final_price), 0
                      ) / offers.length || 0
                    )}
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-xl">💰</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upload and Add Actions */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div className="flex items-center space-x-2">
            <input
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="hidden"
              id="file-upload"
            />
            <Label
              htmlFor="file-upload"
              className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center"
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload JSON
            </Label>
          </div>
          
          <Button
            onClick={() => setShowAddForm(true)}
            className="bg-green-600 hover:bg-green-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add New Offer
          </Button>
        </div>

        {/* Add/Edit Form */}
        {(showAddForm || editingOffer) && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>
                {editingOffer ? 'Edit Offer' : 'Add New Offer'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="brand">Brand</Label>
                  <Input
                    id="brand"
                    value={formData.brand}
                    onChange={(e) => setFormData({...formData, brand: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="sport">Sport</Label>
                  <Input
                    id="sport"
                    value={formData.sport}
                    onChange={(e) => setFormData({...formData, sport: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="store">Store</Label>
                  <Input
                    id="store"
                    value={formData.store}
                    onChange={(e) => setFormData({...formData, store: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="url">URL</Label>
                  <Input
                    id="url"
                    value={formData.url}
                    onChange={(e) => setFormData({...formData, url: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="base_price">Base Price</Label>
                  <Input
                    id="base_price"
                    type="number"
                    step="0.01"
                    value={formData.base_price}
                    onChange={(e) => setFormData({...formData, base_price: parseFloat(e.target.value) || 0})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="coupon_code">Coupon Code</Label>
                  <Input
                    id="coupon_code"
                    value={formData.coupon_code}
                    onChange={(e) => setFormData({...formData, coupon_code: e.target.value})}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="final_price">Final Price</Label>
                  <Input
                    id="final_price"
                    type="number"
                    step="0.01"
                    value={formData.final_price}
                    onChange={(e) => setFormData({...formData, final_price: parseFloat(e.target.value) || 0})}
                    className="mt-1"
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="image_url">Image URL</Label>
                  <Input
                    id="image_url"
                    value={formData.image_url}
                    onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div className="flex space-x-4 mt-6">
                <Button
                  onClick={editingOffer ? handleSaveEdit : handleAddOffer}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {editingOffer ? 'Save Changes' : 'Add Offer'}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingOffer(null);
                    setFormData({
                      title: '',
                      brand: '',
                      sport: '',
                      store: '',
                      url: '',
                      base_price: 0,
                      coupon_code: '',
                      discount_type: 'percentage',
                      discount_value: 0,
                      final_price: 0,
                      image_url: ''
                    });
                  }}
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Offers List */}
        <Card>
          <CardHeader>
            <CardTitle>All Offers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2">Title</th>
                    <th className="text-left p-2">Brand</th>
                    <th className="text-left p-2">Sport</th>
                    <th className="text-left p-2">Store</th>
                    <th className="text-left p-2">Price</th>
                    <th className="text-left p-2">Coupon</th>
                    <th className="text-left p-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {offers.map((offer) => (
                    <tr key={offer.id} className="border-b hover:bg-gray-50">
                      <td className="p-2 font-medium">{offer.title}</td>
                      <td className="p-2">{offer.brand}</td>
                      <td className="p-2">
                        <Badge variant="outline">{offer.sport}</Badge>
                      </td>
                      <td className="p-2">{offer.store}</td>
                      <td className="p-2">
                        <div>
                          <div className="font-medium">${offer.final_price}</div>
                          <div className="text-xs text-gray-500 line-through">
                            ${offer.base_price}
                          </div>
                        </div>
                      </td>
                      <td className="p-2">
                        {offer.coupon_code ? (
                          <Badge className="bg-green-100 text-green-800">
                            {offer.coupon_code}
                          </Badge>
                        ) : (
                          <span className="text-gray-400">None</span>
                        )}
                      </td>
                      <td className="p-2">
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEditOffer(offer)}
                          >
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteOffer(offer.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
