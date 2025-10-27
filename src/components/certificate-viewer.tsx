
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { BrainCircuit } from 'lucide-react';

const certificateImage = placeholderImages.certificate;

export function CertificateViewer() {
    const recipientName = "Alex Doe";
    const courseName = "Advanced Trivia Knowledge";
    const completionDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <div className="relative w-full aspect-[1.414] bg-white text-gray-800 p-8 border-4 border-amber-400">
            <div 
                className="absolute inset-0 bg-repeat bg-center opacity-5" 
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`}}
            ></div>

            <div className="relative flex flex-col items-center justify-center h-full text-center">
                <div className="absolute top-8 right-8">
                    <Image src={certificateImage.imageUrl} alt="Medal" width={80} height={80} data-ai-hint={certificateImage.imageHint} />
                </div>
                
                <div className="flex items-center space-x-2 mb-4">
                    <BrainCircuit className="h-8 w-8 text-amber-500" />
                    <span className="font-bold text-2xl text-gray-700">
                        Vortex Quizzes
                    </span>
                </div>

                <p className="text-lg mt-8">This certificate is proudly presented to</p>
                <h1 className="text-5xl font-bold text-amber-600 my-4 font-serif tracking-wider">{recipientName}</h1>
                <p className="text-lg">for successfully completing the course</p>
                <h2 className="text-3xl font-semibold text-gray-700 mt-2">{courseName}</h2>

                <div className="mt-auto w-full flex justify-between items-end text-sm">
                    <div className="text-left">
                        <p className="font-semibold border-t-2 border-gray-400 pt-1">Signature</p>
                        <p className="text-gray-600">Quiz Master</p>
                    </div>
                    <div className="text-right">
                        <p className="font-semibold border-t-2 border-gray-400 pt-1">Date</p>
                        <p className="text-gray-600">{completionDate}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
