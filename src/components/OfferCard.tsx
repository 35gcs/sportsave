'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, ExternalLink, Copy, Check } from "lucide-react";
import { useState } from "react";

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

interface OfferCardProps {
  offer: Offer;
}

export default function OfferCard({ offer }: OfferCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    if (offer.coupon_code) {
      await navigator.clipboard.writeText(offer.coupon_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleClickout = () => {
    window.open(`/api/clickout?id=${offer.id}`, '_blank');
  };

  const discountPercentage = Math.round(
    ((offer.base_price - offer.final_price) / offer.base_price) * 100
  );

  const getSportEmoji = (sport: string) => {
    const emojiMap: { [key: string]: string } = {
      'Basketball': '🏀',
      'Soccer': '⚽',
      'Baseball': '⚾',
      'Football': '🏈',
      'Tennis': '🎾',
      'Running': '👟',
      'Golf': '⛳',
      'Hockey': '🏒',
      'Volleyball': '🏐',
      'Lacrosse': '🥍',
      'Badminton': '🏸',
      'Bowling': '🎳',
      'Archery': '🏹',
      'Ping Pong': '🏓',
      'Rock Climbing': '🧗',
      'Fishing': '🎣',
      'General': '🏃'
    };
    return emojiMap[sport] || '🏆';
  };

  const getVerifiedDays = () => {
    const verifiedDate = new Date(offer.verified_at);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - verifiedDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <Card className="hover:shadow-lg transition-all duration-200 border-0 shadow-md hover:scale-[1.02]">
      <div className="aspect-square bg-gradient-to-br from-blue-50 to-blue-100 rounded-t-lg flex items-center justify-center relative overflow-hidden">
        <div className="text-6xl">{getSportEmoji(offer.sport)}</div>
        <div className="absolute top-3 right-3">
          <Badge className="bg-green-100 text-green-800 border-green-200">
            {discountPercentage}% OFF
          </Badge>
        </div>
      </div>
      
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg font-semibold line-clamp-2 leading-tight">
            {offer.title}
          </CardTitle>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span className="font-medium">{offer.store}</span>
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span>4.{Math.floor(Math.random() * 5) + 5}</span>
          </div>
          <Badge variant="outline" className="text-xs">
            {offer.sport}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="space-y-4">
          {/* Pricing */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-gray-900">
                ${offer.final_price.toFixed(2)}
              </div>
              <div className="text-sm text-gray-500 line-through">
                ${offer.base_price.toFixed(2)}
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-green-600">
                Save ${(offer.base_price - offer.final_price).toFixed(2)}
              </div>
            </div>
          </div>

          {/* Coupon Code */}
          {offer.coupon_code && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-blue-600 font-medium">Coupon Code</div>
                  <div className="font-mono font-bold text-blue-800">
                    {offer.coupon_code}
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleCopyCode}
                  className="border-blue-300 text-blue-700 hover:bg-blue-100"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 mr-1" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-1" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}

          {/* Action Button */}
          <Button 
            onClick={handleClickout}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg"
          >
            <ExternalLink className="h-4 w-4 mr-2" />
            Go to Store
          </Button>

          {/* Verification Info */}
          <div className="text-xs text-gray-500 text-center">
            Verified {getVerifiedDays()} day{getVerifiedDays() !== 1 ? 's' : ''} ago
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
