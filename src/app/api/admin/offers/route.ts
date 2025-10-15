import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Offer interface is defined in the main offers route

export async function PUT(request: NextRequest) {
  try {
    const { offers } = await request.json();

    if (!offers || !Array.isArray(offers)) {
      return NextResponse.json(
        { error: 'Invalid offers data' },
        { status: 400 }
      );
    }

    // Validate offer structure
    const requiredFields = ['id', 'title', 'brand', 'sport', 'store', 'url', 'base_price', 'final_price', 'verified_at'];
    
    for (const offer of offers) {
      for (const field of requiredFields) {
        if (!(field in offer)) {
          return NextResponse.json(
            { error: `Missing required field: ${field}` },
            { status: 400 }
          );
        }
      }
    }

    // Write to file
    const filePath = path.join(process.cwd(), 'data', 'offers.seed.json');
    const fileContent = JSON.stringify(offers, null, 2);
    
    fs.writeFileSync(filePath, fileContent, 'utf8');

    return NextResponse.json({
      message: 'Offers updated successfully',
      count: offers.length
    });

  } catch (error) {
    console.error('Error updating offers:', error);
    return NextResponse.json(
      { error: 'Failed to update offers' },
      { status: 500 }
    );
  }
}
