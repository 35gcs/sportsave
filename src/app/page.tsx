import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Star, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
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

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Save Money on
            <span className="text-blue-600"> Youth Sports Gear</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Find verified discounts on equipment for your young athletes. 
            GoodRx for youth sports parents - because every dollar saved counts.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Search for sports gear (basketball, soccer cleats, etc.)"
                className="pl-12 h-14 text-lg border-2 border-blue-200 focus:border-blue-400 rounded-xl"
              />
              <Link href="/search">
                <Button 
                  size="lg" 
                  className="absolute right-2 top-2 bottom-2 px-6 rounded-lg bg-blue-600 hover:bg-blue-700"
                >
                  Search
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">100+</div>
              <div className="text-gray-600">Verified Offers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">6</div>
              <div className="text-gray-600">Major Retailers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">$50+</div>
              <div className="text-gray-600">Average Savings</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Offers */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Featured Deals</h3>
            <p className="text-gray-600">Hand-picked offers with the best savings</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Featured Offer 1 */}
            <Card className="hover:shadow-lg transition-shadow border-0 shadow-md">
              <div className="aspect-square bg-gradient-to-br from-blue-100 to-blue-200 rounded-t-lg flex items-center justify-center">
                <div className="text-6xl">🏀</div>
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">Wilson Evolution Basketball</CardTitle>
                  <Badge className="bg-green-100 text-green-800">15% OFF</Badge>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span>Academy Sports</span>
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>4.8</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">$55.25</div>
                    <div className="text-sm text-gray-500 line-through">$65.00</div>
                  </div>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Get Deal
                  </Button>
                </div>
                <div className="text-xs text-gray-500">
                  Code: EVO15 • Verified 2 days ago
                </div>
              </CardContent>
            </Card>

            {/* Featured Offer 2 */}
            <Card className="hover:shadow-lg transition-shadow border-0 shadow-md">
              <div className="aspect-square bg-gradient-to-br from-green-100 to-green-200 rounded-t-lg flex items-center justify-center">
                <div className="text-6xl">⚽</div>
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">Nike Mercurial Vapor 14</CardTitle>
                  <Badge className="bg-green-100 text-green-800">25% OFF</Badge>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span>Nike</span>
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>4.9</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">$90.00</div>
                    <div className="text-sm text-gray-500 line-through">$120.00</div>
                  </div>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Get Deal
                  </Button>
                </div>
                <div className="text-xs text-gray-500">
                  Code: VAPOR25 • Verified 3 days ago
                </div>
              </CardContent>
            </Card>

            {/* Featured Offer 3 */}
            <Card className="hover:shadow-lg transition-shadow border-0 shadow-md">
              <div className="aspect-square bg-gradient-to-br from-purple-100 to-purple-200 rounded-t-lg flex items-center justify-center">
                <div className="text-6xl">🎾</div>
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">Wilson Pro Staff Tennis</CardTitle>
                  <Badge className="bg-green-100 text-green-800">25% OFF</Badge>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span>Tennis Express</span>
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>4.7</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">$149.99</div>
                    <div className="text-sm text-gray-500 line-through">$199.99</div>
                  </div>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Get Deal
                  </Button>
                </div>
                <div className="text-xs text-gray-500">
                  Code: PRO25 • Verified 1 day ago
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link href="/search">
              <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                <TrendingUp className="mr-2 h-5 w-5" />
                View All Deals
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h4 className="text-2xl font-bold text-gray-900 mb-4">SportSave</h4>
            <p className="text-gray-600 mb-6">GoodRx for youth sports parents</p>
            <div className="flex justify-center space-x-6">
              <Link href="/signup" className="text-blue-600 hover:text-blue-800">
                Sign Up for Deals
              </Link>
              <Link href="/search" className="text-blue-600 hover:text-blue-800">
                Browse Offers
              </Link>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                © 2024 SportSave. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
