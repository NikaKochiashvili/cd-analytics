import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function GeneralSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">ზოგადი პარამეტრები</h2>
        <p className="text-muted-foreground">კომპანიის ძირითადი ინფორამცია და ბილინგი</p>
      </div>

      <Card className="bg-surface border-border">
        <CardHeader>
          <CardTitle>კომპანიის პროფილი</CardTitle>
          <CardDescription>ეს მონაცემები გამოჩნდება სისტემურ რეპორტებზე</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>კომპანიის სახელი</Label>
              <Input defaultValue="CP Company Demo" className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label>საიდენტიფიკაციო קოდი</Label>
              <Input defaultValue="400012345" className="bg-background/50 font-mono" />
            </div>
          </div>
          <Button>შენახვა</Button>
        </CardContent>
      </Card>
    </div>
  );
}
