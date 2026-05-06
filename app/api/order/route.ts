import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function POST(req: NextRequest) {
  const { form, items, total } = await req.json();

  const itemRows = items
    .map(
      (item: { name: string; qty: number; price: string }) =>
        `<tr>
          <td style="padding:10px 12px;border-bottom:1px solid #f0e8ec;">${item.name}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #f0e8ec;text-align:center;">${item.qty}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #f0e8ec;text-align:right;">${item.price}</td>
        </tr>`
    )
    .join('');

  const html = `
    <div style="font-family:'Helvetica Neue',Arial,sans-serif;max-width:580px;margin:0 auto;color:#2C1A20;">
      <div style="background:#4B1528;padding:28px 32px;border-radius:12px 12px 0 0;">
        <h1 style="margin:0;color:#FAEEDA;font-size:22px;font-weight:400;letter-spacing:0.04em;">
          🌸 New Order — The Flora Bee
        </h1>
      </div>

      <div style="background:#fff;padding:28px 32px;border:1px solid #f0e8ec;border-top:none;">
        <h2 style="font-size:15px;font-weight:600;color:#4B1528;margin:0 0 16px;text-transform:uppercase;letter-spacing:0.08em;">
          Customer Details
        </h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:28px;">
          <tr><td style="padding:6px 0;color:#7A5060;width:140px;">Name</td><td style="padding:6px 0;font-weight:500;">${form.name}</td></tr>
          <tr><td style="padding:6px 0;color:#7A5060;">Email</td><td style="padding:6px 0;">${form.email}</td></tr>
          <tr><td style="padding:6px 0;color:#7A5060;">Phone</td><td style="padding:6px 0;">+92 ${form.phone}</td></tr>
          <tr><td style="padding:6px 0;color:#7A5060;">Address</td><td style="padding:6px 0;">${form.address}</td></tr>
          <tr><td style="padding:6px 0;color:#7A5060;">City</td><td style="padding:6px 0;">${form.city}</td></tr>
          ${form.notes ? `<tr><td style="padding:6px 0;color:#7A5060;vertical-align:top;">Notes</td><td style="padding:6px 0;">${form.notes}</td></tr>` : ''}
        </table>

        <h2 style="font-size:15px;font-weight:600;color:#4B1528;margin:0 0 12px;text-transform:uppercase;letter-spacing:0.08em;">
          Order Items
        </h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:20px;">
          <thead>
            <tr style="background:#FBEAF0;">
              <th style="padding:10px 12px;text-align:left;font-weight:600;color:#4B1528;border-radius:6px 0 0 0;">Item</th>
              <th style="padding:10px 12px;text-align:center;font-weight:600;color:#4B1528;">Qty</th>
              <th style="padding:10px 12px;text-align:right;font-weight:600;color:#4B1528;border-radius:0 6px 0 0;">Price</th>
            </tr>
          </thead>
          <tbody>${itemRows}</tbody>
        </table>

        <div style="display:flex;justify-content:space-between;padding:14px 12px;background:#FBEAF0;border-radius:8px;font-size:15px;font-weight:600;color:#4B1528;">
          <span>Total</span>
          <span>PKR ${Number(total).toLocaleString()}</span>
        </div>

        <div style="margin-top:24px;padding:14px 16px;background:#f5f9f6;border:1px solid #d4e8da;border-radius:8px;font-size:13px;color:#2D5C3F;">
          💳 Payment method: <strong>Cash on Delivery (COD)</strong>
        </div>
      </div>

      <div style="background:#f9f5f2;padding:16px 32px;border:1px solid #f0e8ec;border-top:none;border-radius:0 0 12px 12px;text-align:center;font-size:12px;color:#7A5060;">
        The Flora Bee · Artisan Floristry · Rawalpindi
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"The Flora Bee" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      subject: `New Order from ${form.name} — PKR ${Number(total).toLocaleString()}`,
      html,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Email error:', err);
    return NextResponse.json({ success: false, error: 'Failed to send email' }, { status: 500 });
  }
}
