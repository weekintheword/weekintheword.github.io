/* ============================================================
   THE WEEK IN THE WORD — SITE CONFIG  ★ EDIT THIS ONE BLOCK ★
   ------------------------------------------------------------
   Every outward link that changes at launch lives here, and
   only here. On launch day, paste the real directory URLs
   into the empty values below and push — every Listen button
   and footer link on every page updates itself.

   A button whose URL is "" renders as "Available at launch".
   ============================================================ */
window.WITW_CONFIG = {
  /* Podcast directories — fill in when the show is live in each.
     Apple/Spotify/Amazon submissions happen after Episode 0
     publishes on Buzzsprout. */
  listen: {
    apple:   "",   // e.g. "https://podcasts.apple.com/us/podcast/the-week-in-the-word/id0000000000"
    spotify: "",   // e.g. "https://open.spotify.com/show/…"
    amazon:  "",   // e.g. "https://music.amazon.com/podcasts/…"
    youtube: "https://www.youtube.com/@WeekInTheWord"  // channel is live now
  },

  /* Email list / show notes on Substack.
     Placeholder until the publication exists — swap the whole
     URL if a custom domain is ever connected. */
  substack: "https://weekintheword.substack.com",

  /* Podcast RSS feed (Buzzsprout). Live the moment Episode 0
     publishes; returns 404 until then — that is expected. */
  rss: "https://feeds.buzzsprout.com/2670555.rss",

  /* ★ TRAILER / PREVIEW AUDIO — the homepage player reads its
     file from this ONE value. Currently a short voice preview
     cut from David & Sarah's audition samples (their real
     show voices). When the final trailer MP3 is ready, drop
     it in the repo (e.g. assets/audio/trailer.mp3) and change
     this value to its path or URL — nothing else to edit. */
  trailerAudio: "assets/audio/preview-david-and-sarah.mp3",

  /* Social profiles (live now). */
  social: {
    youtube:   "https://www.youtube.com/@WeekInTheWord",
    instagram: "https://www.instagram.com/weekintheword",
    threads:   "https://www.threads.net/@weekintheword",
    facebook:  "https://www.facebook.com/WeekInTheWord"
  }
};
