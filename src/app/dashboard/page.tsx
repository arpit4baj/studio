'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  Users,
  UserCheck,
  CalendarPlus,
  MessageSquare,
  ArrowUpRight,
} from 'lucide-react';
import { members, events, communications } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const engagementData = [
  { month: 'Jan', active: 30 },
  { month: 'Feb', active: 45 },
  { month: 'Mar', active: 40 },
  { month: 'Apr', active: 55 },
  { month: 'May', active: 62 },
  { month: 'Jun', active: 70 },
];

const attendanceData = [
    { name: 'Kick-off', attendance: 45 },
    { name: 'Networking', attendance: 120 },
    { name: 'AI Lecture', attendance: 80 },
    { name: 'Hackathon', attendance: 75 },
];


export default function DashboardPage() {
  const totalMembers = members.length;
  const activeMembers = members.filter((m) => m.status === 'Active').length;
  const upcomingEventsCount = events.filter(e => e.date > new Date()).length;

  return (
    <div className="grid gap-4 md:gap-8 md:grid-cols-1 lg:grid-cols-3">
      <div className="grid gap-4 md:grid-cols-3 lg:col-span-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalMembers}</div>
            <p className="text-xs text-muted-foreground">+5 since last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Members</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeMembers}</div>
            <p className="text-xs text-muted-foreground">
              {((activeMembers / totalMembers) * 100).toFixed(0)}% engagement
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
            <CalendarPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingEventsCount}</div>
            <p className="text-xs text-muted-foreground">
              1 scheduled this week
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:gap-8 lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Member Engagement</CardTitle>
            <CardDescription>Active members over the last 6 months.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}`}
                />
                 <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--background))',
                      borderColor: 'hsl(var(--border))'
                    }}
                  />
                <Bar dataKey="active" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Event Attendance</CardTitle>
                <CardDescription>Attendance numbers for recent major events.</CardDescription>
            </CardHeader>
            <CardContent>
                 <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={attendanceData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                        <XAxis type="number" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis type="category" dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} width={80} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'hsl(var(--background))',
                            borderColor: 'hsl(var(--border))'
                          }}
                        />
                        <Bar dataKey="attendance" fill="hsl(var(--accent))" radius={[0, 4, 4, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI Recommendations</CardTitle>
            <CardDescription>Suggested events and discussions for you.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
              <div className="flex items-center gap-4 rounded-lg border p-3">
                <CalendarPlus className="h-6 w-6 text-accent" />
                <div className="grid gap-1">
                    <p className="text-sm font-medium">Event: Industry Networking Night</p>
                    <p className="text-sm text-muted-foreground">You might be interested in this career-focused event.</p>
                </div>
                <Button asChild size="sm" className="ml-auto">
                    <Link href="/dashboard/events">View</Link>
                </Button>
              </div>
              <div className="flex items-center gap-4 rounded-lg border p-3">
                <MessageSquare className="h-6 w-6 text-accent" />
                <div className="grid gap-1">
                    <p className="text-sm font-medium">Discussion: Volunteer for Networking Night</p>
                    <p className="text-sm text-muted-foreground">A chance to get more involved in event planning.</p>
                </div>
                <Button asChild size="sm" className="ml-auto">
                    <Link href="/dashboard/communication">Read</Link>
                </Button>
              </div>
          </CardContent>
        </Card>

      </div>

      <div className="grid gap-4 md:gap-8 lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Recent Announcements</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6">
            {communications.map((comm) => (
              <div key={comm.id} className="flex items-start gap-4">
                <Avatar className="h-10 w-10 border">
                  <AvatarImage src={comm.avatarUrl} alt={comm.author} />
                  <AvatarFallback>{comm.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="grid gap-1">
                  <p className="text-sm font-medium leading-none">
                    {comm.author}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {comm.content}
                  </p>
                  <p className="text-xs text-muted-foreground/80">{comm.timestamp}</p>
                </div>
              </div>
            ))}
          </CardContent>
          <CardFooter>
            <Button asChild className="w-full">
              <Link href="/dashboard/communication">
                All Announcements <ArrowUpRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
