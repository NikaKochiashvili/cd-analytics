import { login } from './actions'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function LoginPage() {
  return (
    <div className="flex h-screen w-full items-center justify-center p-4 bg-background relative overflow-hidden">
      {/* Decorative background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      
      <div className="w-full max-w-md relative z-10">
        <div className="mb-6 flex flex-col items-center justify-center space-y-2">
          <div className="flex items-center gap-2 mb-2 font-mono text-xl font-semibold uppercase tracking-widest text-foreground">
            CP <span className="text-primary">•</span> Analytics
          </div>
        </div>

        <Card className="border-border bg-surface/50 backdrop-blur-xl shadow-2xl">
          <form action={login}>
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-bold tracking-tight">შესვლა (Login)</CardTitle>
              <CardDescription className="text-muted-foreground">
                შეიყვანეთ თქვენი ელ-ფოსტა და პაროლი სისტემაში შესასვლელად
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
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
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">პაროლი</Label>
                  <Link href="#" className="text-xs text-primary hover:underline font-medium">
                    დაგავიწყდათ?
                  </Link>
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="bg-background/50"
                  placeholder="••••••••"
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <Button className="w-full font-medium" type="submit">
                სისტემაში შესვლა
              </Button>
              <div className="text-center text-sm text-muted-foreground">
                არ გაქვთ ანგარიში?{' '}
                <Link href="/register" className="font-semibold text-primary hover:underline">
                  რეგისტრაცია
                </Link>
              </div>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  )
}
