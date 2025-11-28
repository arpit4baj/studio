import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { events } from '@/lib/data';
import { PlusCircle, MapPin, Users, Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';

export default function EventsPage() {
  const upcomingEvents = events.filter(e => e.date >= new Date());

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-headline">Events</h1>
          <p className="text-muted-foreground">
            Browse and manage all club events.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Event
        </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {upcomingEvents.map((event) => (
          <Card key={event.id} className="flex flex-col">
            <CardHeader className="p-0">
                <div className="relative h-48 w-full">
                    <Image
                        src={event.imageUrl}
                        alt={event.title}
                        layout="fill"
                        objectFit="cover"
                        className="rounded-t-lg"
                    />
                </div>
            </CardHeader>
            <CardContent className="flex-grow p-6">
                <CardTitle className="text-xl mb-2 font-headline">{event.title}</CardTitle>
                <div className="text-sm text-muted-foreground space-y-2">
                    <div className="flex items-center gap-2">
                        <CalendarIcon className="h-4 w-4" />
                        <span>{format(event.date, 'EEEE, MMMM d, yyyy')} at {format(event.date, 'h:mm a')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>{event.attendees} registered</span>
                    </div>
                </div>
                <CardDescription className="mt-4 line-clamp-3">{event.description}</CardDescription>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Register</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
