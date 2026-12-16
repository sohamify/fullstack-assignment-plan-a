/** Fictional patient reviews. */

export type Review = {
  id: number;
  name: string;
  area: string;
  rating: 1 | 2 | 3 | 4 | 5;
  treatment: string;
  text: string;
};

export const reviews: Review[] = [
  {
    id: 1,
    name: "Aditi K.",
    area: "Kothrud",
    rating: 5,
    treatment: "Root canal",
    text: "I was dreading my root canal, but Dr. Nilanjana explained every step and I honestly felt nothing. Done in one sitting and the follow-up call the next day was a lovely touch.",
  },
  {
    id: 2,
    name: "Rohan P.",
    area: "Karve Nagar",
    rating: 5,
    treatment: "Clear aligners",
    text: "Eight months into aligners and my teeth look completely different. The digital preview at the first visit sold me, and the reviews every six weeks are always on time.",
  },
  {
    id: 3,
    name: "Meera S.",
    area: "Warje",
    rating: 5,
    treatment: "Kids' dentistry",
    text: "My six-year-old actually asks when the next dentist visit is. The staff are patient with children and the clinic is spotless.",
  },
  {
    id: 4,
    name: "Sanjay D.",
    area: "Erandwane",
    rating: 4,
    treatment: "Dental implant",
    text: "Clear pricing up front with no surprises. The implant feels like my own tooth. Evening slots made it easy to fit around work.",
  },
];
