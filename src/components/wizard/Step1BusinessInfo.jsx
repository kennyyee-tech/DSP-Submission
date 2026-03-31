import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const industries = [
  'Retail',
  'F&B',
  'Beauty & Wellness',
  'Healthcare',
  'Education',
  'Professional Services',
  'Technology',
  'Others',
]

function Field({ label, required, error, children }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium text-gray-700">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </Label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

export default function Step1BusinessInfo({ data, onChange, errors }) {
  const set = (key) => (e) => onChange({ ...data, [key]: e.target?.value ?? e })

  return (
    <div className="space-y-8">
      {/* Business Details */}
      <div>
        <h3 className="mb-4 text-base font-semibold text-gray-900">Business Details</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Business Name" required error={errors?.business_name}>
            <Input
              placeholder="e.g. Sunshine Bakery Pte Ltd"
              value={data.business_name}
              onChange={set('business_name')}
            />
          </Field>
          <Field label="Business Registration Number (UEN)" required error={errors?.uen}>
            <Input
              placeholder="e.g. 202312345A"
              value={data.uen}
              onChange={set('uen')}
            />
          </Field>
          <Field label="Industry" required error={errors?.industry}>
            <Select value={data.industry} onValueChange={set('industry')}>
              <SelectTrigger>
                <SelectValue placeholder="Select industry" />
              </SelectTrigger>
              <SelectContent>
                {industries.map((ind) => (
                  <SelectItem key={ind} value={ind}>
                    {ind}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field label="Current Website (if any)">
            <Input
              placeholder="https://yourwebsite.com"
              value={data.current_website}
              onChange={set('current_website')}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Business Address" required error={errors?.address}>
              <Input
                placeholder="e.g. 123 Orchard Road, #01-01, Singapore 238867"
                value={data.address}
                onChange={set('address')}
              />
            </Field>
          </div>
        </div>
      </div>

      {/* Primary Contact */}
      <div>
        <h3 className="mb-4 text-base font-semibold text-gray-900">Primary Contact Person</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full Name" required error={errors?.primary_contact_name}>
            <Input
              placeholder="e.g. Jane Tan"
              value={data.primary_contact_name}
              onChange={set('primary_contact_name')}
            />
          </Field>
          <Field label="Designation" required error={errors?.primary_contact_designation}>
            <Input
              placeholder="e.g. Marketing Manager"
              value={data.primary_contact_designation}
              onChange={set('primary_contact_designation')}
            />
          </Field>
          <Field label="Email Address" required error={errors?.email}>
            <Input
              type="email"
              placeholder="jane@example.com"
              value={data.email}
              onChange={set('email')}
            />
          </Field>
          <Field label="Contact Number" required error={errors?.phone}>
            <Input
              type="tel"
              placeholder="+65 9123 4567"
              value={data.phone}
              onChange={set('phone')}
            />
          </Field>
        </div>
      </div>

      {/* Alternative Contact */}
      <div>
        <h3 className="mb-1 text-base font-semibold text-gray-900">Alternative Contact</h3>
        <p className="mb-4 text-sm text-gray-500">Optional — in case we cannot reach the primary contact.</p>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Full Name">
            <Input
              placeholder="e.g. John Lim"
              value={data.alt_contact_name}
              onChange={set('alt_contact_name')}
            />
          </Field>
          <Field label="Phone">
            <Input
              type="tel"
              placeholder="+65 9000 0000"
              value={data.alt_contact_phone}
              onChange={set('alt_contact_phone')}
            />
          </Field>
          <Field label="Email">
            <Input
              type="email"
              placeholder="john@example.com"
              value={data.alt_contact_email}
              onChange={set('alt_contact_email')}
            />
          </Field>
        </div>
      </div>
    </div>
  )
}
