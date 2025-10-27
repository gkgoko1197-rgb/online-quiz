
import { Palette, CheckCircle, ShieldCheck, MonitorSmartphone, Award, Languages, Users, Link, BarChart } from "lucide-react";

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
        slug: 'security', 
        icon: ShieldCheck, 
        title: 'Secure Exams & Cheating Prevention', 
        description: 'Create secure exams with a locked-down browser, AI monitoring, and content shuffling.',
        longDescription: 'Ensure the integrity of your assessments with advanced security features. Our secure exam environment prevents cheating by locking the user\'s browser and monitoring for suspicious activity. Question and answer shuffling adds another layer of security.',
        benefits: [
            'Uses full-screen locked mode — user can’t switch tabs or copy content.',
            'AI monitors suspicious movements (optional webcam).',
            'Shuffles question and answer order for every student.',
            'Set strict time limits and prevent re-entry.'
        ],
        image: {
            src: 'https://picsum.photos/seed/security/1200/630',
            hint: 'security shield'
        }
    },
    { 
        slug: 'certificates', 
        icon: Award, 
        title: 'Automated Certification', 
        description: 'Automatically award custom, downloadable certificates upon quiz completion.',
        longDescription: 'Reward achievements and validate learning with automated certification. Our platform generates a professional, custom-branded digital certificate as soon as a user successfully completes a quiz. Certificates can be downloaded or shared directly.',
        benefits: [
            'Generates a digital certificate after quiz completion.',
            'Includes logo, signature, and auto-filled name + score.',
            'Certificates downloadable in PDF or shareable via email.',
            'Set custom passing scores to unlock certificates.'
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
        longDescription: 'Reach a global audience by delivering quizzes in their native language. Our platform supports over 70 languages and includes a language switcher on every page. It also auto-detects the user\'s browser language and offers full support for right-to-left (RTL) languages.',
        benefits: [
            'Language switcher button available on every page.',
            'Auto-detects user’s browser language and applies it.',
            'Supports RTL (right-to-left) languages like Arabic.',
            'Easily manage and edit translations for your quizzes.'
        ],
        image: {
            src: 'https://picsum.photos/seed/languages/1200/630',
            hint: 'globe languages'
        }
    },
];
