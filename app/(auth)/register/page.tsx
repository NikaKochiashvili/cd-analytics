import { register } from './actions'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center p-4 bg-background relative overflow-hidden">
      {/* Decorative background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      
      <div className="w-full max-w-md relative z-10 py-12">
        <div className="mb-6 flex flex-col items-center justify-center space-y-2">
          <div className="flex items-center gap-2 mb-2 font-mono text-xl font-semibold uppercase tracking-widest text-foreground">
            CP <span className="text-primary">•</span> Analytics
          </div>
        </div>

        <Card className="border-border bg-surface/50 backdrop-blur-xl shadow-2xl">
          <form action={register}>
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-bold tracking-tight">რეგისტრაცია (Register)</CardTitle>
              <CardDescription className="text-muted-foreground">
                შექმენით თქვენი კომპანიის ანგარიში სისტემაში
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="companyName">კომპანიის სახელი</Label>
                <Input
                  id="companyName"
                  name="companyName"
                  type="text"
                  placeholder="შპს დისტრიბუცია"
                  required
                  className="bg-background/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="taxId">საიდენტიფიკაციო კოდი</Label>
                <Input
                  id="taxId"
                  name="taxId"
                  type="text"
                  placeholder="123456789"
                  required
                  className="bg-background/50 font-mono"
                />
              </div>
              <div className="space-y-2 pt-2 border-t border-border">
                <Label htmlFor="fullName">თქვენი სახელი და გვარი</Label>
                <Input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="გიორგი გიორგაძე"
                  required
                  className="bg-background/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">ელ-ფოსტა</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@company.ge"
                  required
                  className="bg-background/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">პაროლი (მინ. 8 სიმბოლო)</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={8}
                  className="bg-background/50"
                  placeholder="••••••••"
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <Button className="w-full font-medium" type="submit">
                ანგარიშის შექმნა
              </Button>
              <div className="text-center text-sm text-muted-foreground">
                უკვე გაქვთ ანგარიში?{' '}
                <Link href="/login" className="font-semibold text-primary hover:underline">
                  შესვლა
                </Link>
              </div>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  )
}
