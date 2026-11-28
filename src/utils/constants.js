


export const API_OPTIONS ={

    method: "GET",
    headers:{
        accept:"application/json",
        Authorization:"Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3YTQ4YTk4YTQ0MjZiNGVhMjc4ZmViNDZiY2ZjMWI0NCIsIm5iZiI6MTc5NTg2MTY5Mi40NDIsInN1YiI6IjZiMGFhY2JjOWYzMjNmYjcwZDYxNWYzYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.pWvZAPaLoPY_jgRf6h9ulDM7Jj-ZYdrF7aKmG3Q_lII"
    }
}


export const DEFAULT_AVATAR =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <rect width="100" height="100" rx="12" fill="#E50914"/>
      <circle cx="35" cy="38" r="6" fill="#FFFFFF"/>
      <circle cx="65" cy="38" r="6" fill="#FFFFFF"/>
      <path d="M 30 62 Q 50 78 70 62" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round"/>
    </svg>
  `);