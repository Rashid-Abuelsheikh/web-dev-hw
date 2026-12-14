type CardProps = {
  title: string
  price: number
  features: string[]
  buttonText: string
  isOutline?: boolean
}

function Card({ title, price, features, buttonText }: CardProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white text-center shadow-sm">
      <div className="border-b border-gray-200 bg-gray-50 py-3">
        <h3 className="text-xl font-normal text-gray-800">{title}</h3>
      </div>

      <div className="p-6">
        <p className="mb-4 text-4xl font-semibold text-gray-900">
          ${price} <span className="text-2xl font-normal text-gray-500">/ mo</span>
        </p>

        <ul className="mb-6 space-y-1 text-sm text-gray-600">
          {features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>

        <button
          className={
               "w-full cursor-pointer rounded-md border border-blue-500 bg-white py-2 text-blue-600 hover:bg-blue-600 hover:text-white"
          }
        >
          {buttonText}
        </button>
      </div>
    </div>
  )
}

export default Card
