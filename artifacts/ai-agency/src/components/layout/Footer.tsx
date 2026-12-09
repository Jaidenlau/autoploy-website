import { Link } from "wouter";
import { Mail, Phone, MapPin, Youtube, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gradient-to-b from-background to-gray-50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
          
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Autoploy" className="h-10 w-auto" />
              <span className="text-lg font-bold text-gray-900 tracking-tight">Autoploy</span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              Simplifying and automating business processes using cutting-edge AI.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Sister Site</h3>
            <a
              href="https://needhelpwithopenclaw.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 group"
            >
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Globe className="w-3.5 h-3.5" />
              </div>
              <div className="pt-0.5">
                <span className="text-sm text-gray-500 group-hover:text-primary transition-colors font-medium">needhelpwithopenclaw.com</span>
                <p className="text-xs text-gray-400 mt-1">OpenClaw automation specialists</p>
              </div>
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <a href="mailto:tychen@autoploy.us" className="hover:text-primary transition-colors pt-1.5">tychen@autoploy.us</a>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <a href="tel:+85228105510" className="hover:text-primary transition-colors pt-1.5">+852 2810 5510</a>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <span className="pt-1.5">801-802 Stag Building<br/>148-150 Queens Road Central<br/>Hong Kong</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Autoploy. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="https://www.youtube.com/@needhelpwithopenclaw" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors" aria-label="YouTube">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
