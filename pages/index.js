// pages/index.js
import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import OrderForm from '../components/OrderForm';
import { ArrowRight, Zap, Shield, Printer } from 'lucide-react';

export default function Home() {
  return (
    <>
      <Head>
        <title>New Order — Hobby Heaven</title>
        <meta name="description" content="Hobby Heaven Order & Label System" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-surface">
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

            {/* Left — hero copy */}
            <div className="lg:col-span-2 space-y-6 animate-fade-in">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-fuchsia-50 border border-fuchsia-200 text-fuchsia-700 text-xs font-semibold mb-4">
                  <Zap className="w-3 h-3" /> Zero-friction order entry
                </span>
                <h1 className="font-display font-bold text-3xl sm:text-4xl text-ink leading-tight">
                  Create a<br/>
                  <span className="bg-gradient-to-r from-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
                    New Order
                  </span>
                </h1>
                <p className="mt-3 text-ink/60 text-sm leading-relaxed">
                  Fill in the customer details and product info. An order ID is auto-generated. Print the label and stick it on the parcel — done.
                </p>
              </div>

              {/* Features list */}
              <div className="space-y-3">
                {[
                  { icon: Zap,     text: 'Auto-incremented HH-XXX order IDs' },
                  { icon: Shield,  text: 'Saved instantly to Firebase' },
                  { icon: Printer, text: 'One-click printable shipping label' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3 text-sm text-ink/70">
                    <div className="w-8 h-8 rounded-lg bg-purple-50 border border-purple-100 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-purple-600" />
                    </div>
                    {text}
                  </div>
                ))}
              </div>

              {/* CTA to dashboard */}
              <Link
                href="/orders"
                className="inline-flex items-center gap-2 text-sm text-purple-600 font-semibold hover:text-purple-800 transition-colors group"
              >
                View all orders
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Right — Form card */}
            <div className="lg:col-span-3 animate-slide-up">
              <div className="bg-white rounded-2xl border border-purple-100 shadow-card p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-600 flex items-center justify-center shadow-glow">
                    <span className="text-white font-display font-bold text-sm">HH</span>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-ink text-sm">Order Details</p>
                    <p className="text-xs text-ink/40">All fields marked <span className="text-fuchsia-500">*</span> are required</p>
                  </div>
                </div>
                <OrderForm />
              </div>

              {/* Decorative bg blob */}
              <div className="absolute -z-10 top-32 right-0 w-72 h-72 bg-fuchsia-200/30 rounded-full blur-3xl pointer-events-none" />
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
