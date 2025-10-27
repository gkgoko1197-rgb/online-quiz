import { notFound } from 'next/navigation';
import features from '@/lib/features.json';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export async function generateStaticParams() {
  return features.map((feature) => ({
    slug: feature.slug,
  }));
}

export default function FeaturePage({ params }: { params: { slug: string } }) {
  const feature = features.find((f) => f.slug === params.slug);

  if (!feature) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
      <div className="mb-8">
        <Button asChild variant="outline">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-bold font-headline">{feature.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-lg text-muted-foreground">{feature.description}</p>
          <div 
            className="prose prose-invert max-w-none" 
            dangerouslySetInnerHTML={{ __html: feature.details }} 
          />
        </CardContent>
      </Card>
    </div>
  );
}
