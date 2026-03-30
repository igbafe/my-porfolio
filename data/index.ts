import { link } from "fs";

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Approach", link: "#approach" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "Cross-functional collaboration that delivers real business impact.",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Built under pressure with zero downtime",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "Exploring JavaScript frameworks ",
    description:
      "From smooth micro-interactions to robust REST APIs —I own the full stack, not just the pretty parts.",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },

  {
    id: 6,
    title: "Got a project? Let's build it right.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "Yoom: Connect Seamlessly, Anytime, Anywhere",
    des: "Yoom is a fast, secure, and reliable video calling platform that enables users to host virtual meetings, webinars, and one-on-one calls with ease. ",
    img: "/d1.png",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/s.svg", "/clerk.svg"],
    link: "https://video-call-app-igbafes-projects.vercel.app/",
  },
  {
    id: 2,
    title: "FoodDel",
    des: "Our food delivery platform lets customers seamlessly browse menus from a variety of local restaurants, place customized orders, and securely pay online — all in one place.",
    img: "/food-del.png",
    iconLists: [
      "/re.svg",
      "/tail.svg",
      "/ts.svg",
      "/express.svg",
      "/mongodb.svg",
    ],
    link: "https://food-del-frontend-2dwv.onrender.com/",
  },
  {
    id: 3,
    title: "CarePulse: Healthcare Management System",
    des: "A comprehensive healthcare platform that streamlines patient registration, appointment scheduling, and medical records management for modern healthcare facilities.",
    img: "/carepulse.png",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/app.svg"],
    link: "https://carepulse-theta-kohl.vercel.app/",
  },
  {
    id: 4,
    title: "IT Asset Register: Enterprise Asset Tracking",
    des: "A robust IT asset management system for tracking laptops, assignments, maintenance, and inventory across your organization with real-time insights.",
    img: "/asset_manager_enhanced.png",
    iconLists: [
      "/re.svg",
      "/tail.svg",
      "/ts.svg",
      "/express.svg",
      "/mongodb.svg",
    ],
    link: "https://it-asset-register-client.onrender.com/",
  },
];

export const testimonials = [
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
];

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "IT / Software Developer",
    desc: "Linkage Assurance, Lagos • 2025 – Present\nBuilt full-stack IT Asset Management System and actively developing a live MERN customer portal with NestJS & BullMQ.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "IT Support Specialist (SIWES Internship)",
    desc: "SUNU Health Nigeria Ltd, Lagos • 2022 – 2023\nFirst-point-of-contact support in a corporate health insurance environment — resolved hardware, software and connectivity issues daily.",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "WordPress Website Maintenance",
    desc: "Co-maintained the production website at linkageassurance.com alongside a senior developer, handling updates, performance optimisations, and uptime monitoring.",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 4,
    title: "Personal Full-Stack Projects",
    desc: "Built and deployed personal projects including a video conferencing app with Next.js and Stream SDK, and a full-stack food delivery platform with React, Node.js, Express, and MongoDB.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    link: "https://github.com/igbafe",
  },
  //   {
  //     id: 2,
  //     img: "/twit.svg",
  //   },
  {
    id: 3,
    img: "/link.svg",
    link: "https://www.linkedin.com/in/igbafe-simon-peter-47b0542b5/",
  },
];
