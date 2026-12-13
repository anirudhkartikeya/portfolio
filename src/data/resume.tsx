import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { Python } from "@/components/ui/svgs/python";
import { Docker } from "@/components/ui/svgs/docker";

// ---------------------------------------------------------------------------
// This file holds ALL the content of the portfolio.
// Edit text here and the site updates. Order of items = order on the page.
// Images and videos live in /public (e.g. /public/projects, /public/logos).
// ---------------------------------------------------------------------------

export const DATA = {
  name: "Kartikeya Anirudh Pisipati",
  preferredName: "Anirudh", // used in the "Hi, I'm ..." greeting
  initials: "AP",
  url: "https://portfolio-smoky-seven-88.vercel.app", // your live site address
  location: "Gainesville, FL",
  locationLink: "https://www.google.com/maps/place/Gainesville,+FL",
  tagline: "AI Systems @ UF · ML & Deep Learning Engineer",
  openTo: "Open to ML / AI engineering internships",
  description:
    "I build ML and deep learning systems end to end: collect the data, train the model, prove it works, and ship it.",
  summary:
    "I'm a master's student in [AI Systems at the University of Florida](/#education), and I like working hands-on with models, not just calling APIs. My main project, [SEE YOU COMING](/#featured), is a self-driving car simulation where YOLO11 and an LSTM predict where pedestrians will walk. It's tested over hundreds of unseen seeded runs, deployed as a monitored API, and a paper is in preparation. I presented it at the UF Nelms IoT workshop. Right now I'm building [ThriveOn](/#projects), an agentic health assistant using LangGraph and GraphRAG. Before UF, I built [deep reinforcement learning navigation for unmanned vehicles at DRDO](/#work) and trained medical imaging models at NIT Warangal.",
  avatarUrl: "", // put your photo in /public (e.g. /me.jpg) and set "/me.jpg" here

  // Featured project (big video section near the top)
  featured: {
    title: "SEE YOU COMING",
    subtitle: "Predicting where pedestrians will walk, so a self-driving car can avoid them",
    video: "/projects/see-you-coming-compare.mp4",
    poster: "/projects/see-you-coming-compare.jpg",
    leftLabel: "Reactive brain",
    rightLabel: "LSTM brain",
    caption:
      "Same seed, same street. The reactive car only sees where people are now; the LSTM car predicts their next 3 seconds (green = planned path).",
    stats: [
      { value: "0–4%", label: "runs touching a pedestrian with prediction (reactive car: ~50%)" },
      { value: "0.914", label: "YOLO11 mAP50 (up from 0.873)" },
      { value: "1.18 m", label: "LSTM error on noisy tracks (baseline 2.56 m)" },
      { value: "200K", label: "trajectory sequences + 4,070 auto-labeled images" },
    ],
    links: [
      { label: "Live demo", href: "https://huggingface.co/spaces/anirudh98492/see-you-coming-demo" },
      { label: "Models", href: "https://huggingface.co/anirudh98492/see-you-coming" },
      { label: "Code", href: "https://github.com/anirudhkartikeya/aisystems/tree/main/robot_nav_project" },
    ],
  },

  skills: [
    { name: "Python", icon: Python },
    { name: "PyTorch", icon: undefined },
    { name: "TensorFlow / Keras", icon: undefined },
    { name: "scikit-learn", icon: undefined },
    { name: "NumPy & pandas", icon: undefined },
    { name: "CNNs (ResNet, YOLO11)", icon: undefined },
    { name: "LSTMs", icon: undefined },
    { name: "Deep RL (PPO, DDPG)", icon: undefined },
    { name: "LangGraph", icon: undefined },
    { name: "GraphRAG (Neo4j)", icon: undefined },
    { name: "pgvector", icon: undefined },
    { name: "MCP", icon: undefined },
    { name: "ONNX Runtime", icon: undefined },
    { name: "FastAPI", icon: undefined },
    { name: "Docker", icon: Docker },
    { name: "Prometheus + Grafana", icon: undefined },
    { name: "Hugging Face", icon: undefined },
    { name: "Statistical testing", icon: undefined },
    { name: "Git", icon: undefined },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "pisipatianirudh@gmail.com",
    tel: "+13522584866",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/anirudhkartikeya",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/anirudh-kartikeya-7495ba2a6/",
        icon: Icons.linkedin,
        navbar: true,
      },
      "Hugging Face": {
        name: "Hugging Face",
        url: "https://huggingface.co/anirudh98492",
        icon: Icons.globe,
        navbar: true,
      },
      Email: {
        name: "Send Email",
        url: "mailto:pisipatianirudh@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "DRDO (CHESS)",
      href: "https://www.drdo.gov.in",
      badges: [],
      location: "Hyderabad, India",
      title: "Research Intern",
      logoUrl: "/logos/drdo.svg",
      link: { label: "Research documentation", href: "https://drive.google.com/file/d/1sjgAJF5BpL9dlPUHdmfW8YaWxIHl6IFj/view?usp=sharing" },
      start: "Nov 2025",
      end: "Feb 2026",
      description:
        "Built a CNN + deep reinforcement learning (PPO, DDPG) navigation system for unmanned vehicles under a DRDO scientist, fusing camera, depth and LiDAR inputs into continuous steering, throttle and braking control. Engineered the reward function (goal progress, collision and smoothness penalties) and benchmarked learned policies against classical planners (A*, RRT) on success rate, collision rate and noise robustness.",
    },
    {
      company: "Pinnacle Labs",
      href: "",
      badges: [],
      location: "Remote",
      title: "Intern",
      logoUrl: "/logos/pinnacle.svg",
      link: { label: "", href: "" },
      start: "Sep 2025",
      end: "Oct 2025",
      description:
        "Collected an image dataset and trained a MobileNetV2 transfer-learning classifier (88.2% validation accuracy), then took it from prototype to a live, tested image-classification app.",
    },
    {
      company: "NIT Warangal",
      href: "https://www.nitw.ac.in",
      badges: [],
      location: "Warangal, India",
      title: "Student Intern",
      logoUrl: "/logos/nitw.svg",
      link: { label: "", href: "" },
      start: "May 2025",
      end: "Jun 2025",
      description:
        "Trained and evaluated ResNet classifiers on medical images (MRI and X-ray scans), and developed ML models for simulated autonomous navigation, refining path-planning and optimization algorithms.",
    },
  ],
  education: [
    {
      school: "University of Florida",
      href: "https://www.ufl.edu",
      degree: "M.S. in Artificial Intelligence Systems",
      logoUrl: "/logos/uf.svg",
      start: "Aug 2026",
      end: "May 2028 (expected)",
    },
    {
      school: "Malla Reddy University",
      href: "https://www.mallareddyuniversity.ac.in",
      degree: "B.Tech in Computer Science and Engineering · GPA 8.1/10 (3.24/4.0)",
      logoUrl: "/logos/mru.svg",
      start: "Aug 2022",
      end: "May 2026",
    },
  ],
  projects: [
    {
      title: "SEE YOU COMING",
      href: "https://github.com/anirudhkartikeya/aisystems/tree/main/robot_nav_project",
      dates: "Sep 2026 - Present · paper in preparation",
      active: true,
      description:
        "Deep learning on simulation data for a self-driving car. Built pipelines for **4,070 auto-labeled images** and **200K trajectory sequences**, raised **YOLO11 mAP50 from 0.873 to 0.914**, and trained LSTM forecasters on noisy tracks (**1.18 m** error vs. 2.56 m baseline). On frozen configs and 200 unseen seeds with exact McNemar tests, prediction cut runs touching a pedestrian from **~50% to 0–4%**. Shipped with ONNX Runtime, FastAPI and Docker.",
      technologies: [
        "PyTorch",
        "YOLO11",
        "LSTM",
        "ONNX Runtime",
        "FastAPI",
        "Docker",
        "NumPy",
        "pandas",
      ],
      links: [
        {
          type: "Demo",
          href: "https://huggingface.co/spaces/anirudh98492/see-you-coming-demo",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Models",
          href: "https://huggingface.co/anirudh98492/see-you-coming",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Code",
          href: "https://github.com/anirudhkartikeya/aisystems/tree/main/robot_nav_project",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/see-you-coming-lstm.jpg",
      video: "/projects/see-you-coming-lstm.mp4",
    },
    {
      title: "ThriveOn: AI Personal Health Assistant",
      href: "",
      dates: "Dec 2026 - Present · in progress",
      active: true,
      description:
        "Diabetes care apps give everyone the same generic advice. ThriveOn is an AI agent that builds nutrition and exercise plans tailored to age, gender, weight, activity and diet, and **refines them hourly** as users log meals in plain language (\"~30 g protein left today\"). Uses GPS and live weather for region-specific plans, grounded in a **clinical knowledge graph (GraphRAG)** with guardrails and safety evals.",
      technologies: [
        "LangGraph",
        "GraphRAG (Neo4j)",
        "pgvector",
        "MCP",
        "Pydantic",
        "FastAPI",
        "Langfuse",
      ],
      links: [],
      image: "/projects/thriveon.svg",
      video: "",
    },
    {
      title: "DelivAI: Weather-Aware Delivery Planning",
      href: "",
      dates: "",
      active: true,
      description:
        "Cleaned 2,000 NYC taxi trips, joined 7,881 weather records, fixed feature skew (Yeo-Johnson) and trained a TensorFlow/Keras trip-duration model inside a scikit-learn pipeline. Delivered as a Streamlit app that plans routes on OpenStreetMap with Plotly dashboards.",
      technologies: [
        "TensorFlow / Keras",
        "scikit-learn",
        "Streamlit",
        "OSMnx",
        "NetworkX",
        "Plotly",
      ],
      links: [],
      image: "/projects/delivai.svg",
      video: "",
    },
    {
      title: "Galaxy Image Deconvolution",
      href: "",
      dates: "Fall 2026",
      active: true,
      description:
        "Team project for UF's Computational Photography course: restoring blurred galaxy images with deconvolution. I owned the final evaluation and plots and the reproducibility audit.",
      technologies: ["Python", "Image Processing", "Deconvolution"],
      links: [],
      image: "/projects/galaxy.svg",
      video: "",
    },
  ],
  // Shown in the "Highlights" section (talks, demos, certifications)
  hackathons: [
    {
      title: "Demo: UF Nelms IoT Workshop",
      dates: "December 2026",
      location: "University of Florida, Gainesville",
      description:
        "Invited by my AI Systems professor to present SEE YOU COMING in the workshop's demo session.",
      image: "/logos/iot.svg",
      links: [],
    },
    {
      title: "Research paper in preparation",
      dates: "",
      location: "SEE YOU COMING",
      description:
        "Writing up the paired evaluation of reactive vs. predictive pedestrian avoidance (exact McNemar tests, frozen configs, unseen seeds).",
      image: "/logos/paper.svg",
      links: [],
    },
    {
      title: "NVIDIA MONAI Workshop",
      dates: "",
      location: "NVIDIA",
      description:
        "Completed NVIDIA's workshop on MONAI, the open-source framework for deep learning in medical imaging.",
      image: "/logos/monai.svg",
      links: [],
    },
    {
      title: "Certifications & Membership",
      dates: "",
      location: "",
      description:
        "Microsoft AI/ML Skilling L3 · HCL Technologies AI L4 (Skill India) · Member, IAENG",
      image: "/logos/cert.svg",
      links: [],
    },
  ],
} as const;
