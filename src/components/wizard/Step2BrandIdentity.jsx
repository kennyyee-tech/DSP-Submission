import { useState, useRef } from 'react'
import { Upload, X, FileText, Image } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

const vibeOptions = [
  'Clean and minimal',
  'Friendly and welcoming',
  'Corporate and professional',
  'Bold and creative',
  'Calm and wellness-driven',
]

function FileUploadField({ label, required, accept, helpText, value, onChange, error, icon: Icon = Upload }) {
  const inputRef = useRef()

  const handleDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) onChange(file)
  }

  const clear = (e) => {
    e.stopPropagation()
    onChange(null)
    inputRef.current.value = ''
  }

  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium text-gray-700">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </Label>
      <div
        className={cn(
          'relative flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-6 transition-colors hover:bg-gray-50',
          value ? 'border-[hsl(152,100%,32%)] bg-green-50' : 'border-gray-300',
          error && 'border-red-400'
        )}
        onClick={() => inputRef.current.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
      >
        {value ? (
          <div className="flex items-center gap-3 text-sm text-gray-700">
            <Icon className="h-6 w-6 text-[hsl(152,100%,32%)]" />
            <span className="max-w-[200px] truncate font-medium">{value.name ?? value}</span>
            <button
              type="button"
              onClick={clear}
              className="rounded-full p-0.5 hover:bg-gray-200"
            >
              <X className="h-4 w-4 text-gray-500" />
            </button>
          </div>
        ) : (
          <>
            <Upload className="mb-2 h-8 w-8 text-gray-400" />
            <p className="text-sm font-medium text-gray-600">
              Click to upload or drag & drop
            </p>
            {helpText && <p className="mt-1 text-xs text-gray-400">{helpText}</p>}
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => onChange(e.target.files[0] || null)}
        />
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

export default function Step2BrandIdentity({ data, onChange, errors }) {
  const set = (key) => (val) => onChange({ ...data, [key]: val })

  const toggleColor = (type) => {
    const newColors = data.brand_colors.includes(type)
      ? data.brand_colors.filter((c) => c !== type)
      : [...data.brand_colors.filter((c) => c !== 'Customise for me'), type]
    onChange({ ...data, brand_colors: newColors })
  }

  const selectCustomise = () => {
    onChange({ ...data, brand_colors: ['Customise for me'] })
  }

  const toggleVibe = (vibe) => {
    const newVibes = data.website_vibes.includes(vibe)
      ? data.website_vibes.filter((v) => v !== vibe)
      : [...data.website_vibes, vibe]
    onChange({ ...data, website_vibes: newVibes })
  }

  const showPrimary = data.brand_colors.includes('Primary Colour')
  const showSecondary = data.brand_colors.includes('Secondary Colour')
  const isCustomise = data.brand_colors.includes('Customise for me')

  return (
    <div className="space-y-8">
      {/* File Uploads */}
      <div>
        <h3 className="mb-4 text-base font-semibold text-gray-900">Brand Assets</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <FileUploadField
              label="Brand Logo"
              required
              accept="image/*"
              helpText="PNG, JPG, SVG up to 10MB"
              icon={Image}
              value={data.logo_file}
              onChange={set('logo_file')}
              error={errors?.logo_file}
            />
          </div>
          <FileUploadField
            label="Custom Font"
            accept=".ttf,.otf,.woff,.woff2"
            helpText=".ttf, .otf, .woff, .woff2"
            value={data.font_file}
            onChange={set('font_file')}
          />
          <FileUploadField
            label="Brand Guidelines"
            accept=".pdf,.doc,.docx"
            helpText=".pdf, .doc, .docx"
            icon={FileText}
            value={data.brand_guidelines_file}
            onChange={set('brand_guidelines_file')}
          />
        </div>

        <div className="mt-4 space-y-1.5">
          <Label className="text-sm font-medium text-gray-700">Reference Website</Label>
          <Input
            placeholder="https://a-website-i-like.com"
            value={data.reference_website}
            onChange={(e) => onChange({ ...data, reference_website: e.target.value })}
          />
          <p className="text-xs text-gray-400">Share a website whose style you admire.</p>
        </div>
      </div>

      {/* Colour Preferences */}
      <div>
        <h3 className="mb-1 text-base font-semibold text-gray-900">Colour Preferences</h3>
        <p className="mb-4 text-sm text-gray-500">Select your colours or let us choose for you.</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {['Primary Colour', 'Secondary Colour'].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => toggleColor(type)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-all',
                data.brand_colors.includes(type)
                  ? 'border-[hsl(152,100%,32%)] bg-[hsl(152,100%,32%)] text-white'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
              )}
            >
              {type}
            </button>
          ))}
          <button
            type="button"
            onClick={selectCustomise}
            className={cn(
              'rounded-full border px-4 py-2 text-sm font-medium transition-all',
              isCustomise
                ? 'border-[hsl(152,100%,32%)] bg-[hsl(152,100%,32%)] text-white'
                : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
            )}
          >
            Customise for me
          </button>
        </div>

        {/* Inline color pickers */}
        {showPrimary && (
          <div className="mb-3 flex items-center gap-4 rounded-lg border p-4">
            <div>
              <Label className="mb-1.5 block text-xs font-medium text-gray-600">Primary Colour</Label>
              <input
                type="color"
                value={data.primary_color_hex || '#00a357'}
                onChange={(e) => onChange({ ...data, primary_color_hex: e.target.value })}
                className="h-10 w-16 cursor-pointer rounded border border-gray-200 p-0.5"
              />
            </div>
            <div className="flex-1">
              <Label className="mb-1.5 block text-xs font-medium text-gray-600">Hex Code</Label>
              <Input
                value={data.primary_color_hex || '#00a357'}
                onChange={(e) => onChange({ ...data, primary_color_hex: e.target.value })}
                className="font-mono uppercase"
                maxLength={7}
              />
            </div>
            <div
              className="h-10 w-10 shrink-0 rounded-lg border border-gray-200 shadow-sm"
              style={{ backgroundColor: data.primary_color_hex || '#00a357' }}
            />
          </div>
        )}

        {showSecondary && (
          <div className="mb-3 flex items-center gap-4 rounded-lg border p-4">
            <div>
              <Label className="mb-1.5 block text-xs font-medium text-gray-600">Secondary Colour</Label>
              <input
                type="color"
                value={data.secondary_color_hex || '#1a1a2e'}
                onChange={(e) => onChange({ ...data, secondary_color_hex: e.target.value })}
                className="h-10 w-16 cursor-pointer rounded border border-gray-200 p-0.5"
              />
            </div>
            <div className="flex-1">
              <Label className="mb-1.5 block text-xs font-medium text-gray-600">Hex Code</Label>
              <Input
                value={data.secondary_color_hex || '#1a1a2e'}
                onChange={(e) => onChange({ ...data, secondary_color_hex: e.target.value })}
                className="font-mono uppercase"
                maxLength={7}
              />
            </div>
            <div
              className="h-10 w-10 shrink-0 rounded-lg border border-gray-200 shadow-sm"
              style={{ backgroundColor: data.secondary_color_hex || '#1a1a2e' }}
            />
          </div>
        )}
      </div>

      {/* Website Vibes */}
      <div>
        <h3 className="mb-1 text-base font-semibold text-gray-900">Website Vibes</h3>
        <p className="mb-4 text-sm text-gray-500">Select all that apply.</p>
        <div className="flex flex-wrap gap-2">
          {vibeOptions.map((vibe) => (
            <button
              key={vibe}
              type="button"
              onClick={() => toggleVibe(vibe)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-all',
                data.website_vibes.includes(vibe)
                  ? 'border-[hsl(152,100%,32%)] bg-[hsl(152,100%,32%)] text-white'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
              )}
            >
              {vibe}
            </button>
          ))}
        </div>
        {errors?.website_vibes && (
          <p className="mt-1 text-xs text-red-500">{errors.website_vibes}</p>
        )}
      </div>
    </div>
  )
}
