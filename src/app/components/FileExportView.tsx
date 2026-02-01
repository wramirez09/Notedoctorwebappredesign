import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { Checkbox } from "@/app/components/ui/checkbox";
import { Download, FileText, FileSpreadsheet, File } from "lucide-react";
import logo from "figma:asset/b293bb4d29306483d9a8f858c099890755e2b55d.png";

export function FileExportView() {
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <h1 className="text-2xl font-semibold text-gray-900">File Export</h1>
        <p className="text-sm text-gray-500 mt-1">Export and download patient records and reports</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden p-8">
        <div className="w-full h-full">
          {/* PDF Preview */}
          <Card className="p-0 bg-[#323232] shadow-sm border border-gray-200 h-full overflow-hidden flex flex-col">
            {/* PDF Viewer Controls */}
            <div className="bg-[#474747] px-4 py-2 flex items-center justify-between border-b border-gray-600">
              <div className="flex items-center gap-2">
                <button className="text-white hover:bg-gray-600 p-1 rounded text-xs">
                  ☰
                </button>
                <span className="text-white text-xs">Prior_Auth_Report.pdf</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <button className="text-white hover:bg-gray-600 px-2 py-1 rounded text-xs">−</button>
                  <span className="text-white text-xs">100%</span>
                  <button className="text-white hover:bg-gray-600 px-2 py-1 rounded text-xs">+</button>
                </div>
                <div className="text-white text-xs">1 / 1</div>
                <button className="text-white hover:bg-gray-600 p-1 rounded text-xs">⚙</button>
                <button className="text-white hover:bg-gray-600 p-1 rounded text-xs">↓</button>
              </div>
            </div>

            {/* PDF Document Area */}
            <div className="flex-1 overflow-y-auto bg-[#323232] p-8">
              {/* PDF Page */}
              <div className="bg-white shadow-2xl mx-auto max-w-[612px] min-h-[792px] p-12">
                {/* Header */}
                <div className="border-b-2 border-blue-600 pb-4 mb-6">
                  <div className="flex items-center gap-4">
                    <img src={logo} alt="Logo" className="h-10" />
                    <div>
                      <h1 className="text-2xl font-bold text-gray-900">Prior Authorization Report</h1>
                      <p className="text-sm text-gray-600 mt-1">Generated on January 17, 2026</p>
                    </div>
                  </div>
                </div>

                {/* Patient Information */}
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-3">Patient Information</h2>
                  <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Name:</span>
                      <span className="text-gray-900 ml-2">John Smith</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">DOB:</span>
                      <span className="text-gray-900 ml-2">03/15/1975</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Member ID:</span>
                      <span className="text-gray-900 ml-2">MEM123456789</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Insurance:</span>
                      <span className="text-gray-900 ml-2">Blue Cross Blue Shield</span>
                    </div>
                  </div>
                </div>

                {/* Authorization Details */}
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-3">Authorization Details</h2>
                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Procedure:</span>
                      <span className="text-gray-900 ml-2">Magnetic Resonance Imaging (MRI)</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">CPT Code:</span>
                      <span className="text-gray-900 ml-2">72148</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Diagnosis:</span>
                      <p className="text-gray-900 mt-1">Lower back pain with radiation to left leg, suspected lumbar disc herniation. Patient has failed conservative treatment including physical therapy and medication management.</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Status:</span>
                      <span className="inline-block ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">Approved</span>
                    </div>
                  </div>
                </div>

                {/* Provider Information */}
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-3">Provider Information</h2>
                  <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Provider:</span>
                      <span className="text-gray-900 ml-2">Dr. Sarah Johnson</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">NPI:</span>
                      <span className="text-gray-900 ml-2">1234567890</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Facility:</span>
                      <span className="text-gray-900 ml-2">Memorial Healthcare Center</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Phone:</span>
                      <span className="text-gray-900 ml-2">(555) 123-4567</span>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="border-t border-gray-300 pt-4 mt-8 text-xs text-gray-500 text-center">
                  <p>This document is confidential and intended for authorized use only.</p>
                  <p className="mt-1">Page 1 of 1</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
