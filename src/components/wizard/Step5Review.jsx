import { useState } from 'react'
import { Edit2, CheckCircle, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

function SectionCard({ title, step, onEdit, children }) {
  return (
    <div className="rounded-lg border bg-white overflow-hidden">
      <div className="flex items-center justify-between border-b bg-gray-50 px-5 py-3">
        <h4 className="text-sm font-semibold text-gray-800">{title}</h4>
        <Button variant="ghost" size="sm" onClick={() => onEdit(step)} className="h-8 gap-1.5 text-[hsl(152,100%,32%)] hover:text-[hsl(152,100%,26%)]">
          <Edit2 className="h-3.5 w-3.5" />
          Edit
        </Button>
      </div>
      <div className="p-5 text-sm text-gray-700">{children}</div>
    </div>
  )
}

function Row({ label, value }) {
  if (!value && value !== 0) return null
  return (
    <div className="flex gap-2 py-1">
      <span className="w-44 shrink-0 text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</span>
      <span className="flex-1 text-gray-800">{value}</span>
    </div>
  )
}

export default function Step5Review({ data, plan, onEdit, onSubmit, isSubmitting, errors }) {
  const [agreed, setAgreed] = useState(false)
  const [confirmed, setConfirmed] = useState(false)

  const hours = data.operating_hours || []
  const openDays = hours.filter((h) => !h.closed)

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800">
        <strong>Please review your submission carefully.</strong> Once submitted, our team will begin working on your storefront.
      </div>

      {/* Plan summary */}
      <div className="rounded-lg border-2 border-[hsl(152,100%,32%)] bg-green-50 p-4">
        <p className="text-sm text-gray-600">Selected Plan</p>
        <p className="text-2xl font-bold text-[hsl(152,100%,32%)]">{plan}</p>
        <p className="text-sm text-gray-600">
          {plan === 'Lite' && '$500/mo · 3 pages'}
          {plan === 'Core' && '$800/mo · 5 pages'}
          {plan === 'Business' && '$1,200/mo · 8 pages'}
        </p>
      </div>

      {/* Step 1 — Business Info */}
      <SectionCard title="Business Information" step={1} onEdit={onEdit}>
        <Row label="Business Name" value={data.business_name} />
        <Row label="UEN" value={data.uen} />
        <Row label="Industry" value={data.industry} />
        <Row label="Address" value={data.address} />
        <Row label="Current Website" value={data.current_website} />
        <Separator className="my-3" />
        <Row label="Primary Contact" value={`${data.primary_contact_name} (${data.primary_contact_designation})`} />
        <Row label="Email" value={data.email} />
        <Row label="Phone" value={data.phone} />
        {data.alt_contact_name && (
          <>
            <Separator className="my-3" />
            <Row label="Alt. Contact" value={data.alt_contact_name} />
            <Row label="Alt. Phone" value={data.alt_contact_phone} />
            <Row label="Alt. Email" value={data.alt_contact_email} />
          </>
        )}
      </SectionCard>

      {/* Step 2 — Brand */}
      <SectionCard title="Brand Identity" step={2} onEdit={onEdit}>
        <Row label="Logo" value={data.logo_file?.name || data.logo_url || '—'} />
        <Row label="Custom Font" value={data.font_file?.name || data.font_url || '—'} />
        <Row label="Brand Guidelines" value={data.brand_guidelines_file?.name || data.brand_guidelines_url || '—'} />
        <Row label="Reference Website" value={data.reference_website} />
        <Row
          label="Colour Preferences"
          value={
            data.brand_colors.includes('Customise for me')
              ? 'Customise for me'
              : [
                  data.brand_colors.includes('Primary Colour') && `Primary: ${data.primary_color_hex || ''}`,
                  data.brand_colors.includes('Secondary Colour') && `Secondary: ${data.secondary_color_hex || ''}`,
                ].filter(Boolean).join(', ') || '—'
          }
        />
        {(data.brand_colors.includes('Primary Colour') || data.brand_colors.includes('Secondary Colour')) && (
          <div className="mt-2 flex gap-2">
            {data.brand_colors.includes('Primary Colour') && (
              <div className="flex items-center gap-1.5">
                <div className="h-6 w-6 rounded border" style={{ backgroundColor: data.primary_color_hex }} />
                <span className="text-xs font-mono">{data.primary_color_hex}</span>
              </div>
            )}
            {data.brand_colors.includes('Secondary Colour') && (
              <div className="flex items-center gap-1.5">
                <div className="h-6 w-6 rounded border" style={{ backgroundColor: data.secondary_color_hex }} />
                <span className="text-xs font-mono">{data.secondary_color_hex}</span>
              </div>
            )}
          </div>
        )}
        <Row label="Website Vibes" value={data.website_vibes.join(', ') || '—'} />
      </SectionCard>

      {/* Step 3 — Content */}
      <SectionCard title="Content" step={3} onEdit={onEdit}>
        <Row label="Hero Headline" value={data.hero_headline} />
        <Row label="Hero Subtext" value={data.hero_subtext} />
        <Row label="Tagline" value={data.tagline} />
        <Separator className="my-3" />
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">
          Products / Services ({data.products.length})
        </p>
        {data.products.length > 0 ? (
          <ul className="space-y-1">
            {data.products.map((p, i) => (
              <li key={i} className="text-sm">
                <span className="font-medium">{p.name}</span>
                {p.price && <span className="ml-2 text-gray-500">{p.price}</span>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400">None added</p>
        )}
        <Separator className="my-3" />
        <Row label="Gallery Images" value={`${(data.gallery_files || []).length} file(s) uploaded`} />
        <Separator className="my-3" />
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">
          Testimonials ({data.testimonials.length})
        </p>
        {data.testimonials.map((t, i) => (
          <div key={i} className="mb-1">
            <span className="font-medium">{t.name}</span>
            <span className="ml-1 text-gray-500">({t.role})</span>
            <span className="ml-1">{'★'.repeat(t.rating)}</span>
          </div>
        ))}
        <Separator className="my-3" />
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">Social Links</p>
        {['facebook', 'instagram', 'linkedin', 'tiktok'].map((s) =>
          data.social_links?.[s] ? <Row key={s} label={s.charAt(0).toUpperCase() + s.slice(1)} value={data.social_links[s]} /> : null
        )}
        <Separator className="my-3" />
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">Operating Hours</p>
        {openDays.length > 0 ? (
          openDays.map((h) => (
            <Row key={h.day} label={h.day} value={`${h.open} – ${h.close}`} />
          ))
        ) : (
          <p className="text-gray-400">Not specified</p>
        )}
      </SectionCard>

      {/* Step 4 — Features */}
      <SectionCard title="Features" step={4} onEdit={onEdit}>
        <Row
          label="Primary CTA"
          value={{ contact_form: 'Contact Form', whatsapp: 'WhatsApp', call_now: 'Call Now', book_appointment: 'Book Appointment' }[data.cta_type] || '—'}
        />
        <Row label="Pages Selected" value={(data.pages_selected || []).join(', ')} />
        <Row label="Contact Form Email" value={data.contact_email_integration ? `Yes — ${data.contact_email_address}` : 'No'} />
        <Row label="WhatsApp Widget" value={data.contact_whatsapp ? `Yes — ${data.contact_whatsapp_number}` : 'No'} />
        <Row label="Lead Delivery" value={data.feedback_channel} />
      </SectionCard>

      {/* Agreements */}
      <div className="space-y-4 rounded-lg border p-5">
        <h4 className="text-sm font-semibold text-gray-900">Agreements</h4>
        <div className="flex items-start gap-3">
          <Checkbox
            id="tos"
            checked={agreed}
            onCheckedChange={setAgreed}
            className="mt-0.5"
          />
          <Label htmlFor="tos" className="cursor-pointer text-sm text-gray-700 font-normal leading-relaxed">
            I agree to the{' '}
            <span className="font-medium text-[hsl(152,100%,32%)] underline cursor-pointer">Terms of Service</span>{' '}
            and authorise Digital Storefront Plan to proceed with my submission.
          </Label>
        </div>
        <div className="flex items-start gap-3">
          <Checkbox
            id="accuracy"
            checked={confirmed}
            onCheckedChange={setConfirmed}
            className="mt-0.5"
          />
          <Label htmlFor="accuracy" className="cursor-pointer text-sm text-gray-700 font-normal leading-relaxed">
            I confirm that all information provided above is accurate and complete.
          </Label>
        </div>
        {errors?.agreements && (
          <p className="text-xs text-red-500">{errors.agreements}</p>
        )}
      </div>

      {/* Submit */}
      <Button
        className="w-full h-12 text-base font-semibold"
        onClick={() => onSubmit({ agreed, confirmed })}
        disabled={isSubmitting || !agreed || !confirmed}
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Submitting…
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            Submit My Application
          </span>
        )}
      </Button>
    </div>
  )
}
