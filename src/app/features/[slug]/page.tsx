
import { features } from "@/lib/features";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export async function generateStaticParams() {
  return features.map((feature) => ({
    slug: feature.slug,
  }));
}

export default function FeatureDetailPage({ params }: { params: { slug: string } }) {
  const feature = features.find((f) => f.slug === params.slug);

  if (!feature) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block p-4 bg-primary/10 rounded-lg text-primary mb-4">
            <feature.icon className="h-10 w-10" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight font-headline">{feature.title}</h1>
          <p className="text-lg text-muted-foreground mt-2">{feature.description}</p>
        </div>
        
        {feature.image && (
             <div className="mb-12 rounded-lg overflow-hidden shadow-lg">
                <Image 
                    src={feature.image.src} 
                    alt={feature.title} 
                    width={1200} 
                    height={630} 
                    className="w-full object-cover" 
                    data-ai-hint={feature.image.hint}
                />
             </div>
        )}

        <div className="prose dark:prose-invert max-w-none text-foreground/80">
            <p className="lead text-xl">{feature.longDescription}</p>
            
            <h3 className="text-2xl font-semibold mt-8 mb-4">Key Benefits</h3>
            <ul className="space-y-2">
                {feature.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <div className="flex-shrink-0">
                            <Check className="h-5 w-5 text-green-500 mt-1" />
                        </div>
                        <span>{benefit}</span>
                    </li>
                ))}
            </ul>

            <div className="mt-12 not-prose text-center">
                <Button asChild size="lg">
                    <Link href="/quiz/create">Get Started with {feature.title}</Link>
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
}

// Add a basic prose style to globals.css if it doesn't exist
// For this example, we will just rely on tailwind defaults for the prose class.
