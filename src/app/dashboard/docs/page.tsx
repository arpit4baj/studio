import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function DocsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Documentation</CardTitle>
        <CardDescription>
          Club documentation and resources.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>Documentation will be available here.</p>
      </CardContent>
    </Card>
  );
}
