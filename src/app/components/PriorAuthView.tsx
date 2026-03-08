import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/app/components/ui/tabs";
import { Card } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Button } from "@/app/components/ui/button";
import { Textarea } from "@/app/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/app/components/ui/accordion";
import { Upload, Calendar, Send, FileText, BookOpen, MapPin, Stethoscope, ClipboardList, History, Code } from "lucide-react";

export function PriorAuthView() {
  const [selectedTab, setSelectedTab] = useState("input");

  // Request Details Form Component
  const RequestDetailsForm = () => (
    <Card className="p-6 bg-white shadow-sm border border-gray-200 h-[600px] overflow-y-auto">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">Request Details</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="col-span-1">
          <Label htmlFor="guidelines" className="text-xs text-gray-600 mb-2 flex items-center gap-1.5">
            <BookOpen className="size-3.5" />
            Guidelines
          </Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select guidelines" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="medicare">Medicare</SelectItem>
              <SelectItem value="medicaid">Medicaid</SelectItem>
              <SelectItem value="commercial">Commercial</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="col-span-1">
          <Label htmlFor="state" className="text-xs text-gray-600 mb-2 flex items-center gap-1.5">
            <MapPin className="size-3.5" />
            State
          </Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select a State" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ca">California</SelectItem>
              <SelectItem value="ny">New York</SelectItem>
              <SelectItem value="tx">Texas</SelectItem>
              <SelectItem value="fl">Florida</SelectItem>
              <SelectItem value="il">Illinois</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="col-span-2">
          <Label htmlFor="authRequest" className="text-xs text-gray-600 mb-2 flex items-center gap-1.5">
            <Stethoscope className="size-3.5" />
            Prior Authorization Request
          </Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select service" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mri">Magnetic Resonance Imaging (MRI)</SelectItem>
              <SelectItem value="ct">CT Scan</SelectItem>
              <SelectItem value="pet">PET Scan</SelectItem>
              <SelectItem value="ultrasound">Ultrasound</SelectItem>
              <SelectItem value="xray">X-Ray</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="col-span-2">
          <Accordion type="multiple" className="w-full">
            <AccordionItem value="diagnosis" className="border-b-0 mb-4">
              <AccordionTrigger className="text-xs font-semibold text-gray-900 hover:no-underline py-3 border border-gray-200 rounded-lg px-3">
                <span className="flex items-center gap-1.5">
                  <ClipboardList className="size-3.5" />
                  Diagnosis
                </span>
              </AccordionTrigger>
              <AccordionContent className="pt-3 px-3">
                <Textarea 
                  id="diagnosis" 
                  placeholder="Enter diagnosis information..."
                  className="min-h-[100px] resize-none"
                />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="medical-history" className="border-b-0">
              <AccordionTrigger className="text-xs font-semibold text-gray-900 hover:no-underline py-3 border border-gray-200 rounded-lg px-3">
                <span className="flex items-center gap-1.5">
                  <History className="size-3.5" />
                  Medical History
                </span>
              </AccordionTrigger>
              <AccordionContent className="pt-3 px-3">
                <Textarea 
                  id="medicalHistory" 
                  placeholder="Enter medical history..."
                  className="min-h-[80px] resize-none"
                />
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        <div className="col-span-2">
          <Label htmlFor="cptCode" className="text-xs text-gray-600 mb-2 flex items-center gap-1.5">
            <Code className="size-3.5" />
            CPT or HCPCS
          </Label>
          <Input id="cptCode" placeholder="Enter CPT or HCPCS code" />
        </div>

        {/* Submit Button */}
        <div className="col-span-2">
          <Button className="w-full bg-blue-600 hover:bg-blue-700 h-11 text-base font-medium">
            <Send className="size-5 mr-2" />
            Generate Authorization
          </Button>
        </div>

        {/* Message */}
        <div className="col-span-2 pt-8 pb-4 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            Most requests are processed within 24-48 hours. You'll receive a notification once your request is reviewed.
          </p>
        </div>
      </div>
    </Card>
  );

  // Chat Assistant Component
  const ChatAssistant = () => (
    <Card className="p-6 bg-white shadow-sm border border-gray-200 flex flex-col h-[600px]">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">Chat Assistant</h3>
      
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        <div className="flex gap-3">
          <div className="size-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-medium text-blue-600">AI</span>
          </div>
          <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
            <p className="text-sm text-gray-800">Hello! I'm here to help you with your prior authorization request. What information do you need assistance with?</p>
          </div>
        </div>

        <div className="flex gap-3 justify-end">
          <div className="bg-blue-600 rounded-lg p-3 max-w-[80%]">
            <p className="text-sm text-white">I need help with clinical justification for an MRI request.</p>
          </div>
          <div className="size-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-medium text-gray-600">You</span>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="size-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-medium text-blue-600">AI</span>
          </div>
          <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
            <p className="text-sm text-gray-800">I'd be happy to help with your MRI clinical justification. Please provide the diagnosis code and the specific reason for the imaging request.</p>
          </div>
        </div>
      </div>

      {/* Chat Input */}
      <div className="border-t border-gray-200 pt-4">
        <div className="flex gap-2">
          <Input 
            placeholder="Type your message..." 
            className="flex-1"
          />
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Send className="size-4" />
          </Button>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="h-full flex flex-col">
      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 px-8">
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="bg-transparent border-b-0 h-auto p-0">
            {/* Pre-Auth tab - visible only on mobile */}
            <TabsTrigger 
              value="pre-auth" 
              className="md:hidden rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-3"
            >
              Pre-Auth
            </TabsTrigger>
            <TabsTrigger 
              value="chat"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-3"
            >
              Chat
            </TabsTrigger>
            <TabsTrigger 
              value="input" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-3"
            >
              Input
            </TabsTrigger>
            <TabsTrigger 
              value="output"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-3"
            >
              Output
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {/* Pre-Auth Tab - Mobile Only */}
        {selectedTab === "pre-auth" && (
          <div className="p-8 md:hidden">
            <RequestDetailsForm />
          </div>
        )}

        {selectedTab === "input" && (
          <div className="p-8">
            {/* Desktop: Two columns side by side */}
            {/* Mobile: Only Chat Assistant */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl">
              {/* Left Column - Request Details - Desktop Only */}
              <div className="hidden md:block">
                <RequestDetailsForm />
              </div>

              {/* Right Column - Chat Assistant - Desktop Only */}
              <div className="hidden md:block">
                <ChatAssistant />
              </div>
            </div>
            
            {/* Mobile: Show message to use Pre-Auth tab */}
            <div className="md:hidden">
              <Card className="p-8 bg-white shadow-sm border border-gray-200">
                <div className="text-center py-12">
                  <div className="size-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="size-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Use Pre-Auth or Chat Tabs</h3>
                  <p className="text-sm text-gray-500">Access the form in Pre-Auth tab or chat in Chat tab</p>
                </div>
              </Card>
            </div>
          </div>
        )}

        {selectedTab === "chat" && (
          <div className="p-8">
            <div className="max-w-3xl mx-auto">
              <ChatAssistant />
            </div>
          </div>
        )}

        {selectedTab === "output" && (
          <div className="p-8">
            <Card className="p-8 bg-white shadow-sm border border-gray-200 max-w-3xl mx-auto">
              <div className="text-center py-12">
                <div className="size-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="size-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Submissions Yet</h3>
                <p className="text-sm text-gray-500">Submit a prior authorization request to see the output here</p>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}