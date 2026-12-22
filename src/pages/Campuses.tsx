import { MapPin, Clock, Phone, Building2, ExternalLink } from 'lucide-react';
import hulhumaleCampusImg from '../assets/images/hulhumale_campus_1787676996132.jpg';

export default function Campuses() {
  return (
    <div className="animate-in fade-in duration-700 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">Our Campuses</h1>
          <p className="text-xl text-gray-600">
            Conveniently located facilities designed for safety, accessibility, and optimal learning.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Malé Campus */}
          <div className="bg-slate-50 rounded-3xl border border-gray-100 shadow-xl overflow-hidden flex flex-col">
            <div className="h-64 relative bg-gray-100">
              <img 
                src="./bc_inner.jpg" 
                alt="Malé Campus" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  if (e.currentTarget.src.includes('bc_inner.jpg')) {
                    e.currentTarget.src = "./bc_inner1.jpg";
                  } else {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80";
                  }
                }}
              />
              <div className="absolute top-4 left-4 bg-primary-600 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-md">
                Main Campus
              </div>
            </div>
            <div className="p-8 flex-grow flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Bageecha Campus (Malé)</h2>
                
                <div className="space-y-4 mb-8">
                  <div className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Address</h4>
                      <p className="text-gray-600">Ma. Shaheen, Buruzu Magu,<br />Malé, Maldives</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Operating & Office Hours</h4>
                      <p className="text-gray-600">
                        <span className="font-semibold text-gray-800">School Hours:</span> Sunday – Thursday: 6:55 AM – 6:00 PM<br />
                        <span className="font-semibold text-gray-800">Playgroup (PG):</span> 4:15 PM - 5:45 PM<br />
                        <span className="font-semibold text-gray-800">Admin Office:</span> Sunday – Thursday: 8:00 AM – 4:00 PM<br />
                        <span className="text-sm text-gray-500">Closed on weekends and public holidays</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Contact</h4>
                      <a href="tel:+9607960669" className="text-primary-600 hover:text-primary-700 font-semibold">
                        +960 796-0669
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Location Google Maps */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-gray-700 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-primary-600" /> Bageecha Campus (Malé) Location
                  </span>
                  <a 
                    href="https://maps.app.goo.gl/EsbUJ9tXuKLSP7NF9" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-xs text-primary-600 hover:text-primary-800 flex items-center gap-1 font-semibold transition-colors underline underline-offset-2"
                  >
                    Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div className="bg-gray-100 rounded-2xl h-48 w-full border border-gray-200 overflow-hidden relative shadow-inner">
                  <iframe 
                    src="https://maps.google.com/maps?q=4.1721452,73.5091937&t=&z=17&ie=UTF8&iwloc=&output=embed" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Dhondhooni Bageecha Campus (Malé) Map"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>

          {/* Hulhumalé Phase 2 Campus */}
          <div className="bg-primary-900 rounded-3xl border border-primary-800 shadow-xl overflow-hidden text-white flex flex-col relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Building2 className="w-64 h-64" />
            </div>
            
            <div className="h-64 relative bg-primary-950">
              <img 
                src="./hulhumale1.jpg" 
                alt="Gulzar Campus (Hulhumalé Phase 2) Concept" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = hulhumaleCampusImg;
                }}
              />
              <div className="absolute top-4 left-4 bg-amber-500 text-primary-950 px-4 py-1.5 rounded-full text-sm font-bold shadow-md">
                Opening Jan 2027
              </div>
            </div>
            
            <div className="p-8 flex-grow relative z-10 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Gulzar Campus (Hulhumalé Phase 2)</h2>
                <p className="text-primary-100 mb-6 leading-relaxed">
                  We are excited to share that Gulzar Campus (Hulhumalé Phase 2) will open in January 2027, offering a thoughtfully designed environment for early learning. Admission for 2027 is open for <span className="bg-red-600 text-white font-bold px-2 py-0.5 rounded">LKG &amp; UKG</span>.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Address</h4>
                      <p className="text-primary-100">
                        Lot 20329, Nirolhu Magu,<br />
                        Hulhumalé Phase 2,<br />
                        Maldives
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Playgroup Hours</h4>
                      <p className="text-primary-100">
                        <span className="font-semibold text-white">Playgroup (PG):</span> 8:00 AM - 9:45 AM
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Contact</h4>
                      <a href="tel:+9607960669" className="text-amber-300 hover:text-white font-semibold transition-colors">
                        +960 796-0669
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Location Google Maps */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-primary-200 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-amber-400" /> Gulzar Campus (Hulhumalé Phase 2) Location
                  </span>
                  <a 
                    href="https://maps.app.goo.gl/6rZkGtFE9kcGFW9H8" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-xs text-amber-300 hover:text-white flex items-center gap-1 font-semibold transition-colors underline underline-offset-2"
                  >
                    Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div className="bg-primary-950 rounded-2xl h-48 w-full border border-primary-700 overflow-hidden relative shadow-inner">
                  <iframe 
                    src="https://maps.google.com/maps?q=4.2294222,73.5485947&t=&z=17&ie=UTF8&iwloc=&output=embed" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Dhondhooni Gulzar Campus (Hulhumalé Phase 2) Map"
                  ></iframe>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
