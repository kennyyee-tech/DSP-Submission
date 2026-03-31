import { useState, useCallback } from 'react'
import { useSearchParams, useNavigate, Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Store } from 'lucide-react'
import { Button } from '@/components/ui/button'
import WizardProgress from '@/components/wizard/WizardProgress'
import Step1BusinessInfo from '@/components/wizard/Step1BusinessInfo'
import Step2BrandIdentity from '@/components/wizard/Step2BrandIdentity'
import Step3Content from '@/components/wizard/Step3Content'
import Step4Features from '@/components/wizard/Step4Features'
import Step5Review from '@/components/wizard/Step5Review'
import axios from 'axios'

const STEPS = [
  { title: 'Business Information', subtitle: 'Tell us about your business and primary contact.' },
  { title: 'Brand Identity', subtitle: 'Upload your logo and define your visual style.' },
  { title: 'Content', subtitle: 'Add your copy, products, and media.' },
  { title: 'Features & Integrations', subtitle: 'Choose pages, CTAs, and integrations.' },
  { title: 'Review & Submit', subtitle: 'Confirm everything looks right before submitting.' },
]

function initialData(plan) {
  return {
    // Step 1
    business_name: '',
    uen: '',
    industry: '',
    address: '',
    current_website: '',
    primary_contact_name: '',
    primary_contact_designation: '',
    email: '',
    phone: '',
    alt_contact_name: '',
    alt_contact_phone: '',
    alt_contact_email: '',
    // Step 2
    logo_file: null,
    logo_url: '',
    font_file: null,
    font_url: '',
    brand_guidelines_file: null,
    brand_guidelines_url: '',
    reference_website: '',
    brand_colors: [],
    primary_color_hex: '#00a357',
    secondary_color_hex: '#1a1a2e',
    website_vibes: [],
    // Step 3
    hero_headline: '',
    hero_subtext: '',
    tagline: '',
    products: [],
    gallery_files: [],
    gallery_images: [],
    testimonials: [],
    social_links: { facebook: '', instagram: '', linkedin: '', tiktok: '' },
    operating_hours: [
      { day: 'Monday', open: '09:00', close: '18:00', closed: false },
      { day: 'Tuesday', open: '09:00', close: '18:00', closed: false },
      { day: 'Wednesday', open: '09:00', close: '18:00', closed: false },
      { day: 'Thursday', open: '09:00', close: '18:00', closed: false },
      { day: 'Friday', open: '09:00', close: '18:00', closed: false },
      { day: 'Saturday', open: '10:00', close: '16:00', closed: false },
      { day: 'Sunday', open: '10:00', close: '16:00', closed: true },
    ],
    // Step 4
    cta_type: '',
    pages_selected: ['Home'],
    contact_email_integration: false,
    contact_email_address: '',
    contact_whatsapp: false,
    contact_whatsapp_number: '',
    feedback_channel: '',
    // Meta
    plan: plan || 'Core',
    status: 'pending',
  }
}

function validateStep(step, data) {
  const errors = {}

  if (step === 1) {
    if (!data.business_name.trim()) errors.business_name = 'Business name is required'
    if (!data.uen.trim()) errors.uen = 'UEN is required'
    if (!data.industry) errors.industry = 'Please select an industry'
    if (!data.address.trim()) errors.address = 'Address is required'
    if (!data.primary_contact_name.trim()) errors.primary_contact_name = 'Contact name is required'
    if (!data.primary_contact_designation.trim()) errors.primary_contact_designation = 'Designation is required'
    if (!data.email.trim()) errors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email'
    if (!data.phone.trim()) errors.phone = 'Phone number is required'
  }

  if (step === 2) {
    if (!data.logo_file && !data.logo_url) errors.logo_file = 'Please upload your brand logo'
  }

  if (step === 3) {
    if (!data.hero_headline.trim()) errors.hero_headline = 'Hero headline is required'
  }

  if (step === 4) {
    if (!data.cta_type) errors.cta_type = 'Please select a primary CTA type'
    if (!data.feedback_channel) errors.feedback_channel = 'Please select a lead delivery channel'
    if ((data.pages_selected || []).length < 1) errors.pages_selected = 'At least one page is required'
  }

  return errors
}

async function uploadFile(file, type) {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('type', type)
  const res = await axios.post('/api/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return res.data.url
}

export default function WizardPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const plan = searchParams.get('plan') || 'Core'

  const [step, setStep] = useState(1)
  const [data, setData] = useState(() => initialData(plan))
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleChange = useCallback((newData) => {
    setData(newData)
  }, [])

  const goNext = () => {
    const errs = validateStep(step, data)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      // Scroll to top of form
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    setErrors({})
    setStep((s) => Math.min(s + 1, 5))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goBack = () => {
    setErrors({})
    setStep((s) => Math.max(s - 1, 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goToStep = (targetStep) => {
    setErrors({})
    setStep(targetStep)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async ({ agreed, confirmed }) => {
    if (!agreed || !confirmed) {
      setErrors({ agreements: 'You must agree to both checkboxes before submitting.' })
      return
    }

    setIsSubmitting(true)
    setSubmitError('')

    try {
      // Upload files first
      let logo_url = data.logo_url
      let font_url = data.font_url
      let brand_guidelines_url = data.brand_guidelines_url
      let gallery_images = [...(data.gallery_images || [])]

      if (data.logo_file) {
        logo_url = await uploadFile(data.logo_file, 'logo')
      }
      if (data.font_file) {
        font_url = await uploadFile(data.font_file, 'font')
      }
      if (data.brand_guidelines_file) {
        brand_guidelines_url = await uploadFile(data.brand_guidelines_file, 'brand_guidelines')
      }
      for (const file of data.gallery_files || []) {
        const url = await uploadFile(file, 'gallery')
        gallery_images.push(url)
      }

      // Build payload
      const payload = {
        business_name: data.business_name,
        uen: data.uen,
        industry: data.industry,
        address: data.address,
        current_website: data.current_website,
        reference_website: data.reference_website,
        primary_contact_name: data.primary_contact_name,
        primary_contact_designation: data.primary_contact_designation,
        email: data.email,
        phone: data.phone,
        alt_contact_name: data.alt_contact_name,
        alt_contact_phone: data.alt_contact_phone,
        alt_contact_email: data.alt_contact_email,
        plan: data.plan,
        logo_url,
        font_url,
        brand_guidelines_url,
        brand_colors: data.brand_colors,
        primary_color_hex: data.primary_color_hex,
        secondary_color_hex: data.secondary_color_hex,
        website_vibes: data.website_vibes,
        hero_headline: data.hero_headline,
        hero_subtext: data.hero_subtext,
        tagline: data.tagline,
        products: data.products,
        gallery_images,
        testimonials: data.testimonials,
        social_links: data.social_links,
        operating_hours: data.operating_hours,
        cta_type: data.cta_type,
        pages_selected: data.pages_selected,
        contact_email_integration: data.contact_email_integration,
        contact_email_address: data.contact_email_address,
        contact_whatsapp: data.contact_whatsapp,
        contact_whatsapp_number: data.contact_whatsapp_number,
        feedback_channel: data.feedback_channel,
        status: 'pending',
      }

      const res = await axios.post('/api/orders', payload)
      navigate(`/success?orderId=${res.data.orderId}&plan=${plan}&email=${encodeURIComponent(data.email)}`)
    } catch (err) {
      console.error(err)
      setSubmitError(
        err.response?.data?.message || 'Submission failed. Please try again.'
      )
      setIsSubmitting(false)
    }
  }

  const current = STEPS[step - 1]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Nav */}
      <nav className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 text-sm">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[hsl(152,100%,32%)]">
              <Store className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="font-semibold">DSP</span>
          </Link>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="rounded-full border border-[hsl(152,100%,32%)] px-3 py-0.5 text-xs font-semibold text-[hsl(152,100%,32%)]">
              {plan} Plan
            </span>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        {/* Progress */}
        <div className="mb-8">
          <WizardProgress currentStep={step} />
        </div>

        {/* Step header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">{current.title}</h2>
          <p className="mt-1 text-gray-500">{current.subtitle}</p>
        </div>

        {/* Error banner */}
        {Object.keys(errors).length > 0 && step < 5 && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            Please fix the errors below before continuing.
          </div>
        )}

        {submitError && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {submitError}
          </div>
        )}

        {/* Step content */}
        <div className="rounded-xl border bg-white p-6 shadow-sm sm:p-8">
          {step === 1 && (
            <Step1BusinessInfo data={data} onChange={handleChange} errors={errors} />
          )}
          {step === 2 && (
            <Step2BrandIdentity data={data} onChange={handleChange} errors={errors} />
          )}
          {step === 3 && (
            <Step3Content data={data} onChange={handleChange} errors={errors} />
          )}
          {step === 4 && (
            <Step4Features data={data} onChange={handleChange} errors={errors} plan={plan} />
          )}
          {step === 5 && (
            <Step5Review
              data={data}
              plan={plan}
              onEdit={goToStep}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
              errors={errors}
            />
          )}
        </div>

        {/* Navigation buttons (hidden on step 5 since it has its own submit) */}
        {step < 5 && (
          <div className="mt-6 flex items-center justify-between">
            <Button
              variant="outline"
              onClick={goBack}
              disabled={step === 1}
              className="gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Back
            </Button>

            <p className="text-sm text-gray-400">
              Step {step} of 5
            </p>

            <Button onClick={goNext} className="gap-2">
              Continue
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}

        {step === 5 && (
          <div className="mt-6 flex justify-start">
            <Button variant="outline" onClick={goBack} className="gap-2">
              <ChevronLeft className="h-4 w-4" />
              Back to Features
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
