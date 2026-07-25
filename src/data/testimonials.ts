export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Rajesh K.",
    role: "Driver",
    location: "Bangalore",
    quote:
      "My car broke down on the highway at 11 PM. Within 20 minutes, a mechanic was there. I didn't have to negotiate, didn't have to worry about cash. ClutchD just worked.",
    rating: 5,
    avatar: "/images/testimonials/rajesh.jpg",
  },
  {
    id: "t2",
    name: "Priya S.",
    role: "Mechanic",
    location: "Chennai",
    quote:
      "I used to spend hours quoting jobs on WhatsApp. Now my calendar fills itself, I get paid on time, and customers already trust me because of my rating. It changed my business.",
    rating: 5,
    avatar: "/images/testimonials/priya.jpg",
  },
  {
    id: "t3",
    name: "Anand T.",
    role: "Garage Owner",
    location: "Mumbai",
    quote:
      "We went from whiteboards and missed calls to a digital shop floor in three months. My team knows what to work on, inventory doesn't run out, and revenue is up 40%.",
    rating: 5,
    avatar: "/images/testimonials/anand.jpg",
  },
  {
    id: "t4",
    name: "Sneha M.",
    role: "Fleet Manager",
    location: "Delhi",
    quote:
      "Managing 80 delivery vehicles used to mean spreadsheets, phone calls, and constant firefighting. Now I see costs per vehicle, schedule maintenance proactively, and my downtime dropped by half.",
    rating: 4,
    avatar: "/images/testimonials/sneha.jpg",
  },
];
