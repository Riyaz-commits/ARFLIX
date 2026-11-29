
export const API_OPTIONS ={
    method: "GET",
    headers:{
        accept:"application/json",
        Authorization:"Bearer " + process.env.REACT_APP_TMDB_KEY,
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


  export const IMG_CDN_URL="https://image.tmdb.org/t/p/w500/"


  export const SUPPORTED_LANGUAGES = [
  { identifier: "en", name: "English" },
  { identifier: "hindi", name: "हिन्दी (Hindi)" },
  { identifier: "spanish", name: "Español (Spanish)" },
  { identifier: "telugu", name: "తెలుగు (Telugu)" },
];




