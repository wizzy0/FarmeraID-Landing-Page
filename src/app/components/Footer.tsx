import { Sprout, Twitter, Linkedin, Github, Instagram } from 'lucide-react';

export function Footer() {
  const footerSections = [
    {
      title: 'Product',
      links: ['Features', 'Pricing', 'Technology', 'Integrations', 'API']
    },
    {
      title: 'Company',
      links: ['About', 'Blog', 'Careers', 'Press Kit', 'Partners']
    },
    {
      title: 'Resources',
      links: ['Documentation', 'Help Center', 'Guides', 'Community', 'Webinars']
    },
    {
      title: 'Legal',
      links: ['Privacy', 'Terms', 'Security', 'Compliance', 'Cookies']
    }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 bg-[#3dff28] rounded-lg">
                <Sprout className="w-6 h-6 text-gray-900" />
              </div>
              <span className="text-2xl">Farmera.id</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-xs">
              AI-powered smart hydroponic solutions for the modern farmer. 
              Grow smarter, farm better.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-[#3dff28] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#3dff28] transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#3dff28] transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#3dff28] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-sm mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href="#" 
                      className="text-sm text-gray-400 hover:text-[#3dff28] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © 2026 Farmera.id. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-gray-400 hover:text-[#3dff28] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-[#3dff28] transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
