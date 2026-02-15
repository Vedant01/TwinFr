/**
 * TwinFr Payment Module
 * Razorpay integration for $5 pay-per-use
 * 
 * TODO: Complete setup after Razorpay account creation
 */

// Razorpay configuration - UPDATE THESE AFTER ACCOUNT SETUP
const RAZORPAY_CONFIG = {
    key_id: 'YOUR_RAZORPAY_KEY_ID', // TODO: Add your key
    amount: 42000, // ₹420 in paise (≈ $5)
    currency: 'INR',
    name: 'TwinFr',
    description: 'Voice DNA Generation',
    theme: {
        color: '#1A1A1A'
    }
};

/**
 * Check if Razorpay is configured
 */
export function isPaymentConfigured() {
    return RAZORPAY_CONFIG.key_id !== 'YOUR_RAZORPAY_KEY_ID';
}

/**
 * Initialize Razorpay payment
 * @param {Object} options - Payment options
 * @param {Function} onSuccess - Success callback
 * @param {Function} onFailure - Failure callback
 */
export function initiatePayment(options = {}, onSuccess, onFailure) {
    // Check if Razorpay is loaded
    if (typeof Razorpay === 'undefined') {
        console.warn('Razorpay SDK not loaded. Loading now...');
        loadRazorpaySDK().then(() => {
            createPayment(options, onSuccess, onFailure);
        }).catch(onFailure);
        return;
    }

    createPayment(options, onSuccess, onFailure);
}

/**
 * Load Razorpay SDK dynamically
 */
function loadRazorpaySDK() {
    return new Promise((resolve, reject) => {
        if (typeof Razorpay !== 'undefined') {
            resolve();
            return;
        }

        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = resolve;
        script.onerror = () => reject(new Error('Failed to load Razorpay SDK'));
        document.head.appendChild(script);
    });
}

/**
 * Create and open Razorpay payment
 */
function createPayment(options, onSuccess, onFailure) {
    const paymentOptions = {
        key: RAZORPAY_CONFIG.key_id,
        amount: RAZORPAY_CONFIG.amount,
        currency: RAZORPAY_CONFIG.currency,
        name: RAZORPAY_CONFIG.name,
        description: RAZORPAY_CONFIG.description,
        image: '/favicon.svg',
        handler: function (response) {
            // Payment successful
            console.log('Payment successful:', response);
            if (onSuccess) {
                onSuccess({
                    paymentId: response.razorpay_payment_id,
                    orderId: response.razorpay_order_id,
                    signature: response.razorpay_signature
                });
            }
        },
        prefill: {
            name: options.userName || '',
            email: options.email || ''
        },
        theme: RAZORPAY_CONFIG.theme,
        modal: {
            ondismiss: function () {
                if (onFailure) {
                    onFailure(new Error('Payment cancelled by user'));
                }
            }
        }
    };

    try {
        const rzp = new Razorpay(paymentOptions);
        rzp.on('payment.failed', function (response) {
            console.error('Payment failed:', response.error);
            if (onFailure) {
                onFailure(new Error(response.error.description || 'Payment failed'));
            }
        });
        rzp.open();
    } catch (error) {
        console.error('Razorpay error:', error);
        if (onFailure) {
            onFailure(error);
        }
    }
}

/**
 * Verify payment with backend (TODO: Implement after backend setup)
 */
export async function verifyPayment(paymentData) {
    // TODO: Call your Vercel serverless function to verify the payment
    // For now, we'll trust the client (NOT SECURE - implement backend verification)

    console.warn('Payment verification not implemented. Using client-side trust (not secure).');

    // In production, this should call:
    // const response = await fetch('/api/verify-payment', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(paymentData)
    // });
    // return response.json();

    return { verified: true, temporary: true };
}

/**
 * Development mode: Skip payment (REMOVE IN PRODUCTION)
 */
export function devModeBypass() {
    console.warn('⚠️ DEV MODE: Payment bypassed. Remove in production!');
    return true;
}
