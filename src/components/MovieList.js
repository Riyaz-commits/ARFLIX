import React, { useRef, useEffect } from 'react'
import { MovieCard } from './MovieCard'

const MovieList = ({ title, movies ,showOverview }) => {
    const rowRef = useRef(null);
    const scrollSpeedRef = useRef(0);

    useEffect(() => {
        let animationFrameId;

        const autoScroll = () => {
            if (rowRef.current && scrollSpeedRef.current !== 0) {
                rowRef.current.scrollLeft += scrollSpeedRef.current;
            }
            animationFrameId = requestAnimationFrame(autoScroll);
        };

        animationFrameId = requestAnimationFrame(autoScroll);
        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    if (!movies) return null;

    // Desktop: Scroll horizontally using the vertical mouse wheel
    const handleWheel = (e) => {
        if (!rowRef.current) return;
        const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
        const canScrollLeft = scrollLeft > 0;
        const canScrollRight = scrollLeft + clientWidth < scrollWidth - 1;

        if ((e.deltaY > 0 && canScrollRight) || (e.deltaY < 0 && canScrollLeft)) {
            e.preventDefault();
            rowRef.current.scrollLeft += e.deltaY;
        }
    };

    // Desktop only: Detect cursor near left or right edge of the row
    const handleMouseMove = (e) => {
        if (window.matchMedia('(pointer: coarse)').matches || !rowRef.current) return;

        const { left, width } = rowRef.current.getBoundingClientRect();
        const cursorX = e.clientX - left;
        const edgeZone = width * 0.12;
        const maxSpeed = 12;

        if (cursorX > width - edgeZone) {
            const intensity = (cursorX - (width - edgeZone)) / edgeZone;
            scrollSpeedRef.current = Math.ceil(intensity * maxSpeed);
        } else if (cursorX < edgeZone) {
            const intensity = (edgeZone - cursorX) / edgeZone;
            scrollSpeedRef.current = -Math.ceil(intensity * maxSpeed);
        } else {
            scrollSpeedRef.current = 0;
        }
    };

    const handleMouseLeave = () => {
        scrollSpeedRef.current = 0;
    };

    return (
        <div className="px-4 md:px-6 text-white">
            <h1 className="text-base sm:text-lg md:text-2xl pt-3 md:pt-4 pb-1 font-semibold">
                {title}
            </h1>
            <div
                ref={rowRef}
                onWheel={handleWheel}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="overflow-x-auto touch-pan-x overscroll-x-contain py-3 md:py-6 px-2 -mx-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
                <div className="group flex gap-2.5 md:gap-4">
                    {movies.map((movie) => (
               <MovieCard key={movie.id || movie.title} posterPath={movie.poster_path} overview={showOverview ? movie.overview : undefined} />                    ))}
                </div>
            </div>
        </div>
    )
}

export default MovieList