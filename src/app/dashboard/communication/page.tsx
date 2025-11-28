import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { communications } from '@/lib/data';
import { Send } from 'lucide-react';

export default function CommunicationPage() {
  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-bold font-headline">Communication Hub</h1>
        <p className="text-muted-foreground">
          Share announcements and see what's new in the club.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create an Announcement</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid w-full gap-2">
            <Textarea placeholder="Type your message here..." />
            <Button>
              <Send className="mr-2 h-4 w-4" />
              Post Announcement
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {communications.map((comm) => (
          <Card key={comm.id}>
            <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                <Avatar className="h-12 w-12 border">
                  <AvatarImage src={comm.avatarUrl} alt={comm.author} />
                  <AvatarFallback>{comm.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="grid gap-1">
                    <div className='flex items-baseline gap-2'>
                        <p className="font-semibold">{comm.author}</p>
                        <p className="text-xs text-muted-foreground">{comm.timestamp}</p>
                    </div>
                    <p className="text-sm text-foreground">
                        {comm.content}
                    </p>
                </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
