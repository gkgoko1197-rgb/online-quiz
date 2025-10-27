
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
        description: 'Get instant results for every quiz taker by pre-scoring your quiz questions.',
        longDescription: 'Save hours of manual work with our automated scoring and grading system. Simply set the correct answers and assign points when creating your quiz, and we\'ll handle the rest. Results are calculated instantly and can be displayed to the user immediately upon completion.',
        benefits: [
            'Eliminate manual grading and save valuable time.',
            'Provide immediate feedback to learners, enhancing engagement.',
            'Ensure consistent and error-free scoring.',
            'Customize result pages with scores, feedback, and certificates.'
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
        description: 'Create secure exams with single sign-on and anti-cheating settings, such as proctoring, shuffling & more.',
        longDescription: 'Ensure the integrity of your assessments with a suite of advanced security features. From password protection to browser lockdown, we provide the tools you need to create a secure testing environment and prevent cheating. Ideal for certifications, pre-employment testing, and official exams.',
        benefits: [
            'Randomize question and answer order to prevent copying.',
            'Set time limits and prevent users from switching tabs.',
            'Require login or single sign-on (SSO) for authorized access.',
            'Utilize AI-powered proctoring for high-stakes exams.'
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
        description: 'ProProfs quizzes work great on any device, including computers, tablets, and smartphones.',
        longDescription: 'Reach your audience wherever they are. Our quizzes are fully responsive and optimized for a flawless experience on any screen size, from the largest desktop monitors to the smallest smartphones. No apps to download, just a seamless web experience.',
        benefits: [
            'Deliver a consistent experience across all devices.',
            'Allow users to take quizzes on the go.',
            'Optimized for touch and mouse input.',
            'No compromises on features or functionality for mobile users.'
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
        description: 'Learning Management System complete with multiple instructors, online classroom & learner groups & management.',
        longDescription: 'Go beyond simple quizzes with our integrated Learning Management System (LMS) features. Create online classrooms, manage learner groups, assign quizzes, and track progress all in one place. Add multiple instructors and assign them to specific groups or courses.',
        benefits: [
            'Organize users into groups for targeted learning paths.',
            'Track completion rates and performance across your organization.',
            'Collaborate with other instructors and administrators.',
            'Create a central hub for all your training and assessment materials.'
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
        description: 'Integrate with your favorite marketing tools, such as Mailchimp, Salesforce, and more.',
        longDescription: 'Connect QuizMe to the tools you already use and love. Our platform supports a wide range of integrations with popular marketing automation, CRM, and email marketing services. You can also leverage our robust API for custom solutions and data synchronization.',
        benefits: [
            'Automatically sync lead data with your CRM.',
            'Add quiz takers to your email marketing lists.',
            'Connect with thousands of other apps via Zapier.',
            'Build custom workflows with our flexible developer API.'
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
        description: 'Automatically award custom certificates featuring your logo and signature based on the score achieved.',
        longDescription: 'Recognize achievement and formalize learning with automated, custom certificates. Award professional-looking certificates to users who pass your quizzes. Customize templates with your branding, and set the passing score required for a certificate to be issued.',
        benefits: [
            'Motivate learners with a tangible reward for completion.',
            'Create beautiful, branded certificates in minutes.',
            'Automatically email PDF certificates to successful participants.',
            'Provide verifiable credentials for training and compliance programs.'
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
        description: 'Train and assess your globally distributed teams in 70+ interface languages.',
        longDescription: 'Engage a global audience by offering your quizzes in their native language. Our quiz player interface is available in over 70 languages, allowing you to create and deliver assessments to users all around the world with ease and clarity.',
        benefits: [
            'Improve accessibility and comprehension for a global audience.',
            'Easily switch between languages from a dropdown menu.',
            'Support for both left-to-right (LTR) and right-to-left (RTL) languages.',
            'Manage translations for your quiz content within the platform.'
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
        description: 'Get in-depth AI reports and insightful statistics on question difficulty, learner behavior, etc.',
        longDescription: 'Gain deep insights into learner performance and quiz effectiveness with our powerful analytics dashboard. Track scores, completion rates, and user responses. Identify knowledge gaps and improve your content with question-level statistics and AI-generated reports.',
        benefits: [
            'View detailed reports for individual users and groups.',
            'Analyze performance trends over time.',
            'Identify which questions are most difficult for your learners.',
            'Export your data for further analysis or reporting.'
        ],
        image: {
            src: 'https://picsum.photos/seed/analytics/1200/630',
            hint: 'dashboard charts'
        }
    },
];
