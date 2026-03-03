import { ArrowRight, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function CTA() {
  return (
    <section className="relative bg-gray-900 py-24 px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#3dff28_0%,transparent_70%)] opacity-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#3dff28] rounded-full blur-3xl opacity-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#3dff28] rounded-full blur-3xl opacity-10" />
      
      <div className="relative mx-auto max-w-4xl text-center">
        <h2 className="text-4xl sm:text-5xl text-white mb-6">
          Ready to Transform Your Farm?
        </h2>
        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          Join thousands of farmers who are already growing smarter with Farmera.id. 
          Start your free trial today, no credit card required.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <div className="relative w-full sm:w-96">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input 
              type="email" 
              placeholder="Enter your email"
              className="pl-12 h-14 bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:bg-white/20"
            />
          </div>
          <Button 
            size="lg" 
            className="bg-[#3dff28] text-gray-900 hover:bg-[#35e620] shadow-lg shadow-[#3dff28]/25 h-14 px-8"
          >
            Get Started Free
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        <p className="text-sm text-gray-400">
          14-day free trial • No credit card required • Cancel anytime
        </p>
      </div>
    </section>
  );
}
