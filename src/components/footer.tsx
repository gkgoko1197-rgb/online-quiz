
import { BrainCircuit, Facebook, Linkedin, Star, Twitter } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

export function Footer() {
    return (
        <footer className="bg-white text-gray-800">
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
                    <div className="col-span-2 lg:col-span-2">
                        <Link href="/" className="flex items-center space-x-2 mb-4">
                            <BrainCircuit className="h-8 w-8 text-black" />
                            <span className="font-bold text-2xl text-black">
                                QuizMe
                            </span>
                        </Link>
                        <p className="text-gray-500 text-sm mb-4">
                            Create, share, and play quizzes on any topic.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="#" className="text-gray-500 hover:text-black">
                                <Twitter className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-gray-500 hover:text-black">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-gray-500 hover:text-black">
                                <Linkedin className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4 text-black">Products</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="text-gray-500 hover:text-black">Scored Quizzes</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-black">Personality Quizzes</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-black">Assessments</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-black">Online Exams</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4 text-black">Solutions</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="text-gray-500 hover:text-black">Employee Training</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-black">Hiring & Recruitment</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-black">Education</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-black">Lead Generation</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4 text-black">Resources</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="text-gray-500 hover:text-black">Blog</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-black">Help Center</Link></li>
                            <li><Link href="/faq" className="text-gray-500 hover:text-black">FAQ</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-black">Case Studies</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4 text-black">Company</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="text-gray-500 hover:text-black">About Us</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-black">Contact Us</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-black">Careers</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} QuizMe. All rights reserved.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-black">Privacy Policy</Link>
                        <Link href="#" className="hover:text-black">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
