
import { Project, Skill } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'IEEE Project',
    name: 'Dashboard IEEE V1',
    tagline: 'The dashboard is used to check the status of various sensors',
    description: 'Led the development of a full-stack web application for real-time water level monitoring, integrated with a sensor-based alert system to send information to the affected community.',
    technologies: ['React.js', 'TailwindCSS', 'Docker', 'Ngrok','Next.js','MQTT Broker', 'The Thing Network (TTN)'],
    status: 'BETA',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOVE7gwVWbiAXWrFfllDec_UXf-TCR5veep5i7ZnXki_t7IxS2AsVM4vU0mU9GIBhz_uhwO42Uod2Ex_xuU7QEqZrol1BBj2jxApufcLljIuRZQLO0_kRbKcI3aYN9gL5g_qzk2IL9Es1XrtHG4FMTsG3_kX1B4YLskuU-F0Oc91xNeKHRXoUBRBMkgdrt2TXC7J2lR6oWjWydSf0fUu0OeKNywXyy-DyCM4_XfHN3rWWHMXy7GL8RA8wyKzEAdtbZsqNqlEHpTw',
    secondaryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCZEtK2BAIyhUMmdd6CifJ3N2koWe9O3I8jS23ckkW-3XhP38TPUgerVgrfcNsE5OM84QnuzmgbCIvdAkGSvXvwJETf8Wh03dVI42zXRYhWg-kVXDPHiwMqu9Y9TOrOdqbDPp38CzcLUWKfntoJQNHRDMU-0YS804QgVGX5FghzP536Hwq5XWVjBwrwk2qk4nrMON2qtTQCUCKnPMeYmyd1KNRo7EEOBX6IlbGrVzRbXCFV1YEhtb6DFI_L59Z8LLtFcqduZWEZ6Q',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCKT0072S1SCQ1wi7vH4HGoPQr2xuWxQBMX5y67Z39zBqRybjt09wFbmUUJEr4ulTTiy2kWG_supxcZtvS6pFqt2eQlm41U9pntK3fUD7yhqg4sQXvMiOWVwT7fOqvHxE98R1_jFPR5moBtcKIKMFGcA5tauhOCJok1zQ6wet8M-Xdx3XE_JopvIqHXvYy9935CuwayjzvAvx8GkgT2xDDtwwhh8MpevUYv7WBXYIo1v0EZvyuZ0LC_SlmTUXBkcQQ2OQkAfch2Ng'
    ],
    role: 'Full-Stack Developer',
    timeline: 'Augest 2024 - Current',
    client: 'EPICS In IEEE',
    missionBrief: 'Create a dashboard to check various sensors located in the flood control area. It should have a backend system connected to a database and be able to receive notifications via LINE.',
    sourceUrl: 'https://github.com/ZEenoz/Dashboard-IEEE',
    demoUrl: 'https://ieee-dashboard.demo'
  },
  {
    id: 'cyber-commerce',
    name: 'CyberCommerce',
    tagline: 'High-performance e-commerce platform with brutalist aesthetics.',
    description: 'A seamless shopping experience for digital assets and cyberpunk hardware.',
    technologies: ['Next.js', 'Stripe', 'Tailwind', 'Prisma', 'PostgreSQL'],
    status: 'MAINTENANCE',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1Nx9VSX0_aItVengAjFud0HmfQi6wxSQK7CWgHOHpyI9RtTYao17P62Q_-p6B_hULdICZkFTWHhw8LV8iq4YpqSJZK57DEW-VEit5jc9_CWTwl8dtDDxXk-dCQSglQtoNzh4dTRoBoG7vVUOXTwNEdoPAq3_U38gKuKmsIxzVlNm-2cq6pP4_gWnlSkD7lqkN1r2dESCIhuivWHluZ6cu6LOsVDVA8i0evMOyvyKoMoLjFMnSXrSVgI4p8lr9SVNFZHMSEjni1Q',
    secondaryImages: [],
    role: 'Full Stack Developer',
    timeline: 'Q1 2024',
    client: 'Neo-Tokyo Merchants',
    missionBrief: 'Redefining online retail through a high-contrast, performant interface optimized for mobile and desktop hackers alike.',
    sourceUrl: 'https://github.com/ZEenoz/cyber-commerce'
  },
  {
    id: 'neural-viz',
    name: 'Neural Network Viz',
    tagline: 'Interactive visualization of deep learning models.',
    description: 'Allows users to manipulate node weights and biases in real-time.',
    technologies: ['Python', 'D3.js', 'TensorFlow', 'Flask'],
    status: 'BETA',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8gGPr22dAbetCmCoBZeIqZRXGotDXXNgcVc7HWxciFEui25A4SJab5FG0mnEEkh8msQs1erxPkSCvKN55aNMNkG3WcnwECLFpjhpV6uGUg50iuUhLssey7NYUzKtCGGTa7Yey-EvZu-vP8-yXcGGNG1pqh1oaOGFydbrXi652YZDJBvYjwe3Z8zvaujhQHr9C2rpO_MF9Xg4uwlCZVT7vP_AUjrs-K2Te69QXXr-7KWbi6EuTzywtQC81iKgvQ5nUael_AKKpYA',
    secondaryImages: [],
    role: 'ML Engineer / Frontend',
    timeline: 'Ongoing',
    client: 'OpenSource Community',
    missionBrief: 'Creating educational tools for the next generation of AI researchers by making complex network architectures visually intuitive.',
    sourceUrl: 'https://github.com/ZEenoz/neural-network-viz'
  }
];

export const SKILLS: Skill[] = [
  { name: 'JavaScript / TypeScript', level: 98 },
  { name: 'React / Next.js', level: 95 },
  { name: 'Three.js / WebGL', level: 85 },
  { name: 'Python / Backend', level: 90 },
];
