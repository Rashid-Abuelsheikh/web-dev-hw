import './App.css'
import Nav from './Nav'
import Card from './Card'

function App() {
  const plans = [
    {
      id: 1,
      title: 'Free',
      price: 0,
      features: [
        '10 users included',
        '2 GB of storage',
        'Email support',
        'Help center access',
      ],
      buttonText: 'Sign up for free',
    },
    {
      id: 2,
      title: 'Pro',
      price: 15,
      features: [
        '20 users included',
        '10 GB of storage',
        'Priority email support',
        'Help center access',
      ],
      buttonText: 'Get started',
    },
    {
      id: 3,
      title: 'Enterprise',
      price: 29,
      features: [
        '30 users included',
        '15 GB of storage',
        'Phone and email support',
        'Help center access',
      ],
      buttonText: 'Contact us',
    },
  ]

  return (
    <>
      <Nav />

      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h1 className="mb-3 text-4xl font-semibold text-gray-900">Pricing</h1>
          <p className="text-base text-gray-500">
            Quickly build an effective pricing table for your potential customers
            with this Bootstrap example. Its built with default Bootstrap
            components and utilities with little customization.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              title={plan.title}
              price={plan.price}
              features={plan.features}
              buttonText={plan.buttonText}
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default App
