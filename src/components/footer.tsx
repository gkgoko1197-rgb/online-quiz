
import { BrainCircuit, Facebook, Linkedin, Star, Twitter } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

export function Footer() {
    return (
        <footer className="bg-card text-card-foreground">
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
                    <div className="col-span-2 lg:col-span-2">
                        <Link href="/" className="flex items-center space-x-2 mb-4">
                            <BrainCircuit className="h-8 w-8 text-primary" />
                            <span className="font-bold text-2xl">
                                Vortex
                            </span>
                        </Link>
                        <p className="text-muted-foreground text-sm mb-4">
                            Create, share, and play quizzes on any topic.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Twitter className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Linkedin className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Products</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="text-muted-foreground hover:text-primary">Scored Quizzes</Link></li>
                            <li><Link href="#" className="text-muted-foreground hover:text-primary">Personality Quizzes</Link></li>
                            <li><Link href="#" className="text-muted-foreground hover:text-primary">Assessments</Link></li>
                            <li><Link href="#" className="text-muted-foreground hover:text-primary">Online Exams</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Solutions</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="text-muted-foreground hover:text-primary">Employee Training</Link></li>
                            <li><Link href="#" className="text-muted-foreground hover:text-primary">Hiring & Recruitment</Link></li>
                            <li><Link href="#" className="text-muted-foreground hover:text-primary">Education</Link></li>
                            <li><Link href="#" className="text-muted-foreground hover:text-primary">Lead Generation</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Resources</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="text-muted-foreground hover:text-primary">Blog</Link></li>
                            <li><Link href="#" className="text-muted-foreground hover:text-primary">Help Center</Link></li>
                            <li><Link href="/faq" className="text-muted-foreground hover:text-primary">FAQ</Link></li>
                            <li><Link href="#" className="text-muted-foreground hover:text-primary">Case Studies</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Company</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="text-muted-foreground hover:text-primary">About Us</Link></li>
                            <li><Link href="#" className="text-muted-foreground hover:text-primary">Contact Us</Link></li>
                            <li><Link href="#" className="text-muted-foreground hover:text-primary">Careers</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Vortex. All rights reserved.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-primary">Privacy Policy</Link>
                        <Link href="#" className="hover:text-primary">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
