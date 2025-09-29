import React, { useRef } from 'react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { gsap } from 'gsap';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const slides = [
  {
    title: 'Bid from Anywhere',
    desc: 'Join live auctions with just a click!',
    img: 'https://cdn.pixabay.com/photo/2024/07/13/07/40/cars-8891625_1280.jpg',
  },
  {
    title: 'Exclusive Collections',
    desc: 'Own rare and valuable items.',
    img: 'https://img.freepik.com/free-photo/view-vintage-objects-still-life_23-2150348530.jpg?uid=R192604016&ga=GA1.1.722525649.1747803576&semt=ais_hybrid&w=740',
  },
  {
    title: 'Global Marketplace',
    desc: 'Buy & sell with confidence worldwide.',
    img: 'https://jerrysantiquesandestates.com/wp-content/uploads/2023/05/The-4-Most-Popular-Collectible-Vintage-Items.jpg',
  },
];

const Banner = () => {
  const titleRef = useRef([]);
  const descRef = useRef([]);

  const onSlideChange = (swiper) => {
    const current = swiper.realIndex;

    gsap.fromTo(
      titleRef.current[current],
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
    );

    gsap.fromTo(
      descRef.current[current],
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.2 }
    );
  };

  return (
    <div className="relative w-full">
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        speed={900}
        effect="fade"
        modules={[Autoplay, Pagination, Navigation]}
        onSlideChange={onSlideChange}
        className="w-full h-screen"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="h-screen bg-cover bg-center flex items-center justify-center text-white"
              style={{ backgroundImage: `url(${slide.img})` }}
            >
              <div className="bg-black/50 p-8 rounded-xl text-center max-w-2xl">
                <h2
                  className="text-4xl font-bold mb-4"
                  ref={(el) => (titleRef.current[index] = el)}
                >
                  {slide.title}
                </h2>
                <p
                  className="text-lg"
                  ref={(el) => (descRef.current[index] = el)}
                >
                  {slide.desc}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20">
        <button className="btn btn-primary rounded-full bg-white text-black">
          Explore Auctions
        </button>
      </div>
    </div>
  );
};

export default Banner;



