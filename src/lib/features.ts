
import { Palette, CheckCircle, ShieldCheck, MonitorSmartphone, Presentation, Puzzle, Award, Languages, BarChart } from "lucide-react";

export const features = [
    { 
        slug: 'branding', 
        icon: Palette, 
        title: 'Branding & Themes', 
        description: 'Personalize your quizzes by adding a beautiful custom theme featuring your brand\'s logo & colors.',
        longDescription: 'Make every quiz your own with powerful branding and theming options. Our platform allows you to create a seamless experience for your users by matching the look and feel of your brand. Customize logos, colors, fonts, and backgrounds to create professional and engaging quizzes.',
        benefits: [
            'Reinforce brand identity and recognition.',
            'Create a consistent and professional user experience.',
            'Choose from pre-made themes or create your own from scratch.',
            'Apply themes globally or on a per-quiz basis.'
        ],
        image: {
            src: 'https://picsum.photos/seed/branding/1200/630',
            hint: 'color palette theme'
        }
    },
    { 
        slug: 'scoring', 
        icon: CheckCircle, 
        title: 'Automate Scoring & Grading', 
        description: 'Get instant results for every quiz taker with automated scoring and weighted options.',
        longDescription: 'Automatically calculates quiz results as soon as a user submits answers.',
        benefits: [
            'Displays marks, percentage, and grade instantly.',
            'Allows setting up weighted scores for different question types (MCQ, True/False, etc.).'
        ],
        image: {
            src: 'https://picsum.photos/seed/scoring/1200/630',
            hint: 'checklist results'
        }
    },
    { 
        slug: 'security', 
        icon: ShieldCheck, 
        title: 'Secure Exams & Cheating Prevention', 
        description: 'Create secure exams with a locked-down browser, AI monitoring, and content shuffling.',
        longDescription: 'Uses full-screen locked mode — user can’t switch tabs or copy content.',
        benefits: [
            'AI monitors suspicious movements (optional webcam).',
            'Shuffles question and answer order for every student.'
        ],
        image: {
            src: 'https://picsum.photos/seed/security/1200/630',
            hint: 'security shield'
        }
    },
    { 
        slug: 'responsive', 
        icon: MonitorSmartphone, 
        title: 'Mobile & Desktop', 
        description: 'Fully responsive quizzes that work smoothly on phones, tablets, and PCs with offline support.',
        longDescription: 'Fully responsive — works smoothly on phones, tablets, and PCs.',
        benefits: [
            'Detects device type and optimizes layout automatically.',
            'Saves quiz progress locally if the device goes offline.'
        ],
        image: {
            src: 'https://picsum.photos/seed/responsive/1200/630',
            hint: 'devices responsive'
        }
    },
    { 
        slug: 'lms', 
        icon: Presentation, 
        title: 'LMS, Instructors & Classrooms', 
        description: 'Manage classrooms, assign quizzes to learner groups, and track class-wise analytics.',
        longDescription: 'Instructors can create and manage classrooms.',
        benefits: [
            'Assign quizzes to specific groups of learners.',
            'Track class-wise analytics and performance reports.'
        ],
        image: {
            src: 'https://picsum.photos/seed/lms/1200/630',
            hint: 'online classroom'
        }
    },
    { 
        slug: 'integrations', 
        icon: Puzzle, 
        title: 'Integrations & API', 
        description: 'Integrate with popular tools and use our API for custom connections.',
        longDescription: 'Integrate with Google Classroom, Zoom, or Microsoft Teams.',
        benefits: [
            'Allow API connections for adding new users or fetching results externally.',
            'Export scores as CSV or JSON.'
        ],
        image: {
            src: 'https://picsum.photos/seed/integrations/1200/630',
            hint: 'api puzzle'
        }
    },
    { 
        slug: 'certificates', 
        icon: Award, 
        title: 'Automated Certification', 
        description: 'Automatically award custom, downloadable certificates upon quiz completion.',
        longDescription: 'Generates a digital certificate after quiz completion.',
        benefits: [
            'Includes logo, signature, and auto-filled name + score.',
            'Certificates downloadable in PDF or shareable via email.'
        ],
        image: {
            src: 'https://picsum.photos/seed/certificates/1200/630',
            hint: 'certificate award'
        }
    },
    { 
        slug: 'languages', 
        icon: Languages, 
        title: 'English, Spanish & 70+ Languages', 
        description: 'Deliver quizzes in over 70 languages with auto-detection and RTL support.',
        longDescription: 'Language switcher button available on every page.',
        benefits: [
            'Auto-detects user’s browser language and applies it.',
            'Supports RTL (right-to-left) languages like Arabic.'
        ],
        image: {
            src: 'https://picsum.photos/seed/languages/1200/630',
            hint: 'globe languages'
        }
    },
    { 
        slug: 'analytics',
        icon: BarChart, 
        title: 'Reports & Analytics', 
        description: 'Get AI-powered insights, graphical reports, and exportable data on learner performance.',
        longDescription: 'AI-powered insights show strong and weak topics per student.',
        benefits: [
            'Graphs for attempts, accuracy, and completion time.',
            'Export analytics for admin or teacher review.'
        ],
        image: {
            src: 'https://picsum.photos/seed/analytics/1200/630',
            hint: 'dashboard charts'
        }
    },
];
