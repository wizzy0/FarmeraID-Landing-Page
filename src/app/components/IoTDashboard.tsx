import { useState, useEffect } from 'react';
import { Droplets, Thermometer, Zap, Wifi } from 'lucide-react';
import { Card } from './ui/card';

// Generate realistic IoT data
const generateDataPoint = (baseValue: number, variance: number) => {
  return baseValue + (Math.random() - 0.5) * variance;
};

export function IoTDashboard() {
  const [currentValues, setCurrentValues] = useState({
    temperature: 24.5,
    humidity: 68,
    ph: 6.2,
    light: 92
  });

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setCurrentValues(prev => ({
        temperature: Math.max(20, Math.min(28, prev.temperature + (Math.random() - 0.5) * 0.5)),
        humidity: Math.max(55, Math.min(75, prev.humidity + (Math.random() - 0.5) * 2)),
        ph: Math.max(5.5, Math.min(7.0, prev.ph + (Math.random() - 0.5) * 0.1)),
        light: Math.max(85, Math.min(100, prev.light + (Math.random() - 0.5) * 3))
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-white py-24 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3dff28]/10 border border-[#3dff28]/20 mb-4">
            <Wifi className="w-4 h-4 text-[#3dff28]" />
            <span className="text-sm text-gray-700">Real-Time IoT Monitoring</span>
          </div>
          <h2 className="text-4xl sm:text-5xl mb-4">
            Complete Farm Intelligence
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Monitor every aspect of your hydroponic system with precision sensors and AI-powered analytics
          </p>
        </div>

        {/* Real-time metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 border-[#3dff28]/20 hover:border-[#3dff28]/40 transition-all duration-300 hover:shadow-lg hover:shadow-[#3dff28]/10">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-[#3dff28]/10 rounded-lg">
                <Thermometer className="w-6 h-6 text-[#3dff28]" />
              </div>
              <div className="h-2 w-2 bg-[#3dff28] rounded-full animate-pulse" />
            </div>
            <div className="text-3xl mb-1">{currentValues.temperature.toFixed(1)}°C</div>
            <div className="text-sm text-gray-600">Temperature</div>
            <div className="mt-2 text-xs text-[#3dff28]">Optimal Range</div>
          </Card>

          <Card className="p-6 border-[#3dff28]/20 hover:border-[#3dff28]/40 transition-all duration-300 hover:shadow-lg hover:shadow-[#3dff28]/10">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-[#3dff28]/10 rounded-lg">
                <Droplets className="w-6 h-6 text-[#3dff28]" />
              </div>
              <div className="h-2 w-2 bg-[#3dff28] rounded-full animate-pulse" />
            </div>
            <div className="text-3xl mb-1">{currentValues.humidity.toFixed(0)}%</div>
            <div className="text-sm text-gray-600">Humidity</div>
            <div className="mt-2 text-xs text-[#3dff28]">Optimal Range</div>
          </Card>

          <Card className="p-6 border-[#3dff28]/20 hover:border-[#3dff28]/40 transition-all duration-300 hover:shadow-lg hover:shadow-[#3dff28]/10">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-[#3dff28]/10 rounded-lg">
                <Zap className="w-6 h-6 text-[#3dff28]" />
              </div>
              <div className="h-2 w-2 bg-[#3dff28] rounded-full animate-pulse" />
            </div>
            <div className="text-3xl mb-1">{currentValues.ph.toFixed(1)}</div>
            <div className="text-sm text-gray-600">pH Level</div>
            <div className="mt-2 text-xs text-[#3dff28]">Optimal Range</div>
          </Card>

          <Card className="p-6 border-[#3dff28]/20 hover:border-[#3dff28]/40 transition-all duration-300 hover:shadow-lg hover:shadow-[#3dff28]/10">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-[#3dff28]/10 rounded-lg">
                <Zap className="w-6 h-6 text-[#3dff28]" />
              </div>
              <div className="h-2 w-2 bg-[#3dff28] rounded-full animate-pulse" />
            </div>
            <div className="text-3xl mb-1">{currentValues.light.toFixed(0)}%</div>
            <div className="text-sm text-gray-600">Light Intensity</div>
            <div className="mt-2 text-xs text-[#3dff28]">Optimal Range</div>
          </Card>
        </div>
      </div>
    </section>
  );
}