import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { committees } from '@/lib/data';
import { Users, ArrowRight } from 'lucide-react';

export default function CommitteesPage() {
  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-bold font-headline">Committees & Sub-groups</h1>
        <p className="text-muted-foreground">
          Explore and manage the different committees within the club.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {committees.map((committee) => (
          <Card key={committee.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline">{committee.name}</CardTitle>
              <CardDescription className="line-clamp-2 h-10">{committee.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-end">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span>{committee.membersCount} members</span>
                </div>
                 <Button variant="ghost" size="sm" asChild>
                    <Link href={`/dashboard/committees/${committee.slug}`}>
                        View Page <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
