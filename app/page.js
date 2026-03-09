"use client"
import { Navbar } from "../components/Navbar";

export default function Home() {
  return (
    <div className="bg-white" style={{ fontFamily: 'Georgia, serif' }}>
      <Navbar />
      <main>
        
        <section className="min-h-screen flex items-center justify-center px-8 bg-blue-50">
          <div className="w-full max-w-4xl rounded-lg overflow-hidden shadow-2xl">
            <div className="relative bg-[url('/fam1.jpg')] aspect-video bg-cover bg-center flex items-center justify-center">
              <div className="absolute inset-0 bg-blue-900/40"></div>
              <div className="relative text-center text-white z-10 px-6">
                <h1 className="text-6xl font-black mb-4 tracking-wider drop-shadow-lg text-blue-50" style={{ textShadow: '3px 3px 12px rgba(30, 64, 175, 0.9)' }}>HomeHive</h1>
                <p className="text-2xl font-semibold tracking-wide drop-shadow-md text-slate-100" style={{ textShadow: '2px 2px 6px rgba(30, 64, 175, 0.8)' }}>Find your perfect home</p>
                <button className="mt-8 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg transition-colors">
                  Explore Homes
                </button>
              </div>
            </div>
          </div>
        </section>

      
        <section className="py-16 px-8 bg-slate-50">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-slate-800 mb-12">Why Choose HomeHive?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-blue-600">🏠</span>
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">Wide Selection</h3>
                <p className="text-slate-600">Browse through thousands of verified properties in your area.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-blue-600">🔍</span>
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">Smart Search</h3>
                <p className="text-slate-600">Find homes that match your preferences with our advanced filters.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-blue-600">🤝</span>
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">Trusted Agents</h3>
                <p className="text-slate-600">Connect with verified real estate professionals.</p>
              </div>
            </div>
          </div>
        </section>

      
        <section className="py-16 px-8 bg-blue-600 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Find Your Dream Home?</h2>
            <p className="text-xl mb-8 text-blue-100">Join thousands of satisfied homeowners who found their perfect match on HomeHive.</p>
            <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow-lg hover:bg-slate-100 transition-colors">
              Get Started Today
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
