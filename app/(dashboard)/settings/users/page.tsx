"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/ui/status-badge";
import { UserPlus, Search, MoreHorizontal, ShieldAlert } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Mock Data
const usersData = [
  { id: "1", name: "გიორგი გიორგაძე", email: "giorgi@cpanalytics.ge", role: "admin", status: "active" },
  { id: "2", name: "ნინო ნინოშვილი", email: "nino@cpanalytics.ge", role: "analyst", status: "active" },
  { id: "3", name: "დავით დავითაძე", email: "davit@cpanalytics.ge", role: "viewer", status: "invited" },
];

export default function UsersSettings() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">მომხმარებლები (Users)</h2>
          <p className="text-muted-foreground">მართეთ თანამშრომლების წვდომა და როლები</p>
        </div>
        <Button className="gap-2">
          <UserPlus className="h-4 w-4" /> მომხმარებლის დამატება
        </Button>
      </div>

      <Card className="bg-surface border-border flex flex-col overflow-hidden">
        <div className="p-4 border-b border-border bg-surface/50 flex flex-wrap gap-4 items-center">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="მოძებნეთ სახელით ან ელ-ფოსტით..." 
              className="pl-9 bg-background/50"
            />
          </div>
          <Select defaultValue="all">
            <SelectTrigger className="w-[180px] bg-background/50">
              <SelectValue placeholder="როლი" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">ყველა როლი</SelectItem>
              <SelectItem value="admin">ადმინისტრატორი</SelectItem>
              <SelectItem value="analyst">ანალიტიკოსი</SelectItem>
              <SelectItem value="viewer">დამკვირვებელი</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Table>
          <TableHeader className="bg-surface2/80">
            <TableRow className="hover:bg-transparent">
              <TableHead className="font-semibold text-foreground">მომხმარებელი</TableHead>
              <TableHead className="font-semibold text-foreground">ელ-ფოსტა</TableHead>
              <TableHead className="font-semibold text-foreground">როლი</TableHead>
              <TableHead className="font-semibold text-foreground text-center">სტატუსი</TableHead>
              <TableHead className="text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {usersData.map((user) => (
              <TableRow key={user.id} className="hover:bg-secondary/50 transition-colors">
                <TableCell className="font-medium flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
                    {user.name.charAt(0)}
                  </div>
                  {user.name}
                </TableCell>
                <TableCell className="text-muted-foreground">{user.email}</TableCell>
                <TableCell>
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    user.role === 'admin' ? 'bg-destructive/10 text-destructive border border-destructive/20' :
                    user.role === 'analyst' ? 'bg-primary/10 text-primary border border-primary/20' :
                    'bg-secondary text-muted-foreground border border-border'
                  }`}>
                    {user.role === 'admin' && <ShieldAlert className="mr-1 h-3 w-3" />}
                    {user.role}
                  </span>
                </TableCell>
                <TableCell className="text-center">
                  <StatusBadge 
                    variant={user.status === 'active' ? 'success' : 'warning'} 
                    dot={false}
                  >
                    {user.status === 'active' ? 'აქტიური' : 'მოწვეული'}
                  </StatusBadge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" className="text-muted-foreground">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
