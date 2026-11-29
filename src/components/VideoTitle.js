const VideoTitle = ({ title, overview }) => {
  return (
    <div className="absolute inset-0 z-10 flex h-full w-full flex-col justify-end bg-linear-to-t from-black via-black/40 to-transparent px-4 pb-4 text-white md:justify-center md:bg-linear-to-r md:from-black md:via-black/40 md:to-transparent md:px-12 md:pt-24 md:pb-0">
      <h1 className="max-w-xl text-xl font-bold tracking-tight text-white sm:text-3xl md:text-6xl">
        {title}
      </h1>

      <p className="mt-4 hidden max-w-md text-sm leading-relaxed text-white md:line-clamp-4 md:text-base">
        {overview}
      </p>

      <div className="mt-3 flex items-center gap-2.5 md:mt-5 md:gap-3">
        <button
          type="button"
          className="flex cursor-pointer items-center justify-center gap-1.5 rounded-md px-4 py-1.5 text-xs font-bold text-black transition hover:bg-white/80 active:scale-95 md:gap-2 md:bg-gray-500/60 md:px-10 md:py-3.5 md:text-lg md:font-semibold md:text-white md:backdrop-blur-xs md:hover:bg-gray-500/80 bg-white"
        >
          <svg
            className="h-3.5 w-3.5 fill-black md:h-6 md:w-6"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
          <span>Play</span>
        </button>

        <button
          type="button"
          className="flex cursor-pointer items-center justify-center gap-1.5 rounded-md bg-gray-500/70 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-xs transition hover:bg-gray-500/80 active:scale-95 md:gap-2 md:bg-gray-500/60 md:px-10 md:py-3.5 md:text-lg"
        >
          <span>More Info</span>
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;