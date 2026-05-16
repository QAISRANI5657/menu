export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sarah Mitchell",
    role: "Food Blogger",
    quote:
      "Every dish tells a story here. The ribeye was perfectly charred outside, blushing pink inside — absolute perfection. Urban Flame has redefined date night for us.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
  },
  {
    id: "t2",
    name: "James Chen",
    role: "Regular Guest",
    quote:
      "The atmosphere strikes that rare balance — upscale without being stuffy. Service is attentive, cocktails are inventive, and the burger might be the best in the city.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
  },
  {
    id: "t3",
    name: "Elena Rodriguez",
    role: "Event Planner",
    quote:
      "We've hosted three corporate dinners here. The team accommodates every detail, and guests always ask where we found such an incredible venue.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
  },
  {
    id: "t4",
    name: "David Okonkwo",
    role: "Chef Enthusiast",
    quote:
      "Chef Marcus understands fire like few others. The octopus starter alone is worth the trip — smoky, tender, and beautifully plated.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
  },
  {
    id: "t5",
    name: "Amanda Foster",
    role: "Local Resident",
    quote:
      "From brunch to late dinner, Urban Flame never disappoints. The burnt basque cheesecake is dangerously addictive — you've been warned!",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amanda",
  },
];
