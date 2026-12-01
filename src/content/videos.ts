/**
 * Founder and team videos ("Meet the people behind Resto").
 *
 * Files live in `public/videos/` (MP4/H.264). Leave `src` undefined to show
 * the poster with "Video coming soon".
 */
export const videoStories = {
  founder: {
    src: "/videos/founder-message.mp4" as string | undefined,
    poster: {
      src: "/videos/founder-message-poster.jpg",
      alt: "S Das, founder of Resto Consultancy, in a restaurant kitchen",
    },
  },
  team: {
    src: "/videos/team-at-work.mp4" as string | undefined,
    poster: {
      src: "/videos/team-at-work-poster.jpg",
      alt: "Suto Café, a franchise outlet set up with Resto Consultancy",
    },
  },
};
