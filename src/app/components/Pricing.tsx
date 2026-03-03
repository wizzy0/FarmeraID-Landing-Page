import { Check } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

const plans = [
  {
    name: 'Starter',
    price: '49',
    description: 'Perfect for small-scale home growers',
    features: [
      'Up to 10 IoT sensors',
      'Basic analytics dashboard',
      'Mobile app access',
      'Email support',
      'Weekly reports'
    ],
    highlighted: false
  },
  {
    name: 'Professional',
    price: '149',
    description: 'For serious commercial operations',
    features: [
      'Unlimited IoT sensors',
      'Advanced AI analytics',
      'Priority mobile access',
      '24/7 priority support',
      'Real-time alerts',
      'Custom integrations',
      'API access'
    ],
    highlighted: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Tailored for large-scale farms',
    features: [
      'Everything in Professional',
      'Dedicated account manager',
      'Custom AI models',
      'On-site installation',
      'White-label options',
      'SLA guarantees'
    ],
    highlighted: false
  }
];

export function Pricing() {
  return (
    <section className="bg-white py-24 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the perfect plan for your hydroponic operation. All plans include a 14-day free trial.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={`p-8 ${
                plan.highlighted 
                  ? 'border-[#3dff28] shadow-2xl shadow-[#3dff28]/20 scale-105' 
                  : 'border-gray-200'
              }`}
            >
              {plan.highlighted && (
                <div className="text-center mb-4">
                  <span className="inline-block px-4 py-1 bg-[#3dff28] text-gray-900 rounded-full text-sm">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl mb-2">{plan.name}</h3>
                <div className="mb-2">
                  {plan.price === 'Custom' ? (
                    <span className="text-4xl">Custom</span>
                  ) : (
                    <>
                      <span className="text-5xl">${plan.price}</span>
                      <span className="text-gray-600">/month</span>
                    </>
                  )}
                </div>
                <p className="text-gray-600 text-sm">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    <div className={`mt-0.5 p-0.5 rounded-full ${
                      plan.highlighted ? 'bg-[#3dff28]' : 'bg-gray-200'
                    }`}>
                      <Check className={`w-4 h-4 ${
                        plan.highlighted ? 'text-white' : 'text-gray-600'
                      }`} />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                className={`w-full ${
                  plan.highlighted 
                    ? 'bg-[#3dff28] text-gray-900 hover:bg-[#35e620] shadow-lg shadow-[#3dff28]/25' 
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}
                size="lg"
              >
                {plan.price === 'Custom' ? 'Contact Sales' : 'Start Free Trial'}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
