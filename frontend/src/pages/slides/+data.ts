import { getAllSlides, type Slide } from "@/utils/slides";

export type Data = {
  slides: Slide[];
};

export default function data(): Data {
  return {
    slides: getAllSlides(),
  };
}
