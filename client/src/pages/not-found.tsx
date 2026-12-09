import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";
import Seo from "@/components/Seo";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] w-full flex items-center justify-center bg-background px-4">
      <Seo
        title="Page Not Found | Orion Aerial Media"
        description="The requested page could not be found. Return to Orion Aerial Media for aerial photography near Williamsport, PA."
        path="/"
      />
      <Card className="w-full max-w-md">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-destructive" />
            <h1 className="text-2xl font-bold text-foreground">Page Not Found</h1>
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            The page you requested is not available. Return home to view aerial services, representative work, and
            quote options.
          </p>
          <Button className="mt-6" asChild>
            <Link href="/">Back to Home</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}