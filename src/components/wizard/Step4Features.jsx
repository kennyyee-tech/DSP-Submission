import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'
import { Lock } from 'lucide-react'

const ctaOptions = [
  { value: 'contact_form', label: 'Contact Form', desc: 'Visitors fill in a form to reach you.' },
  { value: 'whatsapp', label: 'WhatsApp', desc: 'Direct message link to your WhatsApp.' },
  { value: 'call_now', label: 'Call Now', desc: 'Tap-to-call button for mobile visitors.' },
  { value: 'book_appointment', label: 'Book Appointment', desc: 'Appointment booking integration.' },
]

const pageOptions = [
  { value: 'Home', label: 'Home', always: true },
  { value: 'About Us', label: 'About Us' },
  { value: 'Products/Services', label: 'Products / Services' },
  { value: 'Gallery', label: 'Gallery' },
  { value: 'Testimonials', label: 'Testimonials' },
  { value: 'Contact', label: 'Contact' },
  { value: 'Blog', label: 'Blog' },
  { value: 'FAQ', label: 'FAQ' },
]

const planLimits = { Lite: 3, Core: 5, Business: 8 }

export default function Step4Features({ data, onChange, errors, plan }) {
  const limit = planLimits[plan] || 8
  const set = (key) => (val) => onChange({ ...data, [key]: val })

  const togglePage = (page) => {
    if (page === 'Home') return
    const selected = data.pages_selected || ['Home']
    if (selected.includes(page)) {
      onChange({ ...data, pages_selected: selected.filter((p) => p !== page) })
    } else {
      if (selected.length >= limit) return
      onChange({ ...data, pages_selected: [...selected, page] })
    }
  }

  const pages = data.pages_selected || ['Home']

  return (
    <div className="space-y-8">
      {/* Primary CTA */}
      <div>
        <h3 className="mb-1 text-base font-semibold text-gray-900">Primary Call-to-Action</h3>
        <p className="mb-4 text-sm text-gray-500">Choose the main action you want visitors to take.</p>
        <RadioGroup
          value={data.cta_type}
          onValueChange={set('cta_type')}
          className="grid gap-3 sm:grid-cols-2"
        >
          {ctaOptions.map((opt) => (
            <label
              key={opt.value}
              htmlFor={`cta-${opt.value}`}
              className={cn(
                'flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors hover:bg-gray-50',
                data.cta_type === opt.value && 'border-[hsl(152,100%,32%)] bg-green-50'
              )}
            >
              <RadioGroupItem value={opt.value} id={`cta-${opt.value}`} className="mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">{opt.label}</p>
                <p className="text-xs text-gray-500">{opt.desc}</p>
              </div>
            </label>
          ))}
        </RadioGroup>
        {errors?.cta_type && <p className="mt-1 text-xs text-red-500">{errors.cta_type}</p>}
      </div>

      {/* Pages */}
      <div>
        <div className="mb-1 flex items-center justify-between">
          <h3 className="text-base font-semibold text-gray-900">Pages to Include</h3>
          <span className="text-sm font-medium text-[hsl(152,100%,32%)]">
            {pages.length} / {limit} selected
          </span>
        </div>
        <p className="mb-4 text-sm text-gray-500">
          Your <strong>{plan}</strong> plan includes up to {limit} pages. Home is always included.
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {pageOptions.map((page) => {
            const isSelected = pages.includes(page.value)
            const isDisabled = !isSelected && pages.length >= limit && !page.always
            return (
              <label
                key={page.value}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-colors',
                  isSelected ? 'border-[hsl(152,100%,32%)] bg-green-50' : 'hover:bg-gray-50',
                  (isDisabled || page.always) && isDisabled ? 'cursor-not-allowed opacity-50' : '',
                  page.always && 'cursor-default'
                )}
                onClick={() => !page.always && !isDisabled ? togglePage(page.value) : null}
              >
                <Checkbox
                  checked={isSelected}
                  disabled={page.always || isDisabled}
                  onCheckedChange={() => togglePage(page.value)}
                />
                <span className="text-sm font-medium text-gray-700">{page.label}</span>
                {page.always && (
                  <span className="ml-auto flex items-center gap-1 text-xs text-[hsl(152,100%,32%)]">
                    <Lock className="h-3 w-3" /> Always included
                  </span>
                )}
                {isDisabled && !page.always && (
                  <Lock className="ml-auto h-3.5 w-3.5 text-gray-400" />
                )}
              </label>
            )
          })}
        </div>
        {errors?.pages_selected && <p className="mt-1 text-xs text-red-500">{errors.pages_selected}</p>}
      </div>

      {/* Integrations */}
      <div>
        <h3 className="mb-4 text-base font-semibold text-gray-900">Integrations</h3>
        <div className="space-y-4">
          {/* Contact Form Email */}
          <div className="rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Contact Form Email Integration</p>
                <p className="text-xs text-gray-500">Forward form submissions to your email.</p>
              </div>
              <Switch
                checked={data.contact_email_integration}
                onCheckedChange={set('contact_email_integration')}
              />
            </div>
            {data.contact_email_integration && (
              <div className="mt-3">
                <Label className="mb-1.5 block text-xs font-medium text-gray-600">
                  Email to receive submissions
                </Label>
                <Input
                  type="email"
                  placeholder="submissions@yourbusiness.com"
                  value={data.contact_email_address}
                  onChange={(e) => onChange({ ...data, contact_email_address: e.target.value })}
                />
              </div>
            )}
          </div>

          {/* WhatsApp Widget */}
          <div className="rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">WhatsApp Chat Widget</p>
                <p className="text-xs text-gray-500">Floating WhatsApp button on every page.</p>
              </div>
              <Switch
                checked={data.contact_whatsapp}
                onCheckedChange={set('contact_whatsapp')}
              />
            </div>
            {data.contact_whatsapp && (
              <div className="mt-3">
                <Label className="mb-1.5 block text-xs font-medium text-gray-600">
                  WhatsApp Number
                </Label>
                <Input
                  type="tel"
                  placeholder="+65 9123 4567"
                  value={data.contact_whatsapp_number}
                  onChange={(e) => onChange({ ...data, contact_whatsapp_number: e.target.value })}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lead Delivery Channel */}
      <div>
        <h3 className="mb-1 text-base font-semibold text-gray-900">Lead Delivery Channel</h3>
        <p className="mb-4 text-sm text-gray-500">How would you like to receive new leads?</p>
        <RadioGroup
          value={data.feedback_channel}
          onValueChange={set('feedback_channel')}
          className="flex flex-wrap gap-3"
        >
          {['Email', 'WhatsApp', 'Both'].map((opt) => (
            <label
              key={opt}
              htmlFor={`lead-${opt}`}
              className={cn(
                'flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all',
                data.feedback_channel === opt
                  ? 'border-[hsl(152,100%,32%)] bg-[hsl(152,100%,32%)] text-white'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
              )}
            >
              <RadioGroupItem value={opt} id={`lead-${opt}`} className="sr-only" />
              {opt}
            </label>
          ))}
        </RadioGroup>
        {errors?.feedback_channel && <p className="mt-1 text-xs text-red-500">{errors.feedback_channel}</p>}
      </div>
    </div>
  )
}
