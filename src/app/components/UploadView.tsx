import { useState } from "react";
import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Upload, File, X, Check } from "lucide-react";
import { Progress } from "@/app/components/ui/progress";

interface UploadedFile {
  id: string;
  name: string;
  size: string;
  status: "uploading" | "complete";
  progress: number;
}

export function UploadView() {
  const [files, setFiles] = useState<UploadedFile[]>([
    {
      id: "1",
      name: "PatientRecords_2026.pdf",
      size: "2.4 MB",
      status: "complete",
      progress: 100
    }
  ]);

  const handleFileUpload = () => {
    const newFile: UploadedFile = {
      id: Date.now().toString(),
      name: "NewDocument.pdf",
      size: "1.8 MB",
      status: "uploading",
      progress: 45
    };
    setFiles([...files, newFile]);
  };

  const removeFile = (id: string) => {
    setFiles(files.filter(f => f.id !== id));
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <h1 className="text-2xl font-semibold text-gray-900">Document Upload</h1>
        <p className="text-sm text-gray-500 mt-1">Upload and manage patient documents</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Upload Area */}
          <Card className="p-8 bg-white shadow-sm border border-gray-200">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-blue-400 transition-colors cursor-pointer">
              <div className="size-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="size-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload Files</h3>
              <p className="text-sm text-gray-500 mb-4">
                Drag and drop your files here, or click to browse
              </p>
              <Button onClick={handleFileUpload} className="bg-blue-600 hover:bg-blue-700">
                Choose Files
              </Button>
              <p className="text-xs text-gray-400 mt-4">
                Supported formats: PDF, DOC, DOCX, JPG, PNG • Max size: 10MB
              </p>
            </div>
          </Card>

          {/* Uploaded Files List */}
          {files.length > 0 && (
            <Card className="p-6 bg-white shadow-sm border border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Uploaded Files ({files.length})</h3>
              
              <div className="space-y-3">
                {files.map((file) => (
                  <div 
                    key={file.id}
                    className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="size-10 bg-blue-50 rounded flex items-center justify-center flex-shrink-0">
                      <File className="size-5 text-blue-600" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                      <p className="text-xs text-gray-500">{file.size}</p>
                      
                      {file.status === "uploading" && (
                        <div className="mt-2">
                          <Progress value={file.progress} className="h-1" />
                          <p className="text-xs text-gray-500 mt-1">{file.progress}% uploaded</p>
                        </div>
                      )}
                    </div>

                    {file.status === "complete" && (
                      <div className="size-8 bg-green-50 rounded-full flex items-center justify-center">
                        <Check className="size-4 text-green-600" />
                      </div>
                    )}

                    <button
                      onClick={() => removeFile(file.id)}
                      className="size-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
