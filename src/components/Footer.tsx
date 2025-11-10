import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      url: 'https://github.com/Shaik-Zahid-Hussain',
      color: 'hover:text-white'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://www.linkedin.com/in/shaikzahidhussain?original_referer=https://github.com/Shaik-Zahid-Hussain',
      color: 'hover:text-blue-400'
    },
    {
      name: 'Email',
      icon: Mail,
      url: 'mailto:zahidhussain6@gmail.com',
      color: 'hover:text-green-400'
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-slate-800 border-t border-slate-700">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
            {/* Brand */}
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-white mb-2">
                Shaik Zahid Hussain
              </h3>

            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <Button
                  key={social.name}
                  variant="ghost"
                  size="sm"
                  className="p-3 rounded-full hover-lift transition-bounce text-white/80 hover:text-white hover:bg-white/10"
                  onClick={() => window.open(social.url, '_blank')}
                >
                  <social.icon className="w-5 h-5" />
                  <span className="sr-only">{social.name}</span>
                </Button>
              ))}
            </div>

            {/* Back to Top */}
            <Button
              variant="outline"
              onClick={scrollToTop}
              className="border-white text-white hover:bg-white hover:text-blue-600 transition-bounce"
            >
              Back to Top ↑
            </Button>
          </div>

          {/* Divider */}
          <div className="my-8 h-px bg-white/20"></div>

          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-white/80">
            <div className="flex items-center space-x-2">
              <span>© 2025 Shaik Zahid Hussain. All rights reserved.</span>
            </div>

            <div className="text-xs">
              <span></span>
            </div>
          </div>

          {/* Easter Egg */}
          <div className="mt-8 text-center">
            <p className="text-xs text-white/30">
              
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
