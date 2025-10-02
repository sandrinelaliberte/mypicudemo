import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import PatientSection from "@/components/PatientSection";
import PatientDetail from "@/components/PatientDetail";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ScoreCard from "@/components/ScoreCard";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useOrganizeTour } from "@/hooks/useOrganizeTour";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, X, ChevronDown, ChevronRight } from "lucide-react";
import { pedData, getPatientsForPed, getSavedPatientOrders, savePatientOrders } from "@/utils/patientOrdering";
const Index = () => {
  const navigate = useNavigate();
  const [selectedPed, setSelectedPed] = useState("PED A");
  const {
    organizeTourMode,
    currentVisit,
    completedVisits,
    toggleOrganizeTour,
    startVisit,
    completeVisit,
    cancelVisit
  } = useOrganizeTour();
  const {
    toast
  } = useToast();
  const [patientOrders, setPatientOrders] = useState(() => getSavedPatientOrders());
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, {
    coordinateGetter: sortableKeyboardCoordinates
  }));
  const patientsPedA = [{
    id: "#25",
    name: "Dave, Alex (M)",
    age: "4y 6m 12d",
    weight: "15.5 kg",
    picuId: "D2",
    pelodScore: 30,
    adherence: 56,
    diagnosis: "Traumatic brain injury",
    exam: "CT SCAN",
    priority: "Priority"
  }, {
    id: "#23",
    name: "Brassel, Benjamin (M)",
    age: "10d",
    weight: "4.5 kg",
    picuId: "D3",
    pelodScore: 18,
    adherence: 70,
    diagnosis: "Respiratory distress"
  }, {
    id: "#24",
    name: "Gagnon, Eli (F)",
    age: "3y 4m 12d",
    weight: "14.8 kg",
    picuId: "D5",
    pelodScore: 17,
    adherence: 74,
    diagnosis: "Pneumonia"
  }, {
    id: "#22",
    name: "Bunneux, Charlotte (F)",
    age: "10d",
    weight: "3.5 kg",
    picuId: "D3",
    pelodScore: 17,
    adherence: 78,
    diagnosis: "Convulsions",
    exam: "CT SCAN"
  }, {
    id: "#21",
    name: "Edgeworth, Etienne (M)",
    age: "7y 2m 6d",
    weight: "24.3 kg",
    picuId: "D2",
    pelodScore: 12,
    adherence: 89,
    diagnosis: "Post-op Adeno-Amygdalectomy"
  }, {
    id: "#17",
    name: "Holy, Lucy (F)",
    age: "7d",
    weight: "3.7 kg",
    picuId: "D6",
    pelodScore: 10,
    adherence: 90,
    diagnosis: "Transposition of large vessels"
  }, {
    id: "#16",
    name: "Ibrahim, Hakim (M)",
    age: "5y",
    weight: "18.2 kg",
    picuId: "D113",
    pelodScore: 9,
    adherence: 71,
    diagnosis: "Dilated cardiomyopathy"
  }, {
    id: "#14",
    name: "Gomes, Pamela (F)",
    age: "4m 15d",
    weight: "7.8 kg",
    picuId: "D35",
    pelodScore: 8,
    adherence: 72,
    diagnosis: "Diaphragmatic hernia",
    exam: "Thoracic scan"
  }];
  const patientsPedB = [{
    id: "#34",
    name: "Martinez, Sofia (F)",
    age: "2y 8m 4d",
    weight: "12.3 kg",
    picuId: "B7",
    pelodScore: 22,
    adherence: 65,
    diagnosis: "Severe asthma",
    exam: "Chest X-ray"
  }, {
    id: "#32",
    name: "Thompson, James (M)",
    age: "6m 12d",
    weight: "8.1 kg",
    picuId: "B4",
    pelodScore: 19,
    adherence: 58,
    diagnosis: "Bronchiolitis"
  }, {
    id: "#31",
    name: "Wilson, Emma (F)",
    age: "8y 3m 7d",
    weight: "28.5 kg",
    picuId: "B2",
    pelodScore: 15,
    adherence: 82,
    diagnosis: "Appendicitis",
    priority: "Urgent"
  }, {
    id: "#28",
    name: "Johnson, Michael (M)",
    age: "1y 5m 20d",
    weight: "10.2 kg",
    picuId: "B8",
    pelodScore: 14,
    adherence: 76,
    diagnosis: "Gastroenteritis"
  }];
  const patientsPedC = [{
    id: "#45",
    name: "Brown, Olivia (F)",
    age: "5y 2m 18d",
    weight: "19.7 kg",
    picuId: "C12",
    pelodScore: 26,
    adherence: 62,
    diagnosis: "Sepsis",
    exam: "Blood culture",
    priority: "Critical"
  }, {
    id: "#42",
    name: "Davis, Noah (M)",
    age: "3m 8d",
    weight: "5.8 kg",
    picuId: "C5",
    pelodScore: 21,
    adherence: 68,
    diagnosis: "Meningitis"
  }, {
    id: "#41",
    name: "Miller, Ava (F)",
    age: "12y 6m 3d",
    weight: "45.2 kg",
    picuId: "C1",
    pelodScore: 16,
    adherence: 85,
    diagnosis: "Diabetic ketoacidosis"
  }];
  // Helper function to get current patients for selected PED
  const getCurrentPatients = () => {
    return getPatientsForPed(selectedPed as keyof typeof pedData, organizeTourMode, patientOrders);
  };
  const handleDragEnd = (event: any) => {
    const {
      active,
      over
    } = event;
    if (active.id !== over.id) {
      const currentPatients = getCurrentPatients();
      const oldIndex = currentPatients.findIndex(patient => patient.id === active.id);
      const newIndex = currentPatients.findIndex(patient => patient.id === over.id);
      const newOrder = arrayMove(patientOrders[selectedPed], oldIndex, newIndex);
      const updatedOrders = {
        ...patientOrders,
        [selectedPed]: newOrder
      };
      setPatientOrders(updatedOrders);
      savePatientOrders(updatedOrders);
    }
  };
  const handleStartTour = () => {
    const currentPatients = getCurrentPatients();
    if (currentPatients.length > 0) {
      const firstPatient = currentPatients[0];
      handlePatientSelect(firstPatient.id);
    }
  };

  const handleOrganizeTourToggle = () => {
    toggleOrganizeTour();
    if (!organizeTourMode) {
      toast({
        title: "Organize Tour Activated",
        description: "You can now drag patients to reorder and track visits."
      });
    } else {
      toast({
        title: "Organize Tour Deactivated", 
        description: "Tour mode has been turned off. Patient order has been saved."
      });
    }
  };
  const handleStartVisit = (patient: any) => {
    startVisit(patient);
    toast({
      title: "Visit Started",
      description: `Now visiting ${patient.name} (${patient.id})`
    });
  };
  const handleCompleteVisit = () => {
    if (currentVisit) {
      completeVisit();
      toast({
        title: "Visit Completed",
        description: `Visit for ${currentVisit.name} (${currentVisit.id}) has been marked as complete.`,
        className: "border-green-500 text-green-700"
      });
    }
  };
  const handleCancelVisit = () => {
    if (currentVisit) {
      cancelVisit();
      toast({
        title: "Visit Cancelled",
        description: `Visit for ${currentVisit.name} (${currentVisit.id}) has been cancelled.`,
        variant: "destructive"
      });
    }
  };
  const handlePatientSelect = (patient: any) => {
    navigate('/optistats', {
      state: {
        selectedPatient: patient
      }
    });
  };
  return <div className="min-h-screen bg-background">
      <Header 
        selectedPatientName={currentVisit?.name}
        organizeTourMode={organizeTourMode}
        patientOrders={patientOrders}
        selectedPed={selectedPed}
      />
      
      <main className="p-3 md:p-6">
        {/* Dashboard Overview */}
        <div className="mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3 md:space-x-6 flex-wrap gap-2">
             <Button asChild variant="outline" size="sm">
                  <a href="statics.teams.cdn.office.net/evergreen-assets/safelinks/2/atp-safelinks.html" target="_blank" rel="noopener noreferrer">
                    TVL Acess
                  </a>
                </Button>
            
            <Button variant="outline" className="text-primary border-primary px-6" onClick={handleOrganizeTourToggle}>
              Organize Tour
            </Button>

            {organizeTourMode && (
              <Button variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={handleStartTour}>
                Start Tour
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}
          </div>
          
          <div className="flex items-start space-x-2 md:space-x-4 overflow-x-auto w-full md:w-auto pb-2">
            {/* Unit's PELOD */}
            <div className="text-center flex-shrink-0">
              <div className="text-xs text-muted-foreground mb-2">Unit's PELOD</div>
              <div className="w-10 h-10 md:w-12 md:h-12 border-2 border-primary rounded-lg flex items-center justify-center mb-1 bg-primary text-primary-foreground">
                <div className="text-xs md:text-sm font-bold">
                  {Math.round(getCurrentPatients().reduce((sum, patient) => sum + patient.pelodScore, 0) / getCurrentPatients().length)}
                </div>
              </div>
              
            </div>
            
            {/* Patient Score Cards */}
            <div className="text-center flex-shrink-0">
              <div className="text-xs text-muted-foreground mb-2">Patient PELOD</div>
              <div className="flex items-center space-x-1 md:space-x-2">
              <div className="text-center cursor-pointer hover:opacity-80 transition-opacity" 
                   onClick={() => handlePatientSelect(patientsPedA[0])}>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center mb-1 text-white text-xs md:text-sm font-bold" style={{
                backgroundColor: "hsl(var(--medical-critical))"
              }}>
                  30
                </div>
                <div className="text-[10px] md:text-xs text-muted-foreground">#25</div>
              </div>
              
              <div className="text-center cursor-pointer hover:opacity-80 transition-opacity"
                   onClick={() => handlePatientSelect(patientsPedA[1])}>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center mb-1 text-white text-xs md:text-sm font-bold" style={{
                backgroundColor: "hsl(var(--medical-warning))"
              }}>
                  18
                </div>
                <div className="text-[10px] md:text-xs text-muted-foreground">#23</div>
              </div>
              
              <div className="text-center cursor-pointer hover:opacity-80 transition-opacity"
                   onClick={() => handlePatientSelect(patientsPedA[2])}>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center mb-1 text-white text-xs md:text-sm font-bold" style={{
                backgroundColor: "hsl(var(--medical-warning))"
              }}>
                  17
                </div>
                <div className="text-[10px] md:text-xs text-muted-foreground">#24</div>
              </div>
              
              <div className="text-center cursor-pointer hover:opacity-80 transition-opacity"
                   onClick={() => handlePatientSelect(patientsPedA[3])}>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center mb-1 text-white text-xs md:text-sm font-bold" style={{
                backgroundColor: "hsl(var(--medical-warning))"
              }}>
                  17
                </div>
                <div className="text-[10px] md:text-xs text-muted-foreground">#22</div>
              </div>
              
              <div className="text-center cursor-pointer hover:opacity-80 transition-opacity"
                   onClick={() => handlePatientSelect(patientsPedA[4])}>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center mb-1 text-white text-xs md:text-sm font-bold" style={{
                backgroundColor: "hsl(var(--medical-normal))"
              }}>
                  12
                </div>
                <div className="text-[10px] md:text-xs text-muted-foreground">#21</div>
              </div>
            </div>
            </div>
          </div>
        </div>

        {/* Current Visit Confirmation */}
        {currentVisit && organizeTourMode && <Card className="mb-6 border-primary bg-primary/5 animate-fade-in">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                  <div>
                    <h3 className="font-medium text-foreground">
                      Currently Visiting: {currentVisit.name} ({currentVisit.id})
                    </h3>
                    <p className="text-sm text-muted-foreground">{currentVisit.diagnosis}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button onClick={handleCompleteVisit} className="bg-green-600 hover:bg-green-700 text-white" size="sm">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Complete Visit
                  </Button>
                  <Button onClick={handleCancelVisit} variant="outline" size="sm" className="border-red-500 text-red-600 hover:bg-red-50">
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>}

        {/* Patient Sections */}
        <div className="space-y-4">
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={getCurrentPatients().map(p => p.id)} strategy={verticalListSortingStrategy}>
              <PatientSection title={`Patient Status ${selectedPed}`} patients={getCurrentPatients()} defaultExpanded={true} onPatientSelect={handlePatientSelect} organizeTourMode={organizeTourMode} currentVisit={currentVisit} completedVisits={completedVisits} onStartVisit={handleStartVisit} selectedPed={selectedPed} onPedChange={setSelectedPed} />
            </SortableContext>
          </DndContext>
        </div>
      </main>
    </div>;
};
export default Index;