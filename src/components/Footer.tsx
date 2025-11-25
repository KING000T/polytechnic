// Footer component with contact information and social links
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">Government Polytechnic Sundernagar</h3>
            <p className="text-sm text-muted-foreground">
              A premier technical education institution in Himachal Pradesh, offering quality education in various engineering disciplines.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="text-muted-foreground hover:text-primary">Home</a></li>
              <li><a href="/admissions" className="text-muted-foreground hover:text-primary">Admissions</a></li>
              <li><a href="/departments" className="text-muted-foreground hover:text-primary">Departments</a></li>
              <li><a href="/announcements" className="text-muted-foreground hover:text-primary">Announcements</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-muted-foreground" />
                <span className="text-muted-foreground">
                  Sundernagar, Mandi District, Himachal Pradesh
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">+91 1234567890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">info@polysundernagar.edu.in</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Government Polytechnic Sundernagar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
