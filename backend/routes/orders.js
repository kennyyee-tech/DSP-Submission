const express = require('express')
const router = express.Router()
const { v4: uuidv4 } = require('uuid')
const db = require('../db')
const nodemailer = require('nodemailer')

function generateOrderId() {
  const rand = Math.floor(100000 + Math.random() * 900000)
  return `DSP-${rand}`
}

function getTransporter() {
  // Use SMTP env vars if provided, otherwise use Ethereal (test) transport
  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })
  }

  // Fallback: log email to console (no real sending)
  return {
    sendMail: async (options) => {
      console.log('\n📧 [EMAIL] Would send:')
      console.log('  To:', options.to)
      console.log('  Subject:', options.subject)
      console.log('  Preview: (email sending not configured — set SMTP_* env vars)')
      return { messageId: 'preview-only' }
    },
  }
}

async function sendConfirmationEmail(order) {
  const transporter = getTransporter()

  const planPrices = { Lite: '$500/mo', Core: '$800/mo', Business: '$1,200/mo' }
  const price = planPrices[order.plan] || ''

  const html = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"><title>DSP Order Confirmation</title></head>
    <body style="font-family: Inter, sans-serif; background: #f9fafb; margin: 0; padding: 32px;">
      <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
        <!-- Header -->
        <div style="background: hsl(152,100%,32%); padding: 32px; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 24px; font-weight: 700;">Digital Storefront Plan</h1>
          <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0; font-size: 14px;">Application Confirmation</p>
        </div>

        <!-- Body -->
        <div style="padding: 32px;">
          <p style="color: #374151; font-size: 16px;">Hi <strong>${order.primary_contact_name}</strong>,</p>
          <p style="color: #6b7280; line-height: 1.6;">
            Thank you for submitting your Digital Storefront Plan application! We've received your request and our team will begin reviewing it shortly.
          </p>

          <!-- Order details -->
          <div style="background: #f0fdf4; border: 2px solid hsl(152,100%,32%); border-radius: 8px; padding: 20px; margin: 24px 0;">
            <h3 style="color: #111827; margin: 0 0 16px; font-size: 15px;">Order Details</h3>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="color: #6b7280; padding: 4px 0; width: 160px;">Order ID</td><td style="font-weight: 600; font-family: monospace; color: #111827;">${order.order_id}</td></tr>
              <tr><td style="color: #6b7280; padding: 4px 0;">Plan</td><td style="font-weight: 600; color: #111827;">${order.plan} — ${price}</td></tr>
              <tr><td style="color: #6b7280; padding: 4px 0;">Business</td><td style="color: #111827;">${order.business_name}</td></tr>
              <tr><td style="color: #6b7280; padding: 4px 0;">Status</td><td><span style="background: #fef3c7; color: #92400e; padding: 2px 8px; border-radius: 12px; font-size: 12px; font-weight: 600;">Pending Review</span></td></tr>
            </table>
          </div>

          <h3 style="color: #111827; font-size: 15px; margin-bottom: 12px;">What happens next?</h3>
          <ol style="color: #6b7280; line-height: 1.8; padding-left: 20px;">
            <li>Our team will review your submission within 1 business day.</li>
            <li>A dedicated account manager will reach out to confirm details.</li>
            <li>Your storefront will be built and delivered within 48 working hours.</li>
          </ol>

          <p style="color: #6b7280; margin-top: 24px; line-height: 1.6;">
            If you have any questions, please reply to this email or contact us at
            <a href="mailto:support@dsp.sg" style="color: hsl(152,100%,32%);">support@dsp.sg</a>.
          </p>

          <p style="color: #374151; margin-top: 24px;">
            Best regards,<br>
            <strong>The DSP Team</strong>
          </p>
        </div>

        <!-- Footer -->
        <div style="background: #f9fafb; border-top: 1px solid #e5e7eb; padding: 16px 32px; text-align: center;">
          <p style="color: #9ca3af; font-size: 12px; margin: 0;">© 2024 Digital Storefront Plan. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || '"DSP Team" <noreply@dsp.sg>',
    to: order.email,
    subject: `[DSP] Order Confirmation — ${order.order_id}`,
    html,
  })
}

// POST /api/orders
router.post('/', async (req, res) => {
  try {
    const body = req.body
    const orderId = generateOrderId()

    // JSON-stringify array/object fields
    const serialize = (val) => {
      if (val === undefined || val === null) return null
      if (typeof val === 'object') return JSON.stringify(val)
      return val
    }

    const stmt = db.prepare(`
      INSERT INTO dsp_orders (
        order_id, business_name, uen, industry, address, current_website,
        reference_website, primary_contact_name, primary_contact_designation,
        email, phone, alt_contact_name, alt_contact_phone, alt_contact_email,
        plan, logo_url, font_url, brand_guidelines_url,
        brand_colors, primary_color_hex, secondary_color_hex, website_vibes,
        hero_headline, hero_subtext, tagline,
        products, gallery_images, testimonials, social_links, operating_hours,
        cta_type, pages_selected,
        contact_email_integration, contact_email_address,
        contact_whatsapp, contact_whatsapp_number,
        feedback_channel, status
      ) VALUES (
        ?, ?, ?, ?, ?, ?,
        ?, ?, ?,
        ?, ?, ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?, ?,
        ?, ?, ?, ?, ?,
        ?, ?,
        ?, ?,
        ?, ?,
        ?, ?
      )
    `)

    stmt.run(
      orderId,
      body.business_name, body.uen, body.industry, body.address, body.current_website,
      body.reference_website, body.primary_contact_name, body.primary_contact_designation,
      body.email, body.phone, body.alt_contact_name, body.alt_contact_phone, body.alt_contact_email,
      body.plan || 'Core',
      body.logo_url, body.font_url, body.brand_guidelines_url,
      serialize(body.brand_colors), body.primary_color_hex, body.secondary_color_hex, serialize(body.website_vibes),
      body.hero_headline, body.hero_subtext, body.tagline,
      serialize(body.products), serialize(body.gallery_images), serialize(body.testimonials),
      serialize(body.social_links), serialize(body.operating_hours),
      body.cta_type, serialize(body.pages_selected),
      body.contact_email_integration ? 1 : 0, body.contact_email_address,
      body.contact_whatsapp ? 1 : 0, body.contact_whatsapp_number,
      body.feedback_channel, 'pending'
    )

    // Send confirmation email (non-blocking)
    sendConfirmationEmail({ ...body, order_id: orderId }).catch((err) =>
      console.error('Email send error:', err.message)
    )

    return res.status(201).json({
      success: true,
      orderId,
      message: 'Order created successfully',
    })
  } catch (err) {
    console.error('Create order error:', err)
    return res.status(500).json({ success: false, message: 'Failed to create order' })
  }
})

// GET /api/orders — list all (basic admin view)
router.get('/', (req, res) => {
  const rows = db.prepare('SELECT * FROM dsp_orders ORDER BY created_at DESC').all()
  return res.json(rows)
})

// GET /api/orders/:id
router.get('/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM dsp_orders WHERE order_id = ?').get(req.params.id)
  if (!row) return res.status(404).json({ message: 'Order not found' })
  return res.json(row)
})

module.exports = router
