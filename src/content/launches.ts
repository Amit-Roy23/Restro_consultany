/**
 * Launch diary photos (from the client's "resto images" folder), grouped by
 * project and ordered the way a launch actually happens.
 */
export type LaunchStage = "brand" | "training" | "trials" | "shoot" | "handover" | "opening";

export type LaunchPhoto = { src: string; width: number; height: number; stage: LaunchStage };

const dir = "/images/launches";

export const launchProjects: { id: string; photos: LaunchPhoto[] }[] = [
  {
    id: "floraforge",
    photos: [
      { src: `${dir}/floraforge-coming-soon.jpg`, width: 620, height: 817, stage: "brand" },
      { src: `${dir}/floraforge-brand-counter.jpg`, width: 1097, height: 814, stage: "brand" },
      { src: `${dir}/floraforge-training-1.jpg`, width: 1097, height: 820, stage: "training" },
      { src: `${dir}/floraforge-training-2.jpg`, width: 1080, height: 819, stage: "training" },
      { src: `${dir}/floraforge-training-3.jpg`, width: 1099, height: 827, stage: "training" },
      { src: `${dir}/floraforge-recipe-trials.jpg`, width: 1094, height: 820, stage: "trials" },
      { src: `${dir}/floraforge-tasting.jpg`, width: 1094, height: 817, stage: "trials" },
      { src: `${dir}/floraforge-food-shoot.jpg`, width: 608, height: 777, stage: "shoot" },
      { src: `${dir}/floraforge-plated.jpg`, width: 1094, height: 815, stage: "shoot" },
      { src: `${dir}/floraforge-plated-2.jpg`, width: 612, height: 814, stage: "shoot" },
      { src: `${dir}/floraforge-handover.jpg`, width: 704, height: 474, stage: "handover" },
      { src: `${dir}/floraforge-handover-2.jpg`, width: 710, height: 468, stage: "handover" },
    ],
  },
  {
    id: "cafe",
    photos: [
      { src: `${dir}/cafe-welcome.jpg`, width: 1099, height: 822, stage: "opening" },
      { src: `${dir}/cafe-team.jpg`, width: 1093, height: 818, stage: "opening" },
      { src: `${dir}/cafe-opening.jpg`, width: 1049, height: 784, stage: "opening" },
      { src: `${dir}/cafe-handover.jpg`, width: 1050, height: 785, stage: "handover" },
      { src: `${dir}/cafe-certificate.jpg`, width: 1047, height: 789, stage: "handover" },
    ],
  },
];
