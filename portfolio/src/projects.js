/**
 * Oseoluwa Portfolio - Projects Database
 * 
 * To add a new project, simply copy one of the objects inside
 * softwareProjects or hardwareProjects, paste it, and edit its fields!
 * 
 * This is a standard JavaScript file, so no Type declarations are needed.
 */

// Software and Digital creations featured in the "Software" sections
export const softwareProjects = [
  {
    id: "Resturant landing page",
    title: "Resturant landing page",
    category: "Digital card",
    description: "A modern landing page website. integrated with search functions for finding, filtering and sorting",
    image: "/projects/resturant.jpg",
    tags: ["Html", "Css", "Javascript", "Bootstrap"],
    liveDemoUrl: "https://api-assignment-phi.vercel.app/",
    githubUrl: "https://github.com/ajimatioseoluwa-cyber/api-assignment"
  },
  {
    id: "dribbble-clone",
    title: "Dribbble Platform clone",
    category: "assigned task",
    description: "A cloned page of the dribbble site as a practice",
    image: "/projects/dribbble.jpg",
    tags: ["Html", "Javascript", "Bootstrap", "Css"],
    liveDemoUrl: "https://levelone-project.vercel.app/",
    githubUrl: "https://github.com/ajimatioseoluwa-cyber/levelone-project"
  },
  {
    id: "ai-landing-page",
    title: "AI Landing Page",
    category: "Futuristic Portal",
    description: "A premium interactive promotional portal for an artificial-intelligence engine featuring dynamic glassmorphism aesthetics, responsive layouts, and ultra-smooth performance.",
    image: "/projects/ai website.jpg",
    tags: ["html", "css", "javascript", "bootstrap"],
    liveDemoUrl: "https://ai-website-orcin-iota.vercel.app/",
    githubUrl: "https://github.com/ajimatioseoluwa-cyber/ai-website"  
  },
  {
    id: "Book-talk pwa",
    title: "Booktalk PWA",
    category: "Text to speech web app",
    description: "A text to speech web app that takes epub, pdf file types and converts it to speech",
    image: "/projects/booktalk.jpg",
    tags: ["react", "css","javascript", "bootstrap"],
    liveDemoUrl: "https://book-talk-ten.vercel.app/",
    githubUrl: "https://github.com/ajimatioseoluwa-cyber/BookTalk"  
  },
  {
    id: "dealScout",
    title: "dealScout",
    category: "community platform",
    description: "A community platform where users can sign up to personal accounts to  submit awesome discount they found. deals can be upvoted or downvoted and saved for later. the website data is webscraped from reputable websites like jumia, amazon and more",
    image: "/projects/dealscout.jpg",
    tags: ["react", "css","javascript", "tailwind css", "node.js", "express.js", "mongodb"],
    liveDemoUrl: "https://level3-project-red.vercel.app/",
    githubUrl: "https://github.com/ajimatioseoluwa-cyber/level3-project"  
  }
];

// Solar and Security physical technology creations featured on the "Security & Solar" page
export const hardwareProjects = [
  {
    id: "solar-grid",
    title: "High-Efficiency Solar Grid",
    category: "Renewable Energy",
    description: "Complete residential energy transformation featuring 16 high-performance monocrystalline PV panels, dual high-efficiency inverters, and integrated battery backup systems for complete 24/7 power independence.",
    image: "/projects/solar-grid.jpg",
    tags: ["Energy Monitoring", "IoT Integration", "Inverter Setup"],
    specsUrl: "#"
  },
  {
    id: "cctv-network",
    title: "Integrated CCTV Network",
    category: "Surveillance Systems",
    description: "AI-boosted precision security network with night-vision 4K cameras, real-time trigger alarms, secure localized backup, and cloud-based mobile feeds. Architected for robust physical security.",
    image: "/projects/cctv.jpg",
    tags: ["CCTV", "Physical Security", "AI Motion Feeds"],
    specsUrl: "#"
  },
  {
    id: "cctv-network",
    title: "Integrated CCTV Network",
    category: "Surveillance Systems",
    description: "AI-boosted precision security network with night-vision 4K cameras, real-time trigger alarms, secure localized backup, and cloud-based mobile feeds. Architected for robust physical security.",
    image: "/projects/cctv2.jpg",
    tags: ["CCTV", "Physical Security", "AI Motion Feeds"],
    specsUrl: "#"
  },
];
