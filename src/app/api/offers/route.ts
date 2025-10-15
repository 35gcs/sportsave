import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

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

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const sport = searchParams.get('sport') || '';
    const store = searchParams.get('store') || '';
    const sort = searchParams.get('sort') || 'relevance';

    // Read offers from JSON file
    const filePath = path.join(process.cwd(), 'data', 'offers.seed.json');
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const offers: Offer[] = JSON.parse(fileContent);

    // Filter offers based on query parameters
    let filteredOffers = offers;

    if (query) {
      const searchTerms = query.toLowerCase().split(' ');
      filteredOffers = filteredOffers.filter(offer =>
        searchTerms.some(term =>
          offer.title.toLowerCase().includes(term) ||
          offer.brand.toLowerCase().includes(term) ||
          offer.sport.toLowerCase().includes(term) ||
          offer.store.toLowerCase().includes(term)
        )
      );
    }

    if (sport) {
      filteredOffers = filteredOffers.filter(offer =>
        offer.sport.toLowerCase() === sport.toLowerCase()
      );
    }

    if (store) {
      filteredOffers = filteredOffers.filter(offer =>
        offer.store.toLowerCase() === store.toLowerCase()
      );
    }

    // Sort offers
    switch (sort) {
      case 'price_low':
        filteredOffers.sort((a, b) => a.final_price - b.final_price);
        break;
      case 'price_high':
        filteredOffers.sort((a, b) => b.final_price - a.final_price);
        break;
      case 'discount':
        filteredOffers.sort((a, b) => {
          const discountA = ((a.base_price - a.final_price) / a.base_price) * 100;
          const discountB = ((b.base_price - b.final_price) / b.base_price) * 100;
          return discountB - discountA;
        });
        break;
      case 'recent':
        filteredOffers.sort((a, b) => 
          new Date(b.verified_at).getTime() - new Date(a.verified_at).getTime()
        );
        break;
      case 'relevance':
      default:
        // Sort by relevance (has coupon code, then by discount percentage)
        filteredOffers.sort((a, b) => {
          const aHasCode = a.coupon_code ? 1 : 0;
          const bHasCode = b.coupon_code ? 1 : 0;
          if (aHasCode !== bHasCode) return bHasCode - aHasCode;
          
          const discountA = ((a.base_price - a.final_price) / a.base_price) * 100;
          const discountB = ((b.base_price - b.final_price) / b.base_price) * 100;
          return discountB - discountA;
        });
        break;
    }

    // Return filtered and sorted offers
    return NextResponse.json({
      offers: filteredOffers,
      total: filteredOffers.length,
      query: {
        search: query,
        sport,
        store,
        sort
      }
    });

  } catch (error) {
    console.error('Error reading offers:', error);
    return NextResponse.json(
      { error: 'Failed to fetch offers' },
      { status: 500 }
    );
  }
}
