export type EventItem = { 
    image: string; 
    title: string; 
    slug: string; 
    location: string; 
    date: string; 
    time: string; 
};

export const events: EventItem[] = [
  {
    image: "/images/event1.png",
    title: "React Summit US 2025",
    slug: "react-summit-us-2025",
    location: "San Francisco, CA, USA",
    date: "2025-11-07",
    time: "09:00 AM",
  },
  {
    image: "/images/event2.png",
    title: "KubeCon + CloudNativeCon Europe 2026",
    slug: "kubecon-cloudnativecon-europe-2026",
    location: "Dallas, Texas, USA",
    date: "2025-11-08",
    time: "09:00 AM",
  },
  {
    image: "/images/event3.png",
    title: "Next.js Conf Global 2025",
    slug: "nextjs-conf-global-2025",
    location: "Online",
    date: "2025-12-02",
    time: "06:00 PM",
  },
  {
    image: "/images/event4.png",
    title: "AI & Web Dev Expo 2026",
    slug: "ai-web-dev-expo-2026",
    location: "Berlin, Germany",
    date: "2026-01-18",
    time: "10:00 AM",
  },
  {
    image: "/images/event5.png",
    title: "Google I/O Extended 2026",
    slug: "google-io-extended-2026",
    location: "Mountain View, CA, USA",
    date: "2026-05-14",
    time: "11:00 AM",
  },
  {
    image: "/images/event6.png",
    title: "Web3 Builders Conference",
    slug: "web3-builders-conference-2026",
    location: "Dubai, UAE",
    date: "2026-03-09",
    time: "09:30 AM",
  },
  {
    image: "/images/event-full.png",
    title: "Crypto Builders Conference",
    slug: "crypto-builders-conference",
    location: "Dubai, UAE",
    date: "2026-03-10",
    time: "05:30 PM",
  },
];
