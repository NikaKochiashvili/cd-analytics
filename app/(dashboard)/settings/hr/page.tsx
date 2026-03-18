"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadCloud, FileText, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function PayrollUploader() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setSuccess(false);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    
    // Simulate parsing the Excel file using SheetJS and pushing to Supabase
    setTimeout(() => {
      setUploading(false);
      setSuccess(true);
      setFile(null);
    }, 2000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">HR / ხელფასები</h2>
        <p className="text-muted-foreground">ატვირთეთ თანამშრომლების ყოველთვიური სახელფასო უწყისი Excel-ის ფორმატში.</p>
      </div>

      <Card className="bg-surface border-border">
        <CardHeader>
          <CardTitle>ხელფასების იმპორტი</CardTitle>
          <CardDescription>აუცილებელია ატვირთოთ შაბლონის მიხედვით შევსებული .xlsx ფაილი</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="border-2 border-dashed border-border rounded-lg p-10 flex flex-col items-center justify-center text-center hover:bg-secondary/20 transition-colors">
            {!success ? (
              <>
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <UploadCloud className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-1">აირჩიეთ ფაილი</h3>
                <p className="text-sm text-muted-foreground mb-4">ან ჩააგდეთ ფაილი აქ</p>
                <div className="relative">
                  <input 
                    type="file" 
                    accept=".xlsx, .xls, .csv" 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleFileChange}
                  />
                  <Button variant="secondary">Browse Files</Button>
                </div>
              </>
            ) : (
               <>
                <div className="p-4 bg-success/10 rounded-full mb-4">
                  <CheckCircle2 className="h-8 w-8 text-success" />
                </div>
                <h3 className="font-semibold text-lg text-success mb-1">წარმატებით აიტვირთა</h3>
                <p className="text-sm text-muted-foreground mb-4">მონაცემები ასახულია ბაზაში</p>
                <Button variant="outline" onClick={() => setSuccess(false)}>ახალი ფაილის ატვირთვა</Button>
              </>
            )}
          </div>

          {file && !success && (
            <div className="flex items-center justify-between p-4 bg-background/50 border border-border rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
              </div>
              <Button onClick={handleUpload} disabled={uploading}>
                {uploading ? "იტვირთება..." : "ატვირთვა"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
