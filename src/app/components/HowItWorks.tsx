import { Wifi, Brain, BarChart3, Rocket } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Wifi,
    title: 'Connect Your Sensors',
    description: 'Install IoT sensors throughout your hydroponic system. Our plug-and-play devices connect instantly to the cloud.'
  },
  {
    number: '02',
    icon: Brain,
    title: 'AI Learns Your Farm',
    description: 'Our AI analyzes your data and learns optimal conditions for your specific crops and environment.'
  },
  {
    number: '03',
    icon: BarChart3,
    title: 'Monitor & Optimize',
    description: 'Track real-time metrics, receive intelligent alerts, and get actionable insights to maximize yields.'
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Scale Your Success',
    description: 'Expand confidently with proven data-driven strategies and automated controls that grow with you.'
  }
];

export function HowItWorks() {
  return (
    <section className="bg-white py-24 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get started in minutes and transform your farm in four simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-[#3dff28]/40 to-transparent" />
              )}
              
              <div className="relative">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#3dff28]/10 rounded-2xl mb-6 relative">
                  <step.icon className="w-8 h-8 text-[#3dff28]" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#3dff28] rounded-full flex items-center justify-center text-gray-900 text-sm font-medium">
                    {step.number}
                  </div>
                </div>
                
                <h3 className="text-xl mb-3">
                  {step.title}
                </h3>
                
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
