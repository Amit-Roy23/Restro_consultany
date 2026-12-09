/**
 * Launch diary photos (from the client's "resto images" folder).
 *
 * One photo per moment — near-identical shots were removed — and every photo
 * is hand-cropped to 4:3, or 2:3 for the tall ones, so the grid stays even.
 * Ordered the way a launch actually happens.
 */
export type LaunchStage = "brand" | "training" | "trials" | "shoot" | "handover" | "opening";

export type LaunchPhoto = {
  src: string;
  width: number;
  height: number;
  stage: LaunchStage;
  /** 2:3 photo that spans two grid rows. */
  tall?: boolean;
  /** Spans both columns on phones (keeps an odd count even). */
  wideOnMobile?: boolean;
};

const dir = "/images/launches";

export const launchProjects: { id: string; columns: 2 | 3; photos: LaunchPhoto[] }[] = [
  {
    id: "floraforge",
    columns: 3,
    photos: [
      { src: `${dir}/floraforge-coming-soon.jpg`, width: 539, height: 809, stage: "brand", tall: true },
      { src: `${dir}/floraforge-training-1.jpg`, width: 1083, height: 812, stage: "training" },
      { src: `${dir}/floraforge-training-2.jpg`, width: 1072, height: 804, stage: "training" },
      { src: `${dir}/floraforge-recipe-trials.jpg`, width: 1082, height: 812, stage: "trials" },
      { src: `${dir}/floraforge-tasting.jpg`, width: 1078, height: 809, stage: "trials" },
      { src: `${dir}/floraforge-food-shoot.jpg`, width: 512, height: 769, stage: "shoot", tall: true },
      { src: `${dir}/floraforge-plated.jpg`, width: 996, height: 747, stage: "shoot" },
      { src: `${dir}/floraforge-handover.jpg`, width: 900, height: 675, stage: "handover" },
    ],
  },
  {
    id: "cafe",
    columns: 2,
    photos: [
      { src: `${dir}/cafe-welcome.jpg`, width: 1085, height: 814, stage: "opening", wideOnMobile: true },
      { src: `${dir}/cafe-handover.jpg`, width: 1036, height: 777, stage: "handover" },
      { src: `${dir}/cafe-certificate.jpg`, width: 1039, height: 779, stage: "handover" },
    ],
  },
];
