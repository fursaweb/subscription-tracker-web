import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-muted/30 px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-8">
        <header className="space-y-2">
          <Badge variant="secondary">Design foundation</Badge>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Subscription Tracker
          </h1>

          <p className="max-w-2xl text-muted-foreground">
            A modern workspace for tracking subscriptions, renewals, and
            recurring expenses.
          </p>
        </header>

        <Separator />

        <section className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardDescription>Monthly spend</CardDescription>
              <CardTitle className="text-3xl">$84.97</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-muted-foreground">
                Across 8 active subscriptions
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardDescription>Upcoming renewals</CardDescription>
              <CardTitle className="text-3xl">3</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-muted-foreground">
                Due within the next 7 days
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardDescription>Active subscriptions</CardDescription>
              <CardTitle className="text-3xl">8</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-muted-foreground">
                One subscription is paused
              </p>
            </CardContent>
          </Card>
        </section>

        <Card>
          <CardHeader>
            <CardTitle>Add a subscription</CardTitle>
            <CardDescription>
              This form is visual only. API integration will be added later.
            </CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-3 sm:flex-row">
            <Input placeholder="Subscription name" />

            <Button className="sm:shrink-0">Add subscription</Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
