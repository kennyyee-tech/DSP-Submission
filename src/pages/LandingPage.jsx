import { useNavigate } from 'react-router-dom'
import { Check, Store, ArrowRight, Star, Zap, Shield, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const plans = [
  {
    name: 'Lite',
    price: 500,
    pages: 3,
    badge: null,
    description: 'Perfect for small businesses just getting started online.',
    color: 'border-gray-200',
    features: [
      'Up to 3 pages',
      'Mobile responsive design',
      'Basic SEO setup',
      'Contact form',
      'Google Maps integration',
      '1 round of revisions',
    ],
  },
  {
    name: 'Core',
    price: 800,
    pages: 5,
    badge: 'Most Popular',
    description: 'Ideal for growing businesses that need more content and features.',
    color: 'border-[hsl(152,100%,32%)]',
    features: [
      'Up to 5 pages',
      'Mobile responsive design',
      'Advanced SEO setup',
      'Contact form + WhatsApp widget',
      'Gallery & testimonials',
      'Social media integration',
      '2 rounds of revisions',
    ],
  },
  {
    name: 'Business',
    price: 1200,
    pages: 8,
    badge: null,
    description: 'Full-featured storefront for established businesses.',
    color: 'border-gray-200',
    features: [
      'Up to 8 pages',
      'Mobile responsive design',
      'Full SEO suite',
      'All CTA options',
      'Blog & FAQ sections',
      'Lead capture & analytics',
      'Priority support',
      '3 rounds of revisions',
    ],
  },
]

const stats = [
  { value: '500+', label: 'Storefronts Launched' },
  { value: '48h', label: 'Average Turnaround' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '24/7', label: 'Support Available' },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[hsl(152,100%,32%)]">
                <Store className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-gray-900">DSP</span>
            </div>
            <Button
              size="sm"
              onClick={() => navigate('/wizard?plan=Core')}
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-green-50 pt-16 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-6 bg-green-50 text-[hsl(152,100%,32%)] border border-green-200 hover:bg-green-50">
              <Zap className="mr-1 h-3 w-3" /> Launch your storefront in 48 hours
            </Badge>
            <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
              Your Digital Storefront,{' '}
              <span className="text-[hsl(152,100%,32%)]">Built for You</span>
            </h1>
            <p className="mb-10 text-xl text-gray-500 leading-relaxed">
              Professional websites tailored for Singapore businesses. Choose your plan, fill in your
              details, and we&apos;ll handle the rest — design, development, and launch.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" onClick={() => navigate('/wizard?plan=Core')} className="px-8">
                Start Your Application
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#pricing">View Pricing</a>
              </Button>
            </div>
          </div>
        </div>

        {/* Decorative blobs */}
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-green-100 opacity-30 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-green-100 opacity-30 blur-3xl" />
      </section>

      {/* Stats */}
      <section className="bg-[hsl(152,100%,32%)] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-extrabold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-green-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
            <p className="mt-3 text-gray-500">Three simple steps to your new storefront</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { icon: Users, step: '01', title: 'Choose Your Plan', desc: 'Select the package that fits your business size and needs.' },
              { icon: Store, step: '02', title: 'Submit Your Details', desc: 'Fill out our guided wizard with your brand and content information.' },
              { icon: Zap, step: '03', title: 'We Build & Launch', desc: 'Our team builds your storefront and delivers it within 48 hours.' },
            ].map(({ icon: Icon, step, title, desc }) => (
              <div key={step} className="relative text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
                  <Icon className="h-8 w-8 text-[hsl(152,100%,32%)]" />
                </div>
                <span className="absolute top-0 right-1/2 translate-x-12 -translate-y-1 text-6xl font-black text-gray-50 select-none">
                  {step}
                </span>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">{title}</h3>
                <p className="text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Simple, Transparent Pricing</h2>
            <p className="mt-3 text-gray-500">One-time setup fee. No hidden costs.</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 lg:max-w-5xl lg:mx-auto">
            {plans.map((plan) => {
              const isPopular = plan.badge === 'Most Popular'
              return (
                <div
                  key={plan.name}
                  className={`relative flex flex-col rounded-2xl border-2 bg-white p-8 shadow-sm transition-shadow hover:shadow-md ${plan.color} ${
                    isPopular ? 'ring-2 ring-[hsl(152,100%,32%)] ring-offset-2' : ''
                  }`}
                >
                  {plan.badge && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <Badge className="bg-[hsl(152,100%,32%)] text-white text-xs px-3 py-1">
                        <Star className="mr-1 h-3 w-3 fill-current" />
                        {plan.badge}
                      </Badge>
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className="mb-1 text-xl font-bold text-gray-900">{plan.name}</h3>
                    <p className="text-sm text-gray-500">{plan.description}</p>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold text-gray-900">
                        ${plan.price.toLocaleString()}
                      </span>
                      <span className="text-gray-400">/mo</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[hsl(152,100%,32%)]">
                      {plan.pages} pages included
                    </p>
                  </div>

                  <ul className="mb-8 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-gray-600">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(152,100%,32%)]" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={isPopular ? 'default' : 'outline'}
                    className="w-full"
                    onClick={() => navigate(`/wizard?plan=${plan.name}`)}
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3 text-center">
            {[
              { icon: Shield, title: 'Secure & Reliable', desc: 'Enterprise-grade hosting with SSL certificates included.' },
              { icon: Zap, title: 'Fast Delivery', desc: 'Your storefront delivered and live within 48 working hours.' },
              { icon: Users, title: 'Dedicated Support', desc: 'Personal account manager throughout the process.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-xl border p-6">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-50">
                  <Icon className="h-6 w-6 text-[hsl(152,100%,32%)]" />
                </div>
                <h4 className="mb-1 font-semibold text-gray-900">{title}</h4>
                <p className="text-sm text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[hsl(152,100%,32%)] py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white">
            Ready to launch your digital storefront?
          </h2>
          <p className="mb-8 text-green-100">
            Join hundreds of Singapore businesses already selling online.
          </p>
          <Button
            size="lg"
            className="bg-white text-[hsl(152,100%,32%)] hover:bg-green-50 px-8"
            onClick={() => navigate('/wizard?plan=Core')}
          >
            Start Your Application Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[hsl(152,100%,32%)]">
                <Store className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="text-sm font-bold text-gray-900">Digital Storefront Plan</span>
            </div>
            <p className="text-sm text-gray-400">© 2024 DSP. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
