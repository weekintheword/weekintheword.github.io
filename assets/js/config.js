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
    apple:   "https://podcasts.apple.com/us/podcast/week-in-the-word/id6845307015",   // live 2026-12-16
    spotify: "https://open.spotify.com/show/4t2L84s5grOJriduuymmvK",   // live 2026-12-15
    amazon:  "https://music.amazon.com/podcasts/c8f0b80c-cddd-43b5-9f9d-d69ee48b381c",   // live 2026-12-15
    youtube: "https://www.youtube.com/@WeekInTheWord"  // channel is live now
  },

  /* Email list / show notes on Substack.
     Placeholder until the publication exists — swap the whole
     URL if a custom domain is ever connected. */
  substack: "https://weekintheword.substack.com",

  /* Podcast RSS feed (Buzzsprout). Live the moment Episode 0
     publishes; returns 404 until then — that is expected. */
  rss: "https://feeds.buzzsprout.com/2670555.rss",

  /* ★ LAUNCH TRAILER — the homepage player card is a static
     YouTube embed in index.html (video ID wcmE-TdpI_Y, the
     dark launch trailer — Trailer 1A — published 2026-12-14). It is NOT driven by
     this config. To swap in a future trailer, change the video
     ID in that iframe's src — nothing else to edit. */

  /* Social profiles (live now). */
  social: {
    youtube:   "https://www.youtube.com/@WeekInTheWord",
    instagram: "https://www.instagram.com/weekintheword",
    threads:   "https://www.threads.net/@weekintheword",
    facebook:  "https://www.facebook.com/WeekInTheWord"
  }
};
