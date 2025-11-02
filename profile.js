// Profile data for Prabin Shrestha
const PROFILE = {
    name: "Prabin Shrestha",
    title: "Frontend Developer & UI/UX Enthusiast",
    bio: "A passionate developer with expertise in modern web technologies, UI/UI Designing. Always eager to learn and build innovative solutions.",
    
    skills: {
    programming: ["HTML", "CSS", "JavaScript"],
    frontend: ["HTML5", "CSS3", "Tailwind CSS",],
    ui_ux_design: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Canva"],
    version_control: ["Git", "GitHub"],
},
    
    projects: [
    
    {
        name: "Social Network Mental Disorder Detection (SNMDD)",
        description: "Final Year Project: 'Social Network Mental Disorders Detection via Online Social Media Mining'. Built a machine learning framework combining behavioral and emotional feature extraction, tensor decomposition (CP/Tucker), and semi-supervised learning (TSVM). Includes a Streamlit app for SNMD prediction, behavioral risk analysis, and dataset-level visualization. Implemented explainable AI components for interpretability.",
        technologies: ["Python", "Streamlit", "scikit-learn", "Tensor Decomposition", "TSVM", "Pandas", "NumPy"],
        link: "#",
        year: 2025
    },
    {
        name: "Online Bookstore (Full-Stack Project)",
        description: "Developed a full-stack bookstore with React, TypeScript, and Tailwind CSS frontend and Supabase backend. Integrated Stripe and eSewa payment gateways with secure HMAC-SHA256 signature. Includes an admin dashboard with authentication and CRUD operations for books, users, and orders.",
        technologies: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Stripe API", "eSewa API"],
        link: "#",
        year: 2024
    },
    {
        name: "Typing Speed Tester",
        description: "Created a web-based typing speed tester using HTML, CSS, and JavaScript. Measures words per minute (WPM), accuracy, and provides real-time feedback to help users improve typing speed.",
        technologies: ["HTML", "CSS", "JavaScript", "OpenAI API"],
        link: "#",
        year: 2023
    },

    { 
        name: "E-Commerce Website with AI Chatbot",
        description: "Built a modern e-commerce platform featuring a responsive design, product catalog, shopping cart, and integrated AI chatbot to assist users with product queries and order help. Focused on a smooth user experience and smart interactions.",
        technologies: ["HTML", "CSS", "JavaScript", "OpenAI API", "Chatbot Integration"],
        link: "#",
        year: 2024
    },
    {
        name: "To-Do List Web App",
        description: "Designed a responsive and user-friendly to-do list application for students, freelancers, and young professionals. Focused on UI/UX wireframing and workflow optimization with a minimal, clean layout.",
        technologies: ["Figma"],
        link: "#",
        year: 2024
    },
    {
    name: "AI-Powered Portfolio Chatbot",
    description: "Developed an AI-powered chatbot for a personal portfolio website. The chatbot interacts with visitors, answers questions about projects, skills, and experience, and provides personalized guidance using an OpenAI API integration.",
    technologies: ["HTML", "CSS", "JavaScript","OpenAI API"],
    link: "#",
    year: 2025
}

],

    
    experience: [
    
    {
        role: "Marketing Director",
        company: "Entrepreneurship and Marketing Club (EMC)",
        duration: "2079 BS - Present",
        description: "Serving as Marketing Director of EMC, leading event branding, digital marketing, and social media campaigns. Played a key role in establishing EMCHUB, a freelancing and skill-building platform for students.",
        achievements: [
            "Founded and managed EMCHUB — a freelancing and skill-building platform under EMC.",
            "Planned and executed large-scale marketing strategies for major college events.",
            "Directed digital campaigns, social media engagement, and content strategy across multiple events."
        ],
        major_events: [
            {
                name: "Pioneer Law",
                highlights: [
                    "Organized a free legal counseling event for students and young entrepreneurs.",
                    "Managed content strategy, reel production, and event promotions."
                ]
            },
            {
                name: "SheLeads (Women Empowerment Event)",
                highlights: [
                    "Planned and executed an empowerment event featuring influential women speakers.",
                    "Developed a comprehensive marketing calendar and digital campaign."
                ]
            },
            {
                name: "Bizgame",
                highlights: [
                    "Led marketing for a large-scale business competition with 16 participating teams.",
                    "Handled both physical and social media promotional campaigns."
                ]
            },
            {
                name: "Squid Game-Themed Business Event",
                highlights: [
                    "Conceptualized and marketed a 3-day business competition inspired by Squid Game.",
                    "Supervised creative content and event branding."
                ]
            },
            {
                name: "Management Functionality Event",
                highlights: [
                    "Organized an interactive management event focusing on communication, planning, and coordination skills.",
                    "Strengthened student collaboration through team-based activities."
                ]
            }
        ]
    },
    {
        role: "Digital Marketing Intern & Freelancer",
        company: "Sharda Production, Fatafat, and Sinja",
        duration: "2023 - Present",
        description: "Gained experience in digital branding, campaign strategy, and content creation through internship and freelance work.",
        achievements: [
            "Completed a 3-month internship at Sharda Production specializing in digital marketing.",
            "Designed and managed social media campaigns for brands like Fatafat and Sinja.",
            "Created visually engaging marketing materials and improved brand online presence."
        ]
    }
],

    
    education: [
        {
            degree: "Bachelor of Science in Computer Science",
            institution: "University of Technology",
            year: "2021 - present",
        }
    ],
    
    contact: {
        email: "prabin.shrestha@example.com",
        linkedin: "linkedin.com/in/prabinshrestha",
        github: "github.com/prabinshrestha",
        portfolio: "prabinshrestha.dev"
    },
    
    interests: [
        "Frontend Development",
        "cybersecurity",
        "UI/UX Design"
    ]
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = PROFILE;
}
