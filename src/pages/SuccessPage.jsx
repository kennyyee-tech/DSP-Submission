import { useSearchParams, Link } from 'react-router-dom'
import { CheckCircle, Store, Mail, Clock, ArrowRight, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function SuccessPage() {
  const [searchParams] = useSearchParams()
  const orderId = searchParams.get('orderId') || 'DSP-XXXXX'
  const plan = searchParams.get('plan') || 'Core'
  const email = searchParams.get('email') || ''

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Nav */}
      <nav className="border-b bg-white">
        <div className="mx-auto flex h-14 max-w-4xl items-center px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[hsl(152,100%,32%)]">
              <Store className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="font-bold text-gray-900">DSP</span>
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 text-center">
        {/* Success icon */}
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
          <CheckCircle className="h-12 w-12 text-[hsl(152,100%,32%)]" />
        </div>

        <h1 className="mb-3 text-3xl font-extrabold text-gray-900">
          Application Submitted!
        </h1>
        <p className="mb-8 text-lg text-gray-500">
          Thank you for choosing DSP. Your storefront is in good hands.
        </p>

        {/* Order confirmation card */}
        <div className="mb-8 rounded-xl border-2 border-[hsl(152,100%,32%)] bg-white p-6 text-left shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Order Confirmation</h3>
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-[hsl(152,100%,32%)]">
              Pending Review
            </span>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between border-b pb-3">
              <span className="text-gray-500">Order ID</span>
              <span className="font-mono font-semibold text-gray-900">{orderId}</span>
            </div>
            <div className="flex justify-between border-b pb-3">
              <span className="text-gray-500">Plan</span>
              <span className="font-semibold text-gray-900">
                {plan} —{' '}
                {plan === 'Lite' && '$500/mo'}
                {plan === 'Core' && '$800/mo'}
                {plan === 'Business' && '$1,200/mo'}
              </span>
            </div>
            {email && (
              <div className="flex justify-between">
                <span className="text-gray-500">Confirmation sent to</span>
                <span className="font-medium text-gray-900">{email}</span>
              </div>
            )}
          </div>
        </div>

        {/* What happens next */}
        <div className="mb-8 rounded-xl border bg-white p-6 text-left">
          <h3 className="mb-4 font-semibold text-gray-900">What happens next?</h3>
          <div className="space-y-4">
            {[
              {
                icon: Mail,
                step: '1',
                title: 'Confirmation Email',
                desc: `We've sent a confirmation to ${email || 'your email'}. Check your inbox.`,
              },
              {
                icon: FileText,
                step: '2',
                title: 'Our Team Reviews Your Submission',
                desc: 'A dedicated account manager will review your application within 1 business day.',
              },
              {
                icon: Clock,
                step: '3',
                title: 'Storefront Built & Delivered',
                desc: 'Your storefront will be built and delivered within 48 working hours of approval.',
              },
            ].map(({ icon: Icon, step, title, desc }) => (
              <div key={step} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-50">
                  <Icon className="h-5 w-5 text-[hsl(152,100%,32%)]" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{title}</p>
                  <p className="text-sm text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild>
            <Link to="/">
              Return to Home
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/wizard?plan=Lite">
              Start Another Application
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
