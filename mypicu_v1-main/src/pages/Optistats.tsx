import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Brain, Heart, Droplets, Leaf, ChevronRight, ChevronDown, ChevronLeft, Activity, Wind, BarChart3 } from "lucide-react";
import VitalSignCard from "@/components/VitalSignCard";
import { getAllOrderedPatients, getSavedPatientOrders, pedData } from "@/utils/patientOrdering";

const Optistats = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const patientFromState = location.state?.selectedPatient;
  const [selectedPatient, setSelectedPatient] = useState(patientFromState?.id || "#25");
  const [timeRange, setTimeRange] = useState("3h");

  // Update selected patient when navbar selection changes
  useEffect(() => {
    if (patientFromState?.id && patientFromState.id !== selectedPatient) {
      setSelectedPatient(patientFromState.id);
    }
  }, [patientFromState?.id, selectedPatient]);

  // Patient database
  const patientsData = {
    "#25": {
      id: "#25", name: "Dave, Alex (M)", diagnosis: "Traumatic brain injury", 
      weight: "15.5 kg", age: "4y 6m 12d", picuId: "D2", pelodScore: 30, adherence: 56,
      exam: "CT SCAN", priority: "Priority",
      medicalAntecedent: "Left radius fracture, Diabetes, Asthma",
      organScores: [
        { icon: BarChart3, color: "hsl(var(--medical-critical))", value: "30/70", label: "PELOD" },
        { icon: Brain, color: "hsl(var(--medical-warning))", value: "21", label: "Brain" },
        { icon: Heart, color: "hsl(var(--medical-normal))", value: "0", label: "Heart" },
        { icon: Wind, color: "hsl(var(--medical-normal))", value: "0", label: "Lungs" },
      ]
    },
    "#23": {
      id: "#23", name: "Brassel, Benjamin (M)", diagnosis: "Respiratory distress", 
      weight: "4.5 kg", age: "10d", picuId: "D3", pelodScore: 18, adherence: 70,
      medicalAntecedent: "Premature birth, RDS",
      organScores: [
        { icon: BarChart3, color: "hsl(var(--medical-warning))", value: "18/70", label: "PELOD" },
        { icon: Brain, color: "hsl(var(--medical-normal))", value: "0", label: "Brain" },
        { icon: Heart, color: "hsl(var(--medical-normal))", value: "0", label: "Heart" },
        { icon: Wind, color: "hsl(var(--medical-critical))", value: "18", label: "Lungs" },
      ]
    },
    "#24": {
      id: "#24", name: "Gagnon, Eli (F)", diagnosis: "Pneumonia", 
      weight: "14.8 kg", age: "3y 4m 12d", picuId: "D5", pelodScore: 17, adherence: 74,
      medicalAntecedent: "Previous pneumonia, Allergies",
      organScores: [
        { icon: BarChart3, color: "hsl(var(--medical-warning))", value: "17/70", label: "PELOD" },
        { icon: Brain, color: "hsl(var(--medical-normal))", value: "8", label: "Brain" },
        { icon: Heart, color: "hsl(var(--medical-normal))", value: "0", label: "Heart" },
        { icon: Wind, color: "hsl(var(--medical-warning))", value: "9", label: "Lungs" },
      ]
    },
    "#22": {
      id: "#22", name: "Bunneux, Charlotte (F)", diagnosis: "Convulsions", 
      weight: "3.5 kg", age: "10d", picuId: "D3", pelodScore: 17, adherence: 78,
      exam: "CT SCAN",
      medicalAntecedent: "Neonatal seizures, Hypoxic injury",
      organScores: [
        { icon: BarChart3, color: "hsl(var(--medical-warning))", value: "17/70", label: "PELOD" },
        { icon: Brain, color: "hsl(var(--medical-warning))", value: "17", label: "Brain" },
        { icon: Heart, color: "hsl(var(--medical-normal))", value: "0", label: "Heart" },
        { icon: Wind, color: "hsl(var(--medical-normal))", value: "0", label: "Lungs" },
      ]
    },
    "#21": {
      id: "#21", name: "Edgeworth, Etienne (M)", diagnosis: "Post-op Adeno-Amygdalectomy", 
      weight: "24.3 kg", age: "7y 2m 6d", picuId: "D2", pelodScore: 12, adherence: 89,
      medicalAntecedent: "Sleep apnea, Tonsillitis",
      organScores: [
        { icon: BarChart3, color: "hsl(var(--medical-normal))", value: "12/70", label: "PELOD" },
        { icon: Brain, color: "hsl(var(--medical-normal))", value: "5", label: "Brain" },
        { icon: Heart, color: "hsl(var(--medical-normal))", value: "0", label: "Heart" },
        { icon: Wind, color: "hsl(var(--medical-warning))", value: "7", label: "Lungs" },
      ]
    },
    "#17": {
      id: "#17", name: "Holy, Lucy (F)", diagnosis: "Transposition of large vessels", 
      weight: "3.7 kg", age: "7d", picuId: "D6", pelodScore: 10, adherence: 90,
      medicalAntecedent: "Congenital heart defect",
      organScores: [
        { icon: BarChart3, color: "hsl(var(--medical-normal))", value: "10/70", label: "PELOD" },
        { icon: Brain, color: "hsl(var(--medical-normal))", value: "0", label: "Brain" },
        { icon: Heart, color: "hsl(var(--medical-warning))", value: "10", label: "Heart" },
        { icon: Wind, color: "hsl(var(--medical-normal))", value: "0", label: "Lungs" },
      ]
    },
    "#16": {
      id: "#16", name: "Ibrahim, Hakim (M)", diagnosis: "Dilated cardiomyopathy", 
      weight: "18.2 kg", age: "5y", picuId: "D113", pelodScore: 9, adherence: 71,
      medicalAntecedent: "Heart failure, Viral cardiomyopathy",
      organScores: [
        { icon: BarChart3, color: "hsl(var(--medical-normal))", value: "9/70", label: "PELOD" },
        { icon: Brain, color: "hsl(var(--medical-normal))", value: "0", label: "Brain" },
        { icon: Heart, color: "hsl(var(--medical-warning))", value: "9", label: "Heart" },
        { icon: Wind, color: "hsl(var(--medical-normal))", value: "0", label: "Lungs" },
      ]
    },
    "#14": {
      id: "#14", name: "Gomes, Pamela (F)", diagnosis: "Diaphragmatic hernia", 
      weight: "7.8 kg", age: "4m 15d", picuId: "D35", pelodScore: 8, adherence: 72,
      exam: "Thoracic scan",
      medicalAntecedent: "Congenital diaphragmatic hernia, Pulmonary hypoplasia",
      organScores: [
        { icon: BarChart3, color: "hsl(var(--medical-normal))", value: "8/70", label: "PELOD" },
        { icon: Brain, color: "hsl(var(--medical-normal))", value: "0", label: "Brain" },
        { icon: Heart, color: "hsl(var(--medical-normal))", value: "0", label: "Heart" },
        { icon: Wind, color: "hsl(var(--medical-warning))", value: "8", label: "Lungs" },
      ]
    }
  };

  // All patients in proper order (respecting organize tour if available)
  const allPatientsInOrder = getAllOrderedPatients(true, getSavedPatientOrders());

  const currentPatientIndex = allPatientsInOrder.findIndex(p => p.id === selectedPatient);
  const previousPatient = currentPatientIndex > 0 ? allPatientsInOrder[currentPatientIndex - 1] : null;
  const nextPatient = currentPatientIndex < allPatientsInOrder.length - 1 ? allPatientsInOrder[currentPatientIndex + 1] : null;

  const navigateToPatient = (patientId: string) => {
    const patientData = allPatientsInOrder.find(p => p.id === patientId);
    if (patientData) {
      setSelectedPatient(patientId);
      // Update the URL state as well
      navigate('/optistats', { 
        state: { selectedPatient: patientData },
        replace: true
      });
    }
  };

  const getCurrentPatientData = () => {
    return patientsData[selectedPatient] || patientsData["#25"];
  };

  const currentPatientData = getCurrentPatientData();

  // Organ scores data (now dynamic)
  const organScores = currentPatientData.organScores;

  // Therapeutic actions data
  const therapeuticActions = [
    { type: "Prescriptions", color: "hsl(var(--medical-critical))", active: true },
    { type: "Access", color: "hsl(var(--medical-warning))", active: true },
    { type: "Investigation", color: "hsl(var(--medical-normal))", active: false },
    { type: "Consultants", color: "hsl(var(--primary))", active: false }
  ];

  // Problematic indicators data
  const problematicIndicators = [
    {
      id: 1,
      module: "Brain",
      icon: Brain,
      color: "hsl(var(--medical-critical))",
      indicator: "PIC: 27mmHg",
      target: "> 20mmHg",
      trend: "critical",
      analysis: "Elevated intracranial pressure requiring immediate attention",
      chartData: [
        { time: "0h", value: 22 },
        { time: "1h", value: 25 },
        { time: "2h", value: 27 },
        { time: "3h", value: 29 }
      ]
    },
    {
      id: 2,
      module: "Brain",
      icon: Brain,
      color: "hsl(var(--medical-critical))",
      indicator: "PPC: 73mmHg",
      target: "60-70 mmHg",
      trend: "warning",
      analysis: "Cerebral perfusion pressure slightly elevated",
      chartData: [
        { time: "0h", value: 68 },
        { time: "1h", value: 70 },
        { time: "2h", value: 72 },
        { time: "3h", value: 73 }
      ]
    },
    {
      id: 3,
      module: "Brain",
      icon: Brain,
      color: "hsl(var(--medical-critical))",
      indicator: "INH: 1.64",
      target: "< 12",
      trend: "normal",
      analysis: "Within normal range",
      chartData: [
        { time: "0h", value: 1.5 },
        { time: "1h", value: 1.6 },
        { time: "2h", value: 1.64 },
        { time: "3h", value: 1.62 }
      ]
    },
    {
      id: 4,
      module: "Lungs",
      icon: Heart,
      color: "hsl(var(--medical-warning))",
      indicator: "TElex: 32",
      target: "0-30*",
      trend: "warning",
      analysis: "Slightly elevated respiratory parameter",
      chartData: [
        { time: "0h", value: 28 },
        { time: "1h", value: 30 },
        { time: "2h", value: 32 },
        { time: "3h", value: 31 }
      ]
    },
    {
      id: 5,
      module: "Heart",
      icon: Droplets,
      color: "hsl(var(--medical-warning))",
      indicator: "RM: 160 bpm",
      target: "85-123 bpm",
      trend: "critical",
      analysis: "Elevated heart rate requiring monitoring",
      chartData: [
        { time: "0h", value: 140 },
        { time: "1h", value: 150 },
        { time: "2h", value: 160 },
        { time: "3h", value: 158 }
      ]
    }
  ];

  const getTrendBadge = (trend: string) => {
    switch (trend) {
      case "critical":
        return <Badge className="bg-medical-critical text-white text-xs">CRITICAL</Badge>;
      case "warning":
        return <Badge className="bg-medical-warning text-white text-xs">WARNING</Badge>;
      default:
        return <Badge className="bg-medical-normal text-white text-xs">NORMAL</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header selectedPatientName={currentPatientData.name} />
      
      <main className="p-3 md:p-6 space-y-4 md:space-y-6">

        {/* Patient Header */}
        <Card>
          <CardContent className="p-3 md:p-6">
            {/* Patient Info and Organ Scores */}
            <div className="flex flex-col lg:flex-row items-start justify-between gap-4 mb-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="text-base md:text-lg font-medium">
                    {currentPatientData.id} {currentPatientData.name}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" className="text-xs md:text-sm">
                    Admission diagnosis 
                  </Button>
                  <Button asChild variant="outline" size="sm" className="text-xs md:text-sm">
                    <a href="https://www.uptodate.com/login" target="_blank" rel="noopener noreferrer">
                      Up To Date 
                    </a>
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center space-x-1 md:space-x-2 overflow-x-auto w-full lg:w-auto pb-2">
                {organScores.map((organ, index) => {
                  const Icon = organ.icon;
                  
                  // Determine navigation path based on icon type
                  const getNavigationPath = () => {
                    if (Icon === BarChart3) return '/optistats';
                    if (Icon === Brain) return '/optibrain';
                    if (Icon === Heart) return '/optiheart';
                    if (Icon === Droplets || Icon === Wind) return '/optilungs';
                    return '/optistats'; // default
                  };
                  
                  const handleClick = () => {
                    navigate(getNavigationPath(), { 
                      state: { selectedPatient: allPatientsInOrder.find(p => p.id === selectedPatient) }
                    });
                  };
                  
                  return (
                    <div key={index} className="text-center flex-shrink-0">
                      <div 
                        className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center mb-1 cursor-pointer hover:opacity-80 transition-opacity"
                        style={{ backgroundColor: organ.color }}
                        onClick={handleClick}
                      >
                        <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                      </div>
                      <div className="text-[10px] md:text-xs font-bold text-foreground">{organ.value}</div>
                      <div className="text-[10px] md:text-xs text-muted-foreground">{organ.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Patient Details */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-6 text-xs md:text-sm">
              <div>
                <div className="font-medium text-muted-foreground">Weight</div>
                <div className="font-bold">{currentPatientData.weight}</div>
              </div>
              <div>
                <div className="font-medium text-muted-foreground">Age</div>
                <div className="font-bold">{currentPatientData.age}</div>
              </div>
              <div>
                <div className="font-medium text-muted-foreground">#ID PICU</div>
                <div className="font-bold">{currentPatientData.picuId}</div>
              </div>
              <div>
                <div className="font-medium text-muted-foreground">Pelod (7/10)</div>
                <div className="font-bold">{Math.round((currentPatientData.pelodScore / 70) * 100)}%</div>
              </div>
              <div>
                <div className="font-medium text-muted-foreground">Global Adherence (%)</div>
                <div className="font-bold">{currentPatientData.adherence}%</div>
              </div>
              <div>
                <div className="font-medium text-muted-foreground">Admission Diagnosis</div>
                <div className="font-bold">{currentPatientData.diagnosis}</div>
              </div>
              <div className="col-span-2 sm:col-span-3 lg:col-span-6">
                <div className="font-medium text-muted-foreground">Medical Antecedent</div>
                <div className="font-bold">{currentPatientData.medicalAntecedent}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Slot Time Selection */}
        <Card>
          <CardContent className="py-3 md:py-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="text-xs md:text-sm font-medium">Slot Time Selection</div>
              <div className="flex items-center space-x-2 md:space-x-4 w-full sm:w-auto">
                <div className="flex space-x-1 md:space-x-2 overflow-x-auto pb-2 sm:pb-0">
                  {["Now", "Last 3h", "6h", "12h", "24h"].map((range) => (
                    <Button
                      key={range}
                      variant={timeRange === range ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setTimeRange(range)}
                      className={`text-xs md:text-sm flex-shrink-0 ${range === "Last 3h" ? "bg-primary text-primary-foreground" : ""}`}
                    >
                      {range}
                    </Button>
                  ))}
                </div>
                <div className="text-xs md:text-sm hidden sm:block">Range</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Vital Signs */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base md:text-lg">Vital Signs</CardTitle>
          </CardHeader>
          <CardContent className="p-3 md:p-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8">
              <VitalSignCard
                label="FC"
                value="130"
                range="80-120"
                status="critical"
              />
              <VitalSignCard
                label="TAM"
                value="70"
                range="78-85"
                status="critical"
              />
              <VitalSignCard
                label="FR"
                value="25"
                range="20-30"
                status="normal"
              />
              <VitalSignCard
                label="T°"
                value="37"
                range="35-37"
                status="critical"
              />
              <VitalSignCard
                label="SPO2"
                value="95"
                range="90-100"
                status="warning"
              />
            </div>
          </CardContent>
        </Card>

        {/* Therapeutic Actions and Problematic Indicators */}
        <Card>
          <CardHeader>
            <CardTitle>Therapeutic Actions and Problematic Indicators</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Therapeutic Actions */}
            <div className="mb-6">
              <h4 className="font-medium text-foreground mb-3">Therapeutic actions</h4>
              <div className="flex items-center space-x-6 mb-4">
                {therapeuticActions.map((action, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: action.color }}
                    />
                    <span className="text-sm text-muted-foreground">{action.type}</span>
                  </div>
                ))}
              </div>
              
              {/* Timeline */}
              <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                <span>3 hours ago</span>
                <span>Now</span>
              </div>
              
              {/* Action Bar */}
              <div className="bg-primary/20 h-8 rounded mb-2 flex items-center px-4">
                <span className="text-sm font-medium">Midazolam → Cefotaxime → Gentamicine → Metronidazole</span>
              </div>
              
              <div className="text-xs text-muted-foreground mb-4">
                Urinary catheter
              </div>
            </div>

            {/* Problematic Indicators Table */}
            <div>
              <h4 className="font-medium text-foreground mb-3">Problematic indicators</h4>
              
              <div className="space-y-3">
                {/* Table Header */}
                <div className="grid grid-cols-5 gap-4 text-sm font-medium text-muted-foreground border-b pb-2">
                  <div>Module</div>
                  <div>Problematic indicators</div>
                  <div>Clinical target</div>
                  <div>Trend</div>
                  <div className="text-right">Indicator Analysis <ChevronRight className="w-4 h-4 inline" /></div>
                </div>
                
                {/* Table Rows */}
                {problematicIndicators.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.id} className="grid grid-cols-5 gap-4 items-center py-3 border-b">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-8 h-8 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: item.color }}
                        >
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      
                      <div>
                        <div className="font-medium text-foreground">{item.indicator}</div>
                      </div>
                      
                      <div className="text-sm text-muted-foreground">
                        {item.target}
                      </div>
                      
                      <div>
                        {getTrendBadge(item.trend)}
                      </div>
                      
                      <div className="flex items-center justify-end">
                        <div className="w-32 h-16">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={item.chartData}>
                              <Line 
                                type="monotone" 
                                dataKey="value" 
                                stroke={item.color}
                                strokeWidth={2}
                                dot={false}
                              />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                        <ChevronRight className="w-4 h-4 ml-2 text-muted-foreground" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Optistats;