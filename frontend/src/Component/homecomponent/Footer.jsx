import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="relative bg-slate-950 text-slate-100 h-[8] py-20 px-6 overflow-hidden poppins">
      
      {/* background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-cyan-500/10 blur-3xl"></div>

      <div className="relative max-w-6xl mx-auto">
        
        {/* heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            Contact <span className="text-emerald-400">Quickbills</span>
          </h2>
          <p className="text-slate-400 mt-3 max-w-xl mx-auto">
            Have questions about billing, pricing, or onboarding? Our team is ready to help you succeed.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          
          {/* LEFT SIDE */}
          <div className="space-y-8">

            {/* card */}
            <div className="flex items-start gap-4 p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500 transition">
              <Mail className="text-emerald-400 mt-1" size={24} />
              <div>
                <p className="text-sm text-slate-400">Email</p>
                <a
                  href="mailto:support@quickbills.app"
                  className="text-lg font-semibold hover:text-emerald-400"
                >
                  support@quickbills.app
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500 transition">
              <Phone className="text-emerald-400 mt-1" size={24} />
              <div>
                <p className="text-sm text-slate-400">Phone / WhatsApp</p>
                <p className="text-lg font-semibold">+91-99999-99999</p>
                <p className="text-xs text-slate-500 mt-1">
                  Mon–Sat, 10 AM – 7 PM IST
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500 transition">
              <MapPin className="text-emerald-400 mt-1" size={24} />
              <div>
                <p className="text-sm text-slate-400">Address</p>
                <p className="text-lg font-semibold">
                  Mumbai, Maharashtra, India
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE FORM */}
          <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 p-8 rounded-2xl shadow-xl">
            
            <h3 className="text-2xl font-semibold mb-6">
              Send us a message
            </h3>

            <form className="space-y-5">
              
              <div>
                <label className="text-sm text-slate-400">Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="mt-2 w-full px-4 py-3 rounded-lg bg-slate-950 border border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 outline-none transition"
                />
              </div>

              <div>
                <label className="text-sm text-slate-400">Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full px-4 py-3 rounded-lg bg-slate-950 border border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 outline-none transition"
                />
              </div>

              <div>
                <label className="text-sm text-slate-400">Message</label>
                <textarea
                  rows="4"
                  placeholder="Tell us how we can help..."
                  className="mt-2 w-full px-4 py-3 rounded-lg bg-slate-950 border border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 outline-none transition resize-none"
                />
              </div>

              <button
                type="button"
                className="w-full py-3 font-semibold rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 hover:scale-[1.02] active:scale-[0.98] transition transform"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;