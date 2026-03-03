import { Brain, CloudRain, Cpu, LineChart, Shield, Smartphone } from 'lucide-react';
import { Card } from './ui/card';

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Optimization',
    description: 'Machine learning algorithms analyze your farm data to predict optimal growing conditions and maximize yields.'
  },
  {
    icon: Smartphone,
    title: 'Mobile Control',
    description: 'Monitor and control your entire hydroponic system from anywhere using our intuitive mobile app.'
  },
  {
    icon: CloudRain,
    title: 'Smart Irrigation',
    description: 'Automated nutrient delivery system adjusts water and nutrient levels based on real-time plant needs.'
  },
  {
    icon: LineChart,
    title: 'Advanced Analytics',
    description: 'Comprehensive data insights help you track growth patterns, identify issues, and improve efficiency.'
  },
  {
    icon: Cpu,
    title: 'IoT Integration',
    description: 'Seamlessly connect all your sensors and devices for complete farm automation and monitoring.'
  },
  {
    icon: Shield,
    title: 'Predictive Alerts',
    description: 'Get notified before problems occur with AI-driven predictive maintenance and issue detection.'
  }
];

export function Features() {
  return (
    <section className="bg-gray-50 py-24 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl mb-4">
            Everything You Need to
            <span className="block text-[#3dff28]">Scale Your Farm</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Powerful features designed for modern hydroponic farmers who demand precision and efficiency
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-8 bg-white border-gray-200 hover:border-[#3dff28]/40 transition-all duration-300 hover:shadow-xl hover:shadow-[#3dff28]/10 group"
            >
              <div className="mb-6 inline-flex p-4 bg-[#3dff28]/10 rounded-xl group-hover:bg-[#3dff28]/20 transition-colors duration-300">
                <feature.icon className="w-8 h-8 text-[#3dff28]" />
              </div>
              <h3 className="text-xl mb-3 group-hover:text-[#3dff28] transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
