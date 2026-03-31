import { useRef } from 'react'
import { Plus, Trash2, Star, Upload, X, Instagram, Facebook, Linkedin } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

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

function StarRating({ value, onChange }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          className="focus:outline-none"
        >
          <Star
            className={`h-5 w-5 transition-colors ${
              n <= value ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        </button>
      ))}
    </div>
  )
}

export default function Step3Content({ data, onChange, errors }) {
  const galleryRef = useRef()

  const setField = (key) => (e) => onChange({ ...data, [key]: e.target?.value ?? e })

  // Products
  const addProduct = () =>
    onChange({ ...data, products: [...data.products, { name: '', description: '', price: '' }] })
  const updateProduct = (idx, key, val) => {
    const updated = data.products.map((p, i) => (i === idx ? { ...p, [key]: val } : p))
    onChange({ ...data, products: updated })
  }
  const removeProduct = (idx) =>
    onChange({ ...data, products: data.products.filter((_, i) => i !== idx) })

  // Testimonials
  const addTestimonial = () =>
    onChange({ ...data, testimonials: [...data.testimonials, { name: '', role: '', quote: '', rating: 5 }] })
  const updateTestimonial = (idx, key, val) => {
    const updated = data.testimonials.map((t, i) => (i === idx ? { ...t, [key]: val } : t))
    onChange({ ...data, testimonials: updated })
  }
  const removeTestimonial = (idx) =>
    onChange({ ...data, testimonials: data.testimonials.filter((_, i) => i !== idx) })

  // Gallery
  const addGalleryFiles = (files) => {
    const newFiles = Array.from(files)
    onChange({ ...data, gallery_files: [...(data.gallery_files || []), ...newFiles] })
  }
  const removeGalleryFile = (idx) => {
    const updated = (data.gallery_files || []).filter((_, i) => i !== idx)
    onChange({ ...data, gallery_files: updated })
  }

  // Operating hours
  const toggleDayClosed = (day) => {
    const current = data.operating_hours.find((h) => h.day === day) || { day, open: '09:00', close: '18:00', closed: false }
    const updated = data.operating_hours.map((h) => h.day === day ? { ...h, closed: !h.closed } : h)
    if (!data.operating_hours.find((h) => h.day === day)) {
      onChange({ ...data, operating_hours: [...data.operating_hours, { ...current, closed: true }] })
    } else {
      onChange({ ...data, operating_hours: updated })
    }
  }
  const updateHours = (day, key, val) => {
    const existing = data.operating_hours.find((h) => h.day === day)
    if (existing) {
      onChange({ ...data, operating_hours: data.operating_hours.map((h) => h.day === day ? { ...h, [key]: val } : h) })
    } else {
      onChange({ ...data, operating_hours: [...data.operating_hours, { day, open: '09:00', close: '18:00', closed: false, [key]: val }] })
    }
  }
  const getHours = (day) => data.operating_hours.find((h) => h.day === day) || { day, open: '09:00', close: '18:00', closed: false }

  const setSocial = (key) => (e) =>
    onChange({ ...data, social_links: { ...data.social_links, [key]: e.target.value } })

  return (
    <div className="space-y-8">
      {/* Hero Copy */}
      <div>
        <h3 className="mb-4 text-base font-semibold text-gray-900">Hero Section Copy</h3>
        <div className="space-y-4">
          <Field label="Hero Headline" required error={errors?.hero_headline}>
            <Input
              placeholder="e.g. Fresh Bakes, Delivered to Your Door"
              value={data.hero_headline}
              onChange={setField('hero_headline')}
            />
          </Field>
          <Field label="Hero Subtext">
            <Textarea
              placeholder="e.g. Artisan breads and pastries made fresh every morning."
              value={data.hero_subtext}
              onChange={setField('hero_subtext')}
            />
          </Field>
          <Field label="Tagline">
            <Input
              placeholder="e.g. Baked with love since 2010"
              value={data.tagline}
              onChange={setField('tagline')}
            />
          </Field>
        </div>
      </div>

      {/* Products / Services */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-gray-900">Products / Services</h3>
            <p className="text-sm text-gray-500">Add what you sell or offer.</p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={addProduct}>
            <Plus className="mr-1.5 h-4 w-4" />
            Add Item
          </Button>
        </div>
        <div className="space-y-3">
          {data.products.map((product, idx) => (
            <div key={idx} className="rounded-lg border p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Item {idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeProduct(idx)}
                  className="rounded p-1 hover:bg-gray-100"
                >
                  <Trash2 className="h-4 w-4 text-gray-400" />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="sm:col-span-1">
                  <Label className="text-xs text-gray-500">Name</Label>
                  <Input
                    className="mt-1"
                    placeholder="Product name"
                    value={product.name}
                    onChange={(e) => updateProduct(idx, 'name', e.target.value)}
                  />
                </div>
                <div>
                  <Label className="text-xs text-gray-500">Price</Label>
                  <Input
                    className="mt-1"
                    placeholder="e.g. $12.90"
                    value={product.price}
                    onChange={(e) => updateProduct(idx, 'price', e.target.value)}
                  />
                </div>
                <div className="sm:col-span-3">
                  <Label className="text-xs text-gray-500">Description</Label>
                  <Textarea
                    className="mt-1"
                    placeholder="Brief description..."
                    rows={2}
                    value={product.description}
                    onChange={(e) => updateProduct(idx, 'description', e.target.value)}
                  />
                </div>
              </div>
            </div>
          ))}
          {data.products.length === 0 && (
            <p className="rounded-lg border-2 border-dashed border-gray-200 py-8 text-center text-sm text-gray-400">
              No items added yet. Click "Add Item" to get started.
            </p>
          )}
        </div>
      </div>

      {/* Gallery */}
      <div>
        <h3 className="mb-1 text-base font-semibold text-gray-900">Gallery Images</h3>
        <p className="mb-4 text-sm text-gray-500">Upload images for your gallery section.</p>
        <div
          className="cursor-pointer rounded-lg border-2 border-dashed border-gray-300 p-6 text-center hover:bg-gray-50 transition-colors"
          onClick={() => galleryRef.current.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); addGalleryFiles(e.dataTransfer.files) }}
        >
          <Upload className="mx-auto mb-2 h-8 w-8 text-gray-400" />
          <p className="text-sm font-medium text-gray-600">Click or drag images here</p>
          <p className="text-xs text-gray-400">PNG, JPG up to 10MB each</p>
          <input
            ref={galleryRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => addGalleryFiles(e.target.files)}
          />
        </div>
        {(data.gallery_files || []).length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {(data.gallery_files || []).map((file, idx) => (
              <div key={idx} className="flex items-center gap-1.5 rounded-full border bg-gray-50 px-3 py-1.5 text-xs">
                <span className="max-w-[120px] truncate">{file.name}</span>
                <button type="button" onClick={() => removeGalleryFile(idx)}>
                  <X className="h-3.5 w-3.5 text-gray-400 hover:text-gray-600" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Testimonials */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-gray-900">Testimonials</h3>
            <p className="text-sm text-gray-500">Add customer reviews.</p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={addTestimonial}>
            <Plus className="mr-1.5 h-4 w-4" />
            Add Testimonial
          </Button>
        </div>
        <div className="space-y-3">
          {data.testimonials.map((t, idx) => (
            <div key={idx} className="rounded-lg border p-4 space-y-3">
              <div className="flex items-center justify-between">
                <StarRating value={t.rating} onChange={(v) => updateTestimonial(idx, 'rating', v)} />
                <button type="button" onClick={() => removeTestimonial(idx)} className="rounded p-1 hover:bg-gray-100">
                  <Trash2 className="h-4 w-4 text-gray-400" />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label className="text-xs text-gray-500">Customer Name</Label>
                  <Input className="mt-1" placeholder="e.g. Alice Chen" value={t.name} onChange={(e) => updateTestimonial(idx, 'name', e.target.value)} />
                </div>
                <div>
                  <Label className="text-xs text-gray-500">Role / Company</Label>
                  <Input className="mt-1" placeholder="e.g. Regular Customer" value={t.role} onChange={(e) => updateTestimonial(idx, 'role', e.target.value)} />
                </div>
                <div className="sm:col-span-2">
                  <Label className="text-xs text-gray-500">Quote</Label>
                  <Textarea className="mt-1" placeholder="What they said..." rows={2} value={t.quote} onChange={(e) => updateTestimonial(idx, 'quote', e.target.value)} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Social Links */}
      <div>
        <h3 className="mb-4 text-base font-semibold text-gray-900">Social Media Links</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label className="flex items-center gap-1.5 text-sm font-medium text-gray-700">
              <Facebook className="h-4 w-4 text-blue-600" /> Facebook
            </Label>
            <Input placeholder="https://facebook.com/yourpage" value={data.social_links?.facebook || ''} onChange={setSocial('facebook')} />
          </div>
          <div className="space-y-1.5">
            <Label className="flex items-center gap-1.5 text-sm font-medium text-gray-700">
              <Instagram className="h-4 w-4 text-pink-500" /> Instagram
            </Label>
            <Input placeholder="https://instagram.com/yourhandle" value={data.social_links?.instagram || ''} onChange={setSocial('instagram')} />
          </div>
          <div className="space-y-1.5">
            <Label className="flex items-center gap-1.5 text-sm font-medium text-gray-700">
              <Linkedin className="h-4 w-4 text-blue-700" /> LinkedIn
            </Label>
            <Input placeholder="https://linkedin.com/company/yourco" value={data.social_links?.linkedin || ''} onChange={setSocial('linkedin')} />
          </div>
          <div className="space-y-1.5">
            <Label className="flex items-center gap-1.5 text-sm font-medium text-gray-700">
              <span className="text-base">🎵</span> TikTok
            </Label>
            <Input placeholder="https://tiktok.com/@yourhandle" value={data.social_links?.tiktok || ''} onChange={setSocial('tiktok')} />
          </div>
        </div>
      </div>

      {/* Operating Hours */}
      <div>
        <h3 className="mb-4 text-base font-semibold text-gray-900">Operating Hours</h3>
        <div className="space-y-2">
          {days.map((day) => {
            const h = getHours(day)
            return (
              <div key={day} className="grid grid-cols-[130px_1fr] gap-3 items-center">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id={`closed-${day}`}
                    checked={!h.closed}
                    onChange={() => toggleDayClosed(day)}
                    className="h-4 w-4 accent-[hsl(152,100%,32%)]"
                  />
                  <label htmlFor={`closed-${day}`} className="text-sm font-medium text-gray-700 cursor-pointer">
                    {day}
                  </label>
                </div>
                {h.closed ? (
                  <span className="text-sm text-gray-400 italic">Closed</span>
                ) : (
                  <div className="flex items-center gap-2">
                    <Input
                      type="time"
                      value={h.open}
                      onChange={(e) => updateHours(day, 'open', e.target.value)}
                      className="w-32"
                    />
                    <span className="text-gray-400 text-sm">to</span>
                    <Input
                      type="time"
                      value={h.close}
                      onChange={(e) => updateHours(day, 'close', e.target.value)}
                      className="w-32"
                    />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
