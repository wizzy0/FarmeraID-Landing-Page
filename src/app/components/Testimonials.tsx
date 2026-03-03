import { Star } from 'lucide-react';
import { Card } from './ui/card';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Commercial Farmer',
    company: 'GreenLeaf Farms',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    content: 'Farmera.id transformed our operation completely. We increased yields by 40% while reducing water usage. The AI insights are game-changing.',
    rating: 5
  },
  {
    name: 'Michael Chen',
    role: 'Urban Farmer',
    company: 'CityGrow',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    content: 'The real-time monitoring gives me peace of mind. I can manage my entire hydroponic setup from my phone. Setup was incredibly easy.',
    rating: 5
  },
  {
    name: 'Emily Rodriguez',
    role: 'Agricultural Consultant',
    company: 'AgriTech Solutions',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    content: 'I recommend Farmera.id to all my clients. The platform is intuitive, powerful, and the support team is exceptional. Worth every penny.',
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section className="bg-gray-50 py-24 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl mb-4">
            Trusted by Farmers
            <span className="block text-[#3dff28]">Worldwide</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See what our customers have to say about transforming their farms with Farmera.id
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="p-8 bg-white border-gray-200 hover:border-[#3dff28]/40 transition-all duration-300 hover:shadow-xl"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#3dff28] text-[#3dff28]" />
                ))}
              </div>
              
              <p className="text-gray-700 mb-6">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-[#3dff28]">{testimonial.company}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
