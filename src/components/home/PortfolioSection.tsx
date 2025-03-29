'use client'

import React, { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import AnimatedHeadline from '../ui/AnimatedHeadline'

// Gallery Lightbox component with tablet optimization
const GalleryLightbox = ({ 
  isOpen, 
  onClose, 
  images,
  initialIndex = 0
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  images: Array<{src: string; title: string}>;
  initialIndex?: number;
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  
  // Reset to initial index when opening
  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
    }
  }, [isOpen, initialIndex]);
  
  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goToNext();
      if (e.key === 'ArrowLeft') goToPrevious();
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);
  
  // Handle touch swipe for tablet
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  
  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };
  
  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    
    const diffX = touchStartX.current - touchEndX.current;
    
    // Swipe threshold of 50px
    if (Math.abs(diffX) > 50) {
      if (diffX > 0) {
        // Swipe left, go next
        goToNext();
      } else {
        // Swipe right, go previous
        goToPrevious();
      }
    }
    
    // Reset values
    touchStartX.current = null;
    touchEndX.current = null;
  };
  
  if (!isOpen) return null;
  
  const currentImage = images[currentIndex];
  
  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };
  
  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };
  
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center p-4"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Close button - improved for tablet */}
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 md:top-6 md:right-6 bg-white bg-opacity-20 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-white text-2xl md:text-3xl hover:bg-opacity-30 transition-colors duration-300"
        aria-label="Close lightbox"
      >
        &times;
      </button>
      
      {/* Image count indicator - easier to see on tablets */}
      <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
        {currentIndex + 1} / {images.length}
      </div>
      
      {/* Navigation buttons - larger for tablet touch */}
      {images.length > 1 && (
        <>
          <button 
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center text-white transition-colors z-20"
            aria-label="Previous image"
          >
            <i className="fas fa-chevron-left text-xl md:text-2xl"></i>
          </button>
          
          <button 
            onClick={goToNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center text-white transition-colors z-20"
            aria-label="Next image"
          >
            <i className="fas fa-chevron-right text-xl md:text-2xl"></i>
          </button>
        </>
      )}
      
      {/* Image container */}
      <div className="max-w-4xl max-h-full">
        <div className="relative h-[70vh] md:h-[70vh] w-full">
          <Image 
            src={currentImage.src} 
            alt={currentImage.title}
            fill={true}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
            style={{ objectFit: 'contain' }}
          />
        </div>
        
        {/* Image info */}
        <div className="text-white mt-4 text-center">
          <h3 className="text-xl font-bold">{currentImage.title}</h3>
          <p className="text-gray-300 text-sm mt-2 hidden md:block">
            Geser untuk melihat gambar lainnya
          </p>
        </div>
      </div>
      
      {/* Swipe hint for tablet */}
      <div className="fixed bottom-6 left-0 right-0 flex justify-center pointer-events-none md:block hidden">
        <div className="bg-black bg-opacity-50 text-white px-4 py-2 rounded-full text-sm animate-fade-out">
          Geser untuk navigasi
        </div>
      </div>
    </div>
  )
}

// Portfolio Item with Image Component - Tablet optimized
const PortfolioItemImage = ({ 
  image, 
  title, 
  category, 
  onViewGallery
}: {
  image: string;
  title: string;
  category: string;
  onViewGallery: () => void;
}) => {
  return (
    <div className="relative group animate-fade-in-up">
      {/* Main Image - Adjustable height for tablet */}
      <div className="relative h-[400px] md:h-[350px] lg:h-[400px] w-full">
        <Image 
          src={image} 
          alt={title}
          fill={true}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          style={{ objectFit: 'cover' }}
        />
      </div>
      
      {/* View Gallery button - improved for tablet touch */}
      <button
        className="absolute top-4 left-4 bg-primary text-white p-5 md:p-6 z-10 hover:bg-secondary transition-colors md:rounded-lg"
        onClick={onViewGallery}
      >
        <i className="fas fa-images text-lg md:text-xl"></i>
      </button>
      
      {/* Title overlay for tablet */}
      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 p-4 transform translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 md:block hidden">
        <h3 className="text-white font-semibold text-lg">{title}</h3>
        <p className="text-secondary text-sm">{category}</p>
      </div>
      
      {/* Image Click Area */}
      <div 
        className="absolute inset-0 cursor-pointer" 
        onClick={onViewGallery}
      ></div>
    </div>
  )
}

// Portfolio Item Text Box Component - Tablet optimized
const PortfolioItemText = ({ 
  category, 
  title, 
  description,
  animationDelay = 0
}: {
  category: string;
  title: string;
  description: string;
  animationDelay?: number;
}) => {
  return (
    <div 
      className="bg-primary p-8 md:p-6 lg:p-8 h-full flex flex-col justify-center animate-fade-in-up" 
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      <span className="text-secondary text-sm font-medium tracking-wide mb-2">{category}</span>
      <h4 className="text-white text-xl md:text-xl lg:text-2xl font-bold mb-4">{title}</h4>
      <p className="text-white/80 text-base md:text-sm lg:text-base">{description}</p>
    </div>
  )
}

const PortfolioSection = () => {
  // State untuk gallery lightbox
  const [galleryLightbox, setGalleryLightbox] = useState({ 
    isOpen: false,
    category: '',
    images: [] as Array<{src: string; title: string}>,
    initialIndex: 0
  });
  
  // Fungsi untuk membuka gallery lightbox
  const openGalleryLightbox = (category: string, initialIndex: number = 0) => {
    // Temukan semua gambar dari kategori yang dipilih
    const categoryImages = galleryData[category] || [];
    
    setGalleryLightbox({ 
      isOpen: true, 
      category,
      images: categoryImages,
      initialIndex
    });
  };
  
  // Fungsi untuk menutup gallery lightbox
  const closeGalleryLightbox = () => {
    setGalleryLightbox({ ...galleryLightbox, isOpen: false });
  };

  // Galeri data berdasarkan kategori
  const galleryData: Record<string, Array<{src: string; title: string}>> = {
    'Plafon': [
      { src: '/images/section/porto/plafon.jpg', title: 'Plafon Gypsum' },
      { src: '/images/section/porto/plafon-2.jpg', title: 'Plafon Gypsum' },
      { src: '/images/section/porto/plafon-3.jpg', title: 'Plafon Gypsum' },
      { src: '/images/section/porto/plafon-4.jpg', title: 'Plafon Gypsum' },
      { src: '/images/section/porto/plafon-5.jpg', title: 'Plafon Gypsum' },
      { src: '/images/section/porto/plafon-6.jpg', title: 'Plafon Gypsum' }
    ],
    'Kitchen Set': [
      { src: '/images/section/porto/kitchen.jpg', title: 'Kitchen Set Minimalis' },
      { src: '/images/section/porto/kitchen-2.jpg', title: 'Kitchen Set Minimalis' },
      { src: '/images/section/porto/kitchen-3.jpg', title: 'Kitchen Set Minimalis' },
      { src: '/images/section/porto/kitchen-4.jpg', title: 'KKitchen Set Minimalis' },
      { src: '/images/section/porto/kitchen-5.jpg', title: 'KKitchen Set Minimalis' }
    ],
    'Wall Moulding ': [
      { src: '/images/section/porto/wall-5.jpg', title: 'Wall Moulding' },
      { src: '/images/section/porto/wall-2.jpg', title: 'Wall Moulding' },
      { src: '/images/section/porto/wall-3.jpg', title: 'Wall Moulding' },
      { src: '/images/section/porto/wall-4.jpg', title: 'Wall Moulding' }
    ],
    'Partisi': [
      { src: '/images/section/porto/partisi.jpg', title: 'Partisi Penyekat Ruangan' },
      { src: '/images/section/porto/partisi-2.jpg', title: 'Partisi Penyekat Ruangan' },
      { src: '/images/section/porto/partisi-3.jpg', title: 'Partisi Penyekat Ruangan' },
      { src: '/images/section/porto/partisi-4.jpg', title: 'Partisi Penyekat Ruangan' }
    ]
  };

  // Portfolio Items Data
  const portfolioItems = [
    {
      type: 'image',
      image: '/images/section/porto/plafon.jpg',
      title: 'Plafon Gypsum Minimalis',
      category: 'Plafon',
    },
    {
      type: 'text',
      title: 'Desain Plafon Modern',
      category: 'Plafon',
      description: 'Menampilkan plafon gypsum dengan desain modern yang elegan dan memaksimalkan kesan luas pada ruangan.'
    },
    {
      type: 'image',
      image: '/images/section/porto/kitchen.jpg',
      title: 'Kitchen Set Minimalis',
      category: 'Kitchen Set',
    },
    {
      type: 'text',
      title: 'Kitchen Set Custom',
      category: 'Kitchen Set',
      description: 'Desain kitchen set yang disesuaikan dengan kebutuhan dan ruang dapur, menggunakan material berkualitas tinggi.'
    },
    {
      type: 'image',
      image: '/images/section/porto/wall.jpg',
      title: 'Backdrop TV Minimalis',
      category: 'Wall Moulding ',
    },
    {
      type: 'text',
      title: 'Wall Moulding & Ruang Tamu Modern',
      category: 'Wall Moulding',
      description: 'Wall moulding yang memberikan aksen menarik pada dinding ruangan Anda.'
    },
    {
      type: 'image',
      image: '/images/section/porto/partisi.jpg',
      title: 'Partisi Penyekat Ruangan',
      category: 'Partisi',
    },
    {
      type: 'text',
      title: 'Partisi Penyekat Ruangan',
      category: 'Partisi',
      description: 'Solusi cerdas untuk memisahkan area tanpa mengurangi kesan luas dengan desain partisi yang fungsional.'
    }
  ];

  return (
    <section className="py-24 md:py-20 lg:py-24 px-4">
      <div className="container mx-auto">
        {/* Section Heading - Tablet optimized */}
        <div className="text-center mb-12 md:mb-10 lg:mb-12">
          <span className="text-secondary text-sm tracking-wider uppercase animate-fade-in-up">
            Portofolio Kami
          </span>
          
          <AnimatedHeadline 
            beforeText="Hasil"
            highlightedText="Karya Terbaik"
            rotatingText={["Minimalis", "Modern", "Elegan"]}
            afterText="Dari Kami"
            className="text-3xl md:text-3xl lg:text-4xl mx-auto animate-fade-in-up"
            tag="h2"
          />
          
          <p className="max-w-2xl mx-auto mt-4 md:mt-3 lg:mt-4 animate-fade-in-up">
            Berikut adalah beberapa contoh hasil karya SENI RUANG MINIMALIS PEKALONGAN yang telah kami kerjakan dengan penuh dedikasi dan kualitas terbaik.
          </p>
        </div>
        
        {/* Portfolio Grid - Tablet optimized spacing */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 md:gap-2 lg:gap-0">
          {/* Row 1 */}
          <div className="col-span-1 lg:col-span-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 md:gap-2 lg:gap-0 mb-0 md:mb-2 lg:mb-0">
            {portfolioItems.slice(0, 4).map((item, index) => (
                item.type === 'image' ? (
                  <PortfolioItemImage 
                    key={index}
                    image={item.image!}
                    title={item.title}
                    category={item.category}
                    onViewGallery={() => openGalleryLightbox(item.category, 0)}
                  />
                ) : (
                  <PortfolioItemText
                    key={index}
                    category={item.category}
                    title={item.title}
                    description={item.description || ''}
                    animationDelay={200 * (index % 4)}
                  />
                )
              ))}
          </div>
          
          {/* Row 2 */}
          <div className="col-span-1 lg:col-span-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 md:gap-2 lg:gap-0">
            {portfolioItems.slice(4, 8).map((item, index) => (
                item.type === 'image' ? (
                  <PortfolioItemImage 
                    key={index + 4}
                    image={item.image!}
                    title={item.title}
                    category={item.category}
                    onViewGallery={() => openGalleryLightbox(item.category, 0)}
                  />
                ) : (
                  <PortfolioItemText
                    key={index + 4}
                    category={item.category}
                    title={item.title}
                    description={item.description || ''}
                    animationDelay={200 * (index % 4)}
                  />
                )
              ))}
          </div>
        </div>
      </div>
      
      {/* Gallery Lightbox - Tablet optimized */}
      <GalleryLightbox 
        isOpen={galleryLightbox.isOpen}
        onClose={closeGalleryLightbox}
        images={galleryLightbox.images}
        initialIndex={galleryLightbox.initialIndex}
      />
    </section>
  )
}

export default PortfolioSection

// Tambahkan animasi fade-out ke globals.css
/*
@keyframes fadeOut {
  0% { opacity: 1; }
  50% { opacity: 1; }
  100% { opacity: 0; }
}

.animate-fade-out {
  animation: fadeOut 3s forwards;
}
*/