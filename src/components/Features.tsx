export default function Features() {
  const features = [
    {
      title: 'Fast & Reliable',
      description: 'Lightning-fast performance with 99.9% uptime guarantee. Your business never sleeps, and neither do we.',
      icon: '⚡'
    },
    {
      title: 'Secure by Design',
      description: 'Enterprise-grade security with end-to-end encryption. Your data is protected at every layer.',
      icon: '🔒'
    },
    {
      title: 'Scalable Solutions',
      description: 'Grow from startup to enterprise without switching platforms. We scale with your ambitions.',
      icon: '📈'
    },
    {
      title: 'Expert Support',
      description: '24/7 dedicated support team ready to help. Real humans, real solutions, real fast.',
      icon: '💬'
    },
    {
      title: 'Easy Integration',
      description: 'Connect with your existing tools in minutes. Our API makes integration seamless and simple.',
      icon: '🔌'
    },
    {
      title: 'Data Analytics',
      description: 'Powerful insights to drive better decisions. Turn your data into your competitive advantage.',
      icon: '📊'
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Powerful features designed to help your business thrive in the digital age
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
