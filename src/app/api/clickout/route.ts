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
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Offer ID is required' },
        { status: 400 }
      );
    }

    // Read offers from JSON file
    const filePath = path.join(process.cwd(), 'data', 'offers.seed.json');
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const offers: Offer[] = JSON.parse(fileContent);

    // Find the offer by ID
    const offer = offers.find(o => o.id === id);

    if (!offer) {
      return NextResponse.json(
        { error: 'Offer not found' },
        { status: 404 }
      );
    }

    // Log the click (in a real app, this would go to a database)
    const clickLog = {
      offerId: id,
      timestamp: new Date().toISOString(),
      userAgent: request.headers.get('user-agent'),
      ip: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
    };

    // In a real app, you'd save this to a database
    console.log('Click logged:', clickLog);

    // Append UTM parameters to the offer URL
    const utmParams = new URLSearchParams({
      utm_source: 'sportsave',
      utm_medium: 'click',
      utm_campaign: 'offer_redirect'
    });

    const redirectUrl = new URL(offer.url);
    utmParams.forEach((value, key) => {
      redirectUrl.searchParams.set(key, value);
    });

    // Redirect to the merchant's website
    return NextResponse.redirect(redirectUrl.toString());

  } catch (error) {
    console.error('Error processing clickout:', error);
    return NextResponse.json(
      { error: 'Failed to process clickout' },
      { status: 500 }
    );
  }
}
