/*
 * Stock photography from Unsplash (free to use under the Unsplash License).
 * PLACEHOLDER: swap for our own photos of the team and of client work when we have them.
 */
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export type Photo = { src: string; alt: string; contain?: boolean };

/** CaringYard: gardens, lawns and gardeners at work. */
export const gardenPhotos = {
  lawn: { src: u("1683316924890-6a8c5ab10d29"), alt: "A gardener mowing a lawn" },
  digging: { src: u("1605117882932-f9e32b03fea9"), alt: "A gardener with a spade at work" },
  sod: { src: u("1734079692079-aae7e24a7035"), alt: "Hands pressing fresh turf into the soil" },
  overgrown: { src: u("1621272156568-7306716648df"), alt: "A wheelbarrow in a garden beside a small shed" },
  flowers: { src: u("1632161293871-cf2083474e34"), alt: "A garden full of flowering plants" },
  mower: { src: u("1458245201577-fc8a130b8829"), alt: "A lawnmower on freshly cut grass" },
} satisfies Record<string, Photo>;

/** People building software: used on the home page and about page. */
export const workPhotos = {
  pairing: { src: u("1629904853893-c2c8981a1dc5"), alt: "Two engineers working through code on large monitors" },
  team: { src: u("1522071820081-009f0129c71c"), alt: "A product team working together around laptops" },
  coding: { src: u("1551434678-e076c223a692"), alt: "An engineer writing code at a desk" },
  review: { src: u("1603201667230-bd139210db18"), alt: "Four people reviewing work on a laptop" },
} satisfies Record<string, Photo>;

