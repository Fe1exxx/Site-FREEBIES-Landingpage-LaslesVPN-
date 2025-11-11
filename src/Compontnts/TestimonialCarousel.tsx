import { useState, useEffect } from 'react';
import woman1 from '../UsersIMG/woman1.png';
import man2 from '../UsersIMG/man2.png';
import man3 from '../UsersIMG/man3.png';
import { StarIcon } from '@heroicons/react/24/solid';

// ——————————————————————————————————————
// Типы и данные
// ——————————————————————————————————————

type Testimonial = {
  id: string;
  name: string;
  location: string;
  rating: number;
  avatarUrl: string;
  text: string;
};

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Viezh Robert',
    location: 'Warsaw, Poland',
    rating: 4.5,
    avatarUrl: man2,
    text: 'Wow... I am very happy to use this VPN, it turned out to be more than my expectations and so far there have been no problems. LaslesVPN always the best.',
  },
  {
    id: '2',
    name: 'Yessica Christy',
    location: 'Shanxi, China',
    rating: 4.5,
    avatarUrl: woman1,
    text: 'I like it because I like to travel far and still can connect with high speed.',
  },
  {
    id: '3',
    name: 'Kim Young Jou',
    location: 'Seoul, South Korea',
    rating: 4.5,
    avatarUrl: man3,
    text: 'This is very unusual for my business that currently requires a virtual private network that has high security.',
  },
  {
    id: '4',
    name: 'John Doe',
    location: 'New York, USA',
    rating: 5,
    avatarUrl: woman1,
    text: 'Best service I’ve ever used. Fast, reliable, and the support team is amazing.',
  },
  {
    id: '5',
    name: 'Anna Müller',
    location: 'Berlin, Germany',
    rating: 4,
    avatarUrl: man2,
    text: 'Perfect for remote work. No lag, no drops — just smooth connection.',
  },
  {
    id: '6',
    name: 'Kim Young Jou',
    location: 'Seoul, South Korea',
    rating: 4.5,
    avatarUrl: man3,
    text: 'This is very unusual for my business that currently requires a virtual private network that has high security.',
  },
  {
    id: '7',
    name: 'Anna Müller',
    location: 'Berlin, Germany',
    rating: 4,
    avatarUrl: man2,
    text: 'Perfect for remote work. No lag, no drops — just smooth connection.',
  },
];

// ——————————————————————————————————————
// Компонент
// ——————————————————————————————————————

export const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Адаптив: 3 на десктопе, 1 на мобилке
  const getItemsPerPage = () => (window.innerWidth >= 768 ? 3 : 1);
  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage());

  useEffect(() => {
    const handleResize = () => setItemsPerPage(getItemsPerPage());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalItems = testimonials.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const visibleItems = testimonials.slice(currentIndex, currentIndex + itemsPerPage);
  const currentPage = Math.floor(currentIndex / itemsPerPage);

  const goToPage = (page: number) => {
    const clampedPage = Math.max(0, Math.min(page, totalPages - 1));
    const newIndex = clampedPage * itemsPerPage;
    setCurrentIndex(newIndex);
  };

  const prev = () => goToPage(currentPage - 1);
  const next = () => goToPage(currentPage + 1);

  // useEffect(() => {
  //   const timer = setInterval(() => {
  //     goToPage(currentPage + 1);
  //   }, 3000);
  //   return () => clearInterval(timer);
  // }, [currentPage, itemsPerPage]);

  // ——————————————————————————————————————
  // Рендер
  // ——————————————————————————————————————

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          Trusted by Thousands of Happy Customers
        </h2>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          These are the stories of our customers who have joined us with great pleasure when using this feature.
        </p>
      </div>

      <div className="relative">
        <div className="flex gap-6 overflow-hidden justify-center">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 w-full max-w-[350px] flex-shrink-0 transition-transform duration-300 hover:shadow-md"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-4">
                <img
                  src={item.avatarUrl}
                  alt={`${item.name}'s avatar`}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-500">{item.location}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => {
                        const isFull = i < Math.floor(item.rating);
                        const isHalf = i === Math.floor(item.rating) && item.rating % 1 > 0;

                        return (
                          <StarIcon
                            key={i}
                            className={`w-4 h-4 ${isFull || isHalf
                                ? 'text-yellow-500'
                                : 'text-gray-300'
                              }`}
                          />
                        );
                      })}
                      <span className="ml-1 text-xs font-medium text-gray-700">
                        {item.rating}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed italic">
                &ldquo;{item.text}&rdquo;
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center mt-8">
          <div className="flex gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => goToPage(i)}
                className={`w-3 h-3 rounded-full hover:brightness-75 cursor-pointer transition-all ${i === currentPage ? 'bg-red-500' : 'bg-gray-300'
                  }`}
                aria-label={`Go to testimonial page ${i + 1}`}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={prev}
              disabled={currentPage === 0}
              className={`w-10 h-10 rounded-full cursor-pointer bg-white border border-gray-300 flex items-center justify-center shadow-sm transition-colors ${currentPage === 0
                  ? 'opacity-50 cursor-not-allowed'
                  : 'hover:bg-gray-50'
                }`}
              aria-label="Previous testimonials"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-5 h-5 text-gray-700"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={next}
              disabled={currentPage === totalPages - 1}
              className={`w-10 h-10 rounded-full cursor-pointer flex items-center justify-center shadow-sm transition-colors ${currentPage === totalPages - 1
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  : 'bg-red-500 text-white hover:bg-red-600'
                }`}
              aria-label="Next testimonials"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-5 h-5"
              >
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};