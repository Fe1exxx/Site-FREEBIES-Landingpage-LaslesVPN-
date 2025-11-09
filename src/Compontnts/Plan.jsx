import Box1 from '../img/Box1.png';
import Box2 from '../img/Box2.png';
import Box3 from '../img/Box3.png';

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="shrink-0">
    <g fill="none">
      <circle cx="12" cy="12" r="8" fill="#2FAB73" fillOpacity="0.25" />
      <path
        stroke="#2FAB73"
        strokeLinecap="round"
        strokeWidth="1.2"
        d="m8.5 11l2.293 2.293a1 1 0 0 0 1.414 0L19.5 6"
      />
    </g>
  </svg>
);

function Card({ icon, title, features, price, isPremium = false }) {
  return (
    <article
      className={`w-72 h-160 p-6 border rounded-2xl m-auto bg-white flex flex-col justify-between transition-all ${
        isPremium ? 'border-[#f53855] shadow-md' : 'border-[#DDDDDD]'
      }`}
    >
      <div className="flex flex-col items-center">
        <img src={icon} alt="" className="h-24 mb-4" />
        <h3 className="text-xl font-bold mb-4 text-center">{title}</h3>

        <ul className="space-y-3 w-full">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <CheckIcon />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto">
        {price === 0 ? (
          <h4 className="text-2xl font-bold text-center">Free</h4>
        ) : (
          <h4 className="text-2xl font-bold text-center">${price} <span className="text-base font-normal">/ mo</span></h4>
        )}

        <div className="mt-4">
          <button
            className={`w-full py-2.5 rounded-full font-bold transition-all border cursor-pointer border-[#f53855] text-[#f53855] hover:bg-[#ffecec]
            }`}
          >
            Select
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Plan() {
  return (
    <section className="bg-[#fbfbfb] py-16">
      <div className="max-w-284 m-auto px-4">
        <h2 className="text-center text-4xl font-bold mb-4">Choose Your Plan</h2>
        <p className="text-center text-[#4f5665] mb-12 max-w-2xl mx-auto text-xl">
          Let's choose the package that is best for you and explore it happily and cheerfully.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-8">
          <Card
            icon={Box1}
            title="Free Plan"
            features={[
              'Unlimited Bandwidth',
              'Encrypted Connection',
              'No Traffic Logs',
              'Works on All Devices'
            ]}
            price={0}
          />
          <Card
            icon={Box2}
            title="Standard Plan"
            features={[
              'Unlimited Bandwidth',
              'Encrypted Connection',
              'Yes Traffic Logs',
              'Works on All Devices',
              'Connect Anywhere'
            ]}
            price={9}
          />
          <Card
            icon={Box3}
            title="Premium Plan"
            features={[
              'Unlimited Bandwidth',
              'Encrypted Connection',
              'Yes Traffic Logs',
              'Works on All Devices',
              'Connect Anywhere',
              'Get New Features'
            ]}
            price={12}
            isPremium={true}
          />
        </div>
      </div>
    </section>
  );
}