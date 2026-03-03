import { ArrowRight, Sprout } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-24 sm:py-32 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.green.50),white)] opacity-20" />
      <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-white shadow-xl shadow-[#3dff28]/10 ring-1 ring-[#3dff28]/5 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center" />
      
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <div className="flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3dff28]/10 border border-[#3dff28]/20 w-fit mb-6">
              <Sprout className="w-4 h-4 text-[#3dff28]" />
              <span className="text-sm text-gray-700">AI-Powered Smart Hydroponics</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight mb-6">
              Grow Smarter
              <span className="block text-[#3dff28]">Farm Better</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-xl">
              Transform your hydroponic farm with AI-driven insights, real-time IoT monitoring, 
              and automated controls for optimal crop yields.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-[#3dff28] text-gray-900 hover:bg-[#35e620] shadow-lg shadow-[#3dff28]/25"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-gray-300"
              >
                Watch Demo
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6">
              <div>
                <div className="text-3xl mb-1">99.8%</div>
                <div className="text-sm text-gray-600">Uptime</div>
              </div>
              <div>
                <div className="text-3xl mb-1">45%</div>
                <div className="text-sm text-gray-600">Higher Yield</div>
              </div>
              <div>
                <div className="text-3xl mb-1">70%</div>
                <div className="text-sm text-gray-600">Water Saved</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-[#3dff28]/20 ring-1 ring-[#3dff28]/10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1772075529477-326466ae250d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoeWRyb3BvbmljJTIwZmFybWluZyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcyMTkxMjg2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Hydroponic farming technology"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#3dff28] rounded-full blur-3xl opacity-30" />
            <div className="absolute -top-6 -left-6 w-40 h-40 bg-[#3dff28] rounded-full blur-3xl opacity-20" />
          </div>
        </div>
      </div>
    </section>
  );
}
