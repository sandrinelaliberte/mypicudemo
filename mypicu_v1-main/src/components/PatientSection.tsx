import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronDown, ChevronUp } from "lucide-react";
import PatientCard from "./PatientCard";
import { useState } from "react";
interface Patient {
  id: string;
  name: string;
  age: string;
  weight: string;
  picuId: string;
  pelodScore: number;
  adherence: number;
  diagnosis: string;
  exam?: string;
  priority?: string;
}
interface PatientSectionProps {
  title: string;
  patients: Patient[];
  defaultExpanded?: boolean;
  onPatientSelect?: (patient: Patient) => void;
  organizeTourMode?: boolean;
  currentVisit?: Patient | null;
  completedVisits?: Set<string>;
  onStartVisit?: (patient: Patient) => void;
  selectedPed?: string;
  onPedChange?: (ped: string) => void;
}
const PatientSection = ({
  title,
  patients,
  defaultExpanded = false,
  onPatientSelect,
  organizeTourMode = false,
  currentVisit = null,
  completedVisits = new Set(),
  onStartVisit,
  selectedPed,
  onPedChange
}: PatientSectionProps) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  
  const getPedTitle = (ped: string) => {
    switch (ped) {
      case "PED A":
        return "PED A - Patient Status - PELOD: 15/70";
      case "PED B":
        return "PED B - Patient Status - PELOD: 12/70";
      case "PED C":
        return "PED C - Patient Status - PELOD: 18/70";
      default:
        return ped;
    }
  };

  return <Card className={`mb-4 ${organizeTourMode ? 'border-primary border-2' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Select value={selectedPed} onValueChange={onPedChange}>
              <SelectTrigger className="w-auto border-none bg-transparent text-xl font-medium text-primary p-0 h-auto focus:ring-0">
                <span>{getPedTitle(selectedPed || "")}</span>
              </SelectTrigger>
              <SelectContent className="bg-background border-border shadow-lg z-50 w-64">
                <SelectItem value="PED A" className="flex flex-col items-start py-3">
                  <div className="font-medium">PED A</div>
                  <div className="text-sm text-muted-foreground">Patient Status - PELOD: 15/70</div>
                </SelectItem>
                <SelectItem value="PED B" className="flex flex-col items-start py-3">
                  <div className="font-medium">PED B</div>
                  <div className="text-sm text-muted-foreground">Patient Status - PELOD: 12/70</div>
                </SelectItem>
                <SelectItem value="PED C" className="flex flex-col items-start py-3">
                  <div className="font-medium">PED C</div>
                  <div className="text-sm text-muted-foreground">Patient Status - PELOD: 18/70</div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      
      {<CardContent className="pt-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs md:text-sm text-muted-foreground border-b border-border">
                  <th className="px-2 md:px-4 py-2 font-medium">Patient Info</th>
                  <th className="px-2 md:px-4 py-2 font-medium hidden sm:table-cell">Age</th>
                  <th className="px-2 md:px-4 py-2 font-medium hidden md:table-cell">#D PICU</th>
                  <th className="px-2 md:px-4 py-2 font-medium">PELOD</th>
                  <th className="px-2 md:px-4 py-2 font-medium hidden lg:table-cell">Adherence</th>
                  <th className="px-2 md:px-4 py-2 font-medium hidden xl:table-cell">Diagnosis</th>
                  <th className="px-2 md:px-4 py-2 font-medium hidden lg:table-cell">Exams</th>
                  <th className="px-2 md:px-4 py-2 font-medium hidden md:table-cell">Alarms</th>
                  <th className="px-2 md:px-4 py-2 font-medium hidden lg:table-cell">Tour</th>
                  <th className="px-2 md:px-4 py-2 font-medium">Visit</th>
                </tr>
              </thead>
              <tbody>
                {patients.map((patient, index) => <PatientCard key={patient.id} {...patient} onSelect={() => onPatientSelect?.(patient)} organizeTourMode={organizeTourMode} currentVisit={currentVisit} completedVisits={completedVisits} onStartVisit={onStartVisit} />)}
              </tbody>
            </table>
          </div>
        </CardContent>}
    </Card>;
};
export default PatientSection;