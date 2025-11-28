import { committees, tasks as allTasks } from '@/lib/data';
import { notFound } from 'next/navigation';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Send, ListTodo, MessageSquare } from 'lucide-react';

type CommitteePageProps = {
  params: {
    slug: string;
  };
};

export default function CommitteePage({ params }: CommitteePageProps) {
  const { slug } = params;
  const committee = committees.find((c) => c.slug === slug);
  const tasks = allTasks[slug as keyof typeof allTasks] || [];
  
  if (!committee) {
    notFound();
  }

  const taskStatuses = ['To Do', 'In Progress', 'Done'];

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">{committee.name}</h1>
        <p className="text-muted-foreground">{committee.description}</p>
      </div>
      <Tabs defaultValue="tasks" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="tasks"><ListTodo className="w-4 h-4 mr-2"/>Tasks</TabsTrigger>
          <TabsTrigger value="discussions"><MessageSquare className="w-4 h-4 mr-2"/>Discussions</TabsTrigger>
        </TabsList>
        <TabsContent value="tasks">
          <Card>
            <CardHeader>
              <CardTitle>Task Board</CardTitle>
              <CardDescription>
                Track tasks for the {committee.name}.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
              {taskStatuses.map(status => (
                  <div key={status} className="flex flex-col gap-4">
                      <h3 className="font-semibold text-lg">{status}</h3>
                      {tasks.filter(t => t.status === status).map(task => (
                           <Card key={task.id} className="bg-muted/50">
                               <CardContent className="p-4">
                                   <p className="font-medium">{task.title}</p>
                                   <Badge variant="secondary" className="mt-2">{task.assignee}</Badge>
                               </CardContent>
                           </Card>
                      ))}
                      {tasks.filter(t => t.status === status).length === 0 && (
                        <p className='text-sm text-muted-foreground italic'>No tasks</p>
                      )}
                  </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="discussions">
            <Card>
                <CardHeader>
                    <CardTitle>Committee Discussions</CardTitle>
                    <CardDescription>Announcements and discussions specific to the {committee.name}.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid w-full gap-2">
                        <Textarea placeholder={`Post an update for the ${committee.name}...`} />
                        <Button>
                        <Send className="mr-2 h-4 w-4" />
                        Post
                        </Button>
                    </div>
                    <div className="text-center text-muted-foreground py-8">
                        <p>No discussions yet.</p>
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
