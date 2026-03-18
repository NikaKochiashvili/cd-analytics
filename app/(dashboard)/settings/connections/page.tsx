"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { Settings, RefreshCw, Key, MapPin, Fuel, AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function ConnectionsSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">ინტეგრაციები (Data Connections)</h2>
        <p className="text-muted-foreground">გარე სისტემებთან კავშირის მართვა და სინქრონიზაციის სტატუსები</p>
      </div>

      <Alert className="bg-primary/5 border-primary/20">
        <AlertCircle className="h-4 w-4 text-primary" />
        <AlertTitle className="text-primary font-bold">ავტომატური სინქრონიზაცია</AlertTitle>
        <AlertDescription className="text-muted-foreground">
          სისტემა მონაცემებს ავტომატურად აახლებს ყოველ ღამე 01:00 საათზე. საჭიროების შემთხვევაში გამოიყენეთ ხელით სინქრონიზაციის ღილაკი.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6">
        {/* Rs.ge Integration */}
        <Card className="bg-surface border-border overflow-hidden">
          <div className="p-6 flex flex-col md:flex-row gap-6 justify-between md:items-center">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg shrink-0">
                <Key className="h-6 w-6 text-primary" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-lg text-foreground">Rs.ge შემოსავლების სამსახური</h3>
                  <StatusBadge variant="success" dot>აქტიური</StatusBadge>
                </div>
                <p className="text-sm text-muted-foreground">
                  ბოლო სინქრონიზაცია: <span className="font-medium text-foreground">დღეს, 01:15 AM</span>
                </p>
                <div className="text-xs text-muted-foreground mt-2">
                  იღებს: გაყიდვების ზედნადებებს, ტრანსპორტირების ინვოისებს
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Settings className="h-4 w-4" /> კონფიგურაცია
              </Button>
              <Button size="sm" className="gap-2">
                <RefreshCw className="h-4 w-4" /> სინქრონიზაცია
              </Button>
            </div>
          </div>
        </Card>

        {/* GPS Integration */}
        <Card className="bg-surface border-border overflow-hidden">
          <div className="p-6 flex flex-col md:flex-row gap-6 justify-between md:items-center">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-warning/10 rounded-lg shrink-0">
                <MapPin className="h-6 w-6 text-warning" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-lg text-foreground">GPS პროვაიდერი (Wialon)</h3>
                  <StatusBadge variant="warning" dot>შეფერხება</StatusBadge>
                </div>
                <p className="text-sm text-muted-foreground">
                  ბოლო სინქრონიზაცია: <span className="font-medium text-foreground">გუშინ, 02:00 AM</span>
                </p>
                <div className="text-xs text-destructive mt-1 bg-destructive/10 px-2 py-1 rounded inline-block border border-destructive/20">
                  შეცდომა: API Access Token ვადაგასულია
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-2 border-destructive/50 text-destructive hover:bg-destructive/10">
                <Settings className="h-4 w-4" /> გასაღების განახლება
              </Button>
            </div>
          </div>
        </Card>

        {/* Rompetrol Integration */}
        <Card className="bg-surface border-border overflow-hidden">
          <div className="p-6 flex flex-col md:flex-row gap-6 justify-between md:items-center">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-secondary rounded-lg shrink-0">
                <Fuel className="h-6 w-6 text-muted-foreground" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-lg text-foreground">საწვავი (Rompetrol)</h3>
                  <StatusBadge variant="default">გათიშული</StatusBadge>
                </div>
                <p className="text-sm text-muted-foreground">
                  ბოლო სინქრონიზაცია: <span className="text-muted-foreground/50">არ მოიძებნა</span>
                </p>
                <div className="text-xs text-muted-foreground mt-2">
                  საშუალებას გაძლევთ ატვირთოთ Excel ფაილი ან დაუკავშირდეთ B2B პორტალს
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Settings className="h-4 w-4" /> დაყენება
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
