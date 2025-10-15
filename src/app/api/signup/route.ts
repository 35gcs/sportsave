import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address' },
        { status: 400 }
      );
    }

    // In a real app, you would save this email to a database
    // For now, we'll just log it and send a welcome email
    console.log('New signup:', email);

    // Send welcome email using Resend
    if (resend) {
      try {
        await resend.emails.send({
          from: 'SportSave <noreply@sportsave.com>',
          to: [email],
          subject: 'Welcome to SportSave! 🏆',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <div style="background: linear-gradient(135deg, #3b82f6, #1d4ed8); padding: 40px 20px; text-align: center; border-radius: 8px 8px 0 0;">
                <h1 style="color: white; margin: 0; font-size: 28px;">Welcome to SportSave!</h1>
                <p style="color: #bfdbfe; margin: 10px 0 0 0; font-size: 16px;">GoodRx for youth sports parents</p>
              </div>
              
              <div style="padding: 40px 20px; background: white;">
                <h2 style="color: #1f2937; margin: 0 0 20px 0;">Thanks for joining us!</h2>
                <p style="color: #6b7280; line-height: 1.6; margin: 0 0 20px 0;">
                  You're now part of our community of smart parents who save money on youth sports gear. 
                  We'll send you the best deals every week, verified and ready to use.
                </p>
                
                <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
                  <h3 style="color: #1f2937; margin: 0 0 15px 0;">What to expect:</h3>
                  <ul style="color: #6b7280; margin: 0; padding-left: 20px;">
                    <li>Weekly digest with the best deals</li>
                    <li>Verified coupons and discount codes</li>
                    <li>Exclusive offers from major retailers</li>
                    <li>Tips for saving on sports equipment</li>
                  </ul>
                </div>
                
                <div style="text-align: center; margin: 30px 0;">
                  <a href="${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/search" 
                     style="background: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; display: inline-block;">
                    Browse Current Deals
                  </a>
                </div>
                
                <p style="color: #9ca3af; font-size: 14px; margin: 30px 0 0 0; text-align: center;">
                  You can unsubscribe at any time by clicking the link at the bottom of our emails.
                </p>
              </div>
              
              <div style="background: #f9fafb; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; border-top: 1px solid #e5e7eb;">
                <p style="color: #6b7280; font-size: 14px; margin: 0;">
                  © 2024 SportSave. All rights reserved.
                </p>
              </div>
            </div>
          `,
        });
      } catch (emailError) {
        console.error('Failed to send welcome email:', emailError);
        // Don't fail the signup if email sending fails
      }
    }

    return NextResponse.json({
      message: 'Successfully signed up for weekly deals!',
      email: email
    });

  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { error: 'Failed to process signup. Please try again.' },
      { status: 500 }
    );
  }
}
