// Archivo: js/GalleryCarousel.js

const { useState, useEffect, useRef } = React;

function GalleryCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemsPerSlide, setItemsPerSlide] = useState(3);
    const carouselRef = useRef(null);
    const autoplayRef = useRef(null);

    // Datos de la galería
    const galleryData = [
        {
            image: "https://www.dropbox.com/scl/fi/utpb1g2wck4a9f3la8fvz/bodaplaya.jpeg?rlkey=2c02jci4km4non687dvg2cjxp&st=xjce70qv&dl=1",
            title: "Boda González-Martínez",
            description: "150 invitados • Hotel Marriott",
            tag: "2024"
        },
        {
            image: "https://www.dropbox.com/scl/fi/5hzjhsfkb2xirmgfbdqbc/15anos.jpeg?rlkey=r449etoqg3u8e7lgtjkf1e739&st=7f4pl6xk&dl=1",
            title: "XV Años Sofía",
            description: "200 invitados • Salón Crystal",
            tag: "2024"
        },
        {
            image: "https://www.dropbox.com/scl/fi/1besaqqiw8i8fkeuq1eqt/corporativo.jpeg?rlkey=lh0dsa0n3ddc8sma5e5pcuddv&st=qv4xs65m&dl=1",
            title: "Evento corporativo TechCorp",
            description: "80 invitados • Centro de Convenciones",
            tag: "2023"
        },
        {
            image: "https://www.dropbox.com/scl/fi/8j80acg223nn4piykb923/50anos.jpeg?rlkey=by76jryq2eil28w89uw0fdb5b&st=izp7hfwm&dl=1",
            title: "Aniversario 50 años",
            description: "120 invitados • Jardín Privado",
            tag: "2024"
        },
        {
            image: "https://www.dropbox.com/scl/fi/a9g8s6ymsm2lm15io0j73/boda.jpeg?rlkey=964hc281s67mpau45l40862gg&st=4p3xr9u6&dl=1",
            title: "Boda destino",
            description: "100 invitados • Playa Escondida",
            tag: "2024"
        },
        {
            image: "https://www.dropbox.com/scl/fi/bnd7o7lrlb3ufuzrzyuqz/cumpleanos.jpeg?rlkey=w0bvx6b8qn5ul7zfq1uc4aav7&st=l3ujk7u9&dl=1",
            title: "Cumpleaños premium",
            description: "80 invitados • Terraza Vista",
            tag: "2024"
        }
    ];

    // Calcular items por slide según el tamaño de pantalla
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth <= 768) {
                setItemsPerSlide(1);
            } else if (window.innerWidth <= 1024) {
                setItemsPerSlide(2);
            } else {
                setItemsPerSlide(3);
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Calcular total de slides
    const totalSlides = Math.ceil(galleryData.length / itemsPerSlide);

    // Autoplay
    useEffect(() => {
        startAutoplay();
        return () => stopAutoplay();
    }, [currentIndex, totalSlides]);

    const startAutoplay = () => {
        stopAutoplay();
        autoplayRef.current = setInterval(() => {
            nextSlide();
        }, 4000);
    };

    const stopAutoplay = () => {
        if (autoplayRef.current) {
            clearInterval(autoplayRef.current);
        }
    };

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % totalSlides);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    };

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    // Calcular el offset para el transform
    const getTransformOffset = () => {
        const gap = 30;
        const containerWidth = carouselRef.current ? carouselRef.current.offsetWidth - 60 : 1340;

        let itemWidth;
        if (itemsPerSlide === 1) {
            itemWidth = containerWidth;
        } else if (itemsPerSlide === 2) {
            itemWidth = (containerWidth - gap) / 2;
        } else {
            itemWidth = (containerWidth - (gap * 2)) / 3;
        }

        return -(currentIndex * itemsPerSlide * (itemWidth + gap));
    };

    return (
        <div className="gallery-wrapper">
            <div className="gallery-grid" ref={carouselRef}>
                <div
                    className="gallery-carousel"
                    style={{ transform: `translateX(${getTransformOffset()}px)` }}
                    onMouseEnter={stopAutoplay}
                    onMouseLeave={startAutoplay}
                >
                    {galleryData.map((item, index) => (
                        <div key={index} className="gallery-item">
                            <img src={item.image} alt={item.title} />
                            <div className="gallery-overlay">
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                                <span className="gallery-tag">{item.tag}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Controles */}
            <div className="carousel-controls">
                <button
                    className="carousel-btn"
                    onClick={prevSlide}
                    aria-label="Anterior"
                >
                    &#8249;
                </button>
                <button
                    className="carousel-btn"
                    onClick={nextSlide}
                    aria-label="Siguiente"
                >
                    &#8250;
                </button>
            </div>

            {/* Indicadores */}
            <div className="carousel-indicators">
                {Array.from({ length: totalSlides }).map((_, index) => (
                    <span
                        key={index}
                        className={`indicator ${index === currentIndex ? 'active' : ''}`}
                        onClick={() => goToSlide(index)}
                    />
                ))}
            </div>
        </div>
    );
}

// Renderizar el componente
const galleryContainer = document.getElementById('gallery-react-container');
if (galleryContainer) {
    const root = ReactDOM.createRoot(galleryContainer);
    root.render(<GalleryCarousel />);
}