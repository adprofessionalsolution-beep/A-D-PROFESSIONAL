import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle, ArrowRight, TrendingUp, FileText, Settings } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/Logo';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Logo className="h-8 w-8" />
            <span className="text-xl font-bold text-gray-900">A D Professional Solution</span>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-gray-900">Features</a>
            <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-gray-900">Pricing</a>
            <a href="#services" className="text-sm font-medium text-gray-600 hover:text-gray-900">Services</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost">Log in</Button>
            </Link>
            <Link to="/login">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6"
            >
              Simplifying GeM for <span className="text-green-600">Your Business</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10"
            >
              Your complete GeM partner. From registration to winning tenders, we provide the platform and expertise to scale your government business.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <Link to="/login">
                <Button size="lg" className="w-full sm:w-auto gap-2">
                  Start Managing Now <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="#pricing">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  View Pricing
                </Button>
              </a>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything you need to succeed on GeM</h2>
              <p className="text-gray-600">A powerful dashboard to manage your entire government contracting workflow.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: FileText, title: "Product Upload Manager", desc: "Easily manage and upload your catalogs to GeM without the usual hassle." },
                { icon: TrendingUp, title: "Smart Bid Alerts", desc: "Get notified instantly when relevant tenders are published in your category." },
                { icon: Settings, title: "Automated Invoicing", desc: "Generate GeM-compliant invoices with a single click." }
              ].map((feature, i) => (
                <Card key={i} className="border-none shadow-md">
                  <CardHeader>
                    <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-green-600" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Simple, transparent pricing</h2>
              <p className="text-gray-600">Choose the plan that fits your business needs.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Basic */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Basic</CardTitle>
                  <CardDescription>For beginners starting on GeM</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">₹499</span>
                    <span className="text-gray-500">/month</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {['Dashboard access', 'Limited product uploads', 'Basic support', 'Blog & learning resources'].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500" /> {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" variant="outline">Get Started</Button>
                </CardFooter>
              </Card>

              {/* Standard */}
              <Card className="border-green-600 shadow-lg relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                  Most Popular
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">Standard</CardTitle>
                  <CardDescription>For growing businesses</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">₹999</span>
                    <span className="text-gray-500">/month</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {['Full dashboard access', 'Unlimited product uploads', 'Smart bid alerts', 'Invoice generator', 'Email/WhatsApp support'].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500" /> {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full">Get Started</Button>
                </CardFooter>
              </Card>

              {/* Premium */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Premium</CardTitle>
                  <CardDescription>Done-for-you service</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">₹1999</span>
                    <span className="text-gray-500">/month</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {['Everything in Standard', 'Dedicated account manager', 'Bid participation support', 'Priority service', 'Custom reports'].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500" /> {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" variant="outline">Contact Sales</Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>

        {/* One-Time Services */}
        <section id="services" className="py-20 bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-12">Need One-Time Services?</h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <h3 className="font-semibold text-lg mb-2">GeM Registration</h3>
                <p className="text-3xl font-bold text-green-400 mb-4">₹2499</p>
                <p className="text-gray-400 text-sm">Complete profile setup and vendor assessment assistance.</p>
              </div>
              <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <h3 className="font-semibold text-lg mb-2">Product Upload</h3>
                <p className="text-3xl font-bold text-green-400 mb-4">₹500<span className="text-lg text-gray-400 font-normal">/product</span></p>
                <p className="text-gray-400 text-sm">Professional catalog management and OEM authorization.</p>
              </div>
              <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <h3 className="font-semibold text-lg mb-2">Tender Filing</h3>
                <p className="text-3xl font-bold text-green-400 mb-4">₹1000<span className="text-lg text-gray-400 font-normal">/bid</span></p>
                <p className="text-gray-400 text-sm">End-to-end bid participation and document preparation.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Logo className="h-6 w-6" />
            <span className="font-bold text-gray-900">A D Professional Solution</span>
          </div>
          <p className="text-sm text-gray-500">© 2026 A D Professional Solution. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
