
'use client';

import { BrainCircuit, Facebook, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "@/hooks/use-translation";

export function Footer() {
    const { t } = useTranslation();

    const productLinks = t('footer.products.items') || [];
    const solutionLinks = t('footer.solutions.items') || [];
    const resourceLinks = t('footer.resources.items') || [];
    const companyLinks = t('footer.company.items') || [];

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
                            {t('footer.description')}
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
                        <h3 className="font-semibold mb-4 text-black">{t('footer.products.title')}</h3>
                        <ul className="space-y-2 text-sm">
                            {Array.isArray(productLinks) && productLinks.map((item: string, index: number) => (
                                <li key={index}><Link href="#" className="text-gray-500 hover:text-black">{item}</Link></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4 text-black">{t('footer.solutions.title')}</h3>
                        <ul className="space-y-2 text-sm">
                            {Array.isArray(solutionLinks) && solutionLinks.map((item: string, index: number) => (
                               <li key={index}><Link href="#" className="text-gray-500 hover:text-black">{item}</Link></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4 text-black">{t('footer.resources.title')}</h3>
                        <ul className="space-y-2 text-sm">
                           {Array.isArray(resourceLinks) && resourceLinks.map((item: string, index: number) => (
                                <li key={index}><Link href={item.toLowerCase() === 'faq' ? '/faq' : '#'} className="text-gray-500 hover:text-black">{item}</Link></li>
                           ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4 text-black">{t('footer.company.title')}</h3>
                        <ul className="space-y-2 text-sm">
                            {Array.isArray(companyLinks) && companyLinks.map((item: string, index: number) => (
                                <li key={index}><Link href="#" className="text-gray-500 hover:text-black">{item}</Link></li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>{t('footer.legal.copyright')?.replace('{year}', new Date().getFullYear().toString())}</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-black">{t('footer.legal.privacy')}</Link>
                        <Link href="#" className="hover:text-black">{t('footer.legal.terms')}</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
