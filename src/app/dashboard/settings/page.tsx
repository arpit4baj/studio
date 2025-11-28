import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Admin Settings</CardTitle>
        <CardDescription>
          Manage your club's settings.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>Settings will be available here.</p>
      </CardContent>
    </Card>
  );
}
