import { DollarSign, Gift, Truck, Phone } from 'lucide-react';

export default function PolicyHighlights() {
  const policies = [
    {
      icon: DollarSign,
      title: 'Money Return',
      desc: 'Back guarantee under 7 days.',
      bg: 'bg-orange-50',
      iconColor: 'text-orange-600',
    },
    {
      icon: Gift,
      title: 'Member Discount',
      desc: 'On every order over $2000',
      bg: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      icon: Truck,
      title: 'Home Delivery',
      desc: 'Free delivery to your home',
      bg: 'bg-teal-100',
      iconColor: 'text-teal-600',
    },
    {
      icon: Phone,
      title: '24/7 Support',
      desc: 'Dedicated support in 24hrs',
      bg: 'bg-pink-50',
      iconColor: 'text-pink-600',
    },
  ];

  return (
    <section className="bg-gray-50 py-8">
      <div className="container mx-auto px-4 content-max-width">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {policies.map((policy, index) => (
            <div
              key={index}
              className={`flex items-center gap-4 px-6 py-4 rounded-2xl ${policy.bg} shadow-sm`}
            >
              {/* Icon trong vòng tròn trắng */}
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-md">
                <policy.icon className={`w-6 h-6 ${policy.iconColor}`} />
              </div>

              {/* Text */}
              <div>
                <p className="font-semibold text-gray-800">{policy.title}</p>
                <p className="text-sm text-gray-600 mt-0.5">{policy.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}