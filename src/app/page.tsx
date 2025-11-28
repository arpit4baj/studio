import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Users,
  Calendar,
  MessageSquare,
  BarChart2,
  Cpu,
  FolderKanban,
} from 'lucide-react';
import { Logo } from '@/components/logo';
import { placeholderImages } from '@/lib/placeholder-images';

const features = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Member Database',
    description:
      'Maintain a unified member database with profiles, roles, and contact information.',
  },
  {
    icon: <Calendar className="h-8 w-8 text-primary" />,
    title: 'Event Management',
    description:
      'Schedule events, manage registrations, and send automated reminders with ease.',
  },
  {
    icon: <MessageSquare className="h-8 w-8 text-primary" />,
    title: 'Communication Hub',
    description:
      'Facilitate announcements, discussions, and direct messaging all in one place.',
  },
  {
    icon: <Cpu className="h-8 w-8 text-primary" />,
    title: 'AI Engagement',
    description:
      'Our AI suggests relevant events and discussions to keep members active and involved.',
  },
  {
    icon: <FolderKanban className="h-8 w-8 text-primary" />,
    title: 'Sub-group Pages',
    description:
      'Dynamically generate pages for committees with integrated communication and tasks.',
  },
  {
    icon: <BarChart2 className="h-8 w-8 text-primary" />,
    title: 'Automated Reporting',
    description:
      'Generate insightful reports on member engagement and event attendance.',
  },
];

export default function LandingPage() {
  const heroImage = placeholderImages.find(p => p.id === 'hero-landing');
  const featuresImage = placeholderImages.find(p => p.id === 'features-section');

  return (
    <div className="flex min-h-screen flex-col">
      <header className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold">Club Central</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/dashboard">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        <section className="relative h-[60vh] min-h-[500px] w-full">
           {heroImage && <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />}
          <div className="absolute inset-0 bg-gradient-to-t from-background to-background/30" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-foreground">
            <div className="container px-4 md:px-6">
              <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl font-headline">
                Streamline Your Club, Amplify Your Impact
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/80 md:text-xl">
                Club Central is the all-in-one platform designed to simplify
                club management, so you can focus on building your community.
              </p>
              <div className="mt-8">
                <Button size="lg" asChild>
                  <Link href="/dashboard">Explore the Dashboard</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="container mx-auto py-16 px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
             <div className="mb-12 md:mb-0">
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl font-headline">
                Powerful Features, Effortless Management
                </h2>
                <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
                Everything you need to run your club efficiently, all in one place.
                </p>
                <div className="relative mt-8 h-80 w-full rounded-xl shadow-lg">
                    {featuresImage && <Image
                        src={featuresImage.imageUrl}
                        alt={featuresImage.description}
                        fill
                        className="object-cover rounded-xl"
                        data-ai-hint={featuresImage.imageHint}
                    />}
                </div>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
                {features.slice(0,4).map((feature) => (
                <div key={feature.title} className="flex flex-col">
                    <div className="flex flex-row items-start gap-4">
                        <div className="rounded-full bg-primary/10 p-3 flex items-center justify-center">
                            {feature.icon}
                        </div>
                        <div>
                            <h3 className="text-xl font-bold font-headline">{feature.title}</h3>
                            <p className="text-muted-foreground mt-1">{feature.description}</p>
                        </div>
                    </div>
                </div>
                ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-muted/50">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-8 px-4 md:flex-row md:px-6">
          <div className="flex items-center gap-2">
            <Logo className="h-6 w-6 text-primary" />
            <span className="font-semibold">Club Central</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Club Central. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
