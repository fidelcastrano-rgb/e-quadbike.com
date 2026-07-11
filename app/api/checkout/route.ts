import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    
    // In a real application, you would process the payment here (e.g., Stripe, PayPal)
    // before sending out confirmation emails.

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const orderSummary = `
      Order Summary:
      Product: ${data.productName || 'Custom Order'}
      Price: £${data.productPrice || 0}
      Shipping Method: ${data.shippingMethod}
      Shipping Cost: £${data.shippingCost}
      Total: £${data.total}
      
      Customer Details:
      Name: ${data.firstName} ${data.lastName}
      Email: ${data.email}
      Phone: ${data.phone}
      
      Shipping Address:
      ${data.address}
      ${data.city}, ${data.postalCode}
      ${data.country}
      
      Payment Method: ${data.paymentMethod}
    `;

    // Only attempt to send emails if SMTP_USER is set
    if (process.env.SMTP_USER) {
      // Send to Admin
      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
        subject: 'New Order Received',
        text: `A new order has been placed.\n\n${orderSummary}`,
      });

      // Send to Customer
      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: data.email,
        subject: 'Order Confirmation - e-quadbike.co.uk',
        text: `Thank you for your order!\n\n${orderSummary}`,
      });
    } else {
      console.log("No SMTP_USER provided. Order simulated successfully.");
      console.log(orderSummary);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Checkout error:', error);
    return NextResponse.json({ error: 'Failed to process checkout' }, { status: 500 });
  }
}
