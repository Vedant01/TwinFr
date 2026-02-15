/**
 * TwinFr - Verify Payment Endpoint
 * Vercel Serverless Function
 * 
 * This validates Razorpay payment signatures before allowing Voice DNA generation.
 * 
 * SETUP REQUIRED:
 * 1. Add RAZORPAY_KEY_SECRET to Vercel environment variables
 * 2. Add RAZORPAY_KEY_ID to Vercel environment variables
 */

import crypto from 'crypto';

export default async function handler(req, res) {
    // Only allow POST
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = req.body;

        // Validate required fields
        if (!razorpay_payment_id || !razorpay_signature) {
            return res.status(400).json({ error: 'Missing payment data' });
        }

        // Get secret from environment
        const secret = process.env.RAZORPAY_KEY_SECRET;

        if (!secret) {
            console.error('RAZORPAY_KEY_SECRET not configured');
            return res.status(500).json({ error: 'Payment verification not configured' });
        }

        // Verify signature
        // Razorpay signature = HMAC_SHA256(order_id + "|" + payment_id, secret)
        const body = razorpay_order_id + '|' + razorpay_payment_id;
        const expectedSignature = crypto
            .createHmac('sha256', secret)
            .update(body)
            .digest('hex');

        const isValid = expectedSignature === razorpay_signature;

        if (isValid) {
            // Generate a session token for this payment
            const sessionToken = crypto.randomBytes(32).toString('hex');

            return res.status(200).json({
                verified: true,
                sessionToken,
                paymentId: razorpay_payment_id
            });
        } else {
            return res.status(400).json({
                verified: false,
                error: 'Invalid payment signature'
            });
        }

    } catch (error) {
        console.error('Payment verification error:', error);
        return res.status(500).json({ error: 'Verification failed' });
    }
}
