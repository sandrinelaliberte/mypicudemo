import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { Brain, Heart, Droplets, Leaf, ChevronRight, ChevronDown, ChevronUp, Info, ChevronLeft, BarChart3, Wind } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import VitalSignCard from "@/components/VitalSignCard";
import { getAllOrderedPatients, getSavedPatientOrders } from "@/utils/patientOrdering";

const Optibrain = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const patientFromState = location.state?.selectedPatient;
  const [selectedPatient, setSelectedPatient] = useState(patientFromState?.id || "#25");
  const [timeRange, setTimeRange] = useState("Last 3h");
  const [isPicSectionOpen, setPicSectionOpen] = useState(true);
  const [isAnalysisOpen, setAnalysisOpen] = useState(true);
  const [isObjectivesOpen, setObjectivesOpen] = useState(true);

  // Update selected patient when navbar selection changes
  useEffect(() => {
    if (patientFromState?.id && patientFromState.id !== selectedPatient) {
      setSelectedPatient(patientFromState.id);
    }
  }, [patientFromState?.id, selectedPatient]);

  const patients = [
    // PED A
    { id: "#25", name: "Dave, Alex (M)", diagnosis: "Traumatic brain injury", weight: "15.5 kg", age: "4y 6m 12d", picuId: "D2", pelodScore: 30, adherence: 56, exam: "CT SCAN", priority: "Priority" },
    { id: "#23", name: "Brassel, Benjamin (M)", diagnosis: "Respiratory distress", weight: "4.5 kg", age: "10d", picuId: "D3", pelodScore: 18, adherence: 70 },
    { id: "#24", name: "Gagnon, Eli (F)", diagnosis: "Pneumonia", weight: "14.8 kg", age: "3y 4m 12d", picuId: "D5", pelodScore: 17, adherence: 74 },
    { id: "#22", name: "Bunneux, Charlotte (F)", diagnosis: "Convulsions", weight: "3.5 kg", age: "10d", picuId: "D3", pelodScore: 17, adherence: 78, exam: "CT SCAN" },
    { id: "#21", name: "Edgeworth, Etienne (M)", diagnosis: "Post-op Adeno-Amygdalectomy", weight: "24.3 kg", age: "7y 2m 6d", picuId: "D2", pelodScore: 12, adherence: 89 },
    { id: "#17", name: "Holy, Lucy (F)", diagnosis: "Transposition of large vessels", weight: "3.7 kg", age: "7d", picuId: "D6", pelodScore: 10, adherence: 90 },
    { id: "#16", name: "Ibrahim, Hakim (M)", diagnosis: "Dilated cardiomyopathy", weight: "18.2 kg", age: "5y", picuId: "D113", pelodScore: 9, adherence: 71 },
    { id: "#14", name: "Gomes, Pamela (F)", diagnosis: "Diaphragmatic hernia", weight: "7.8 kg", age: "4m 15d", picuId: "D35", pelodScore: 8, adherence: 72, exam: "Thoracic scan" },
    // PED B
    { id: "#34", name: "Martinez, Sofia (F)", diagnosis: "Severe asthma", weight: "12.3 kg", age: "2y 8m 4d", picuId: "B7", pelodScore: 22, adherence: 65, exam: "Chest X-ray" },
    { id: "#32", name: "Thompson, James (M)", diagnosis: "Bronchiolitis", weight: "8.1 kg", age: "6m 12d", picuId: "B4", pelodScore: 19, adherence: 58 },
    { id: "#31", name: "Wilson, Emma (F)", diagnosis: "Appendicitis", weight: "28.5 kg", age: "8y 3m 7d", picuId: "B2", pelodScore: 15, adherence: 82, priority: "Urgent" },
    { id: "#28", name: "Johnson, Michael (M)", diagnosis: "Gastroenteritis", weight: "10.2 kg", age: "1y 5m 20d", picuId: "B8", pelodScore: 14, adherence: 76 },
    // PED C
    { id: "#45", name: "Brown, Olivia (F)", diagnosis: "Sepsis", weight: "19.7 kg", age: "5y 2m 18d", picuId: "C12", pelodScore: 26, adherence: 62, exam: "Blood culture", priority: "Critical" },
    { id: "#42", name: "Davis, Noah (M)", diagnosis: "Meningitis", weight: "5.8 kg", age: "3m 8d", picuId: "C5", pelodScore: 21, adherence: 68 },
    { id: "#41", name: "Miller, Ava (F)", diagnosis: "Diabetic ketoacidosis", weight: "45.2 kg", age: "12y 6m 3d", picuId: "C1", pelodScore: 16, adherence: 85 }
  ];

  // Patient database with detailed medical data
  const patientsData = {
    "#25": {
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
      medicalAntecedent: "Premature birth, RDS",
      organScores: [
        { icon: BarChart3, color: "hsl(var(--medical-critical))", value: "30/70", label: "PELOD" },
        { icon: Brain, color: "hsl(var(--medical-warning))", value: "21", label: "Brain" },
        { icon: Heart, color: "hsl(var(--medical-normal))", value: "0", label: "Heart" },
        { icon: Wind, color: "hsl(var(--medical-normal))", value: "0", label: "Lungs" },
      ]
    },
    "#24": {
      medicalAntecedent: "Previous pneumonia, Allergies",
      organScores: [
        { icon: BarChart3, color: "hsl(var(--medical-critical))", value: "30/70", label: "PELOD" },
        { icon: Brain, color: "hsl(var(--medical-warning))", value: "21", label: "Brain" },
        { icon: Heart, color: "hsl(var(--medical-normal))", value: "0", label: "Heart" },
        { icon: Wind, color: "hsl(var(--medical-normal))", value: "0", label: "Lungs" },
      ]
    },
    "#22": {
      exam: "CT SCAN",
      medicalAntecedent: "Neonatal seizures, Hypoxic injury",
      organScores: [
        { icon: BarChart3, color: "hsl(var(--medical-critical))", value: "30/70", label: "PELOD" },
        { icon: Brain, color: "hsl(var(--medical-warning))", value: "21", label: "Brain" },
        { icon: Heart, color: "hsl(var(--medical-normal))", value: "0", label: "Heart" },
        { icon: Wind, color: "hsl(var(--medical-normal))", value: "0", label: "Lungs" },
      ]
    },
    "#21": {
      medicalAntecedent: "Sleep apnea, Tonsillitis",
      organScores: [
        { icon: BarChart3, color: "hsl(var(--medical-critical))", value: "30/70", label: "PELOD" },
        { icon: Brain, color: "hsl(var(--medical-warning))", value: "21", label: "Brain" },
        { icon: Heart, color: "hsl(var(--medical-normal))", value: "0", label: "Heart" },
        { icon: Wind, color: "hsl(var(--medical-normal))", value: "0", label: "Lungs" },
      ]
    },
    "#17": {
      medicalAntecedent: "Congenital heart defect",
      organScores: [
        { icon: BarChart3, color: "hsl(var(--medical-critical))", value: "30/70", label: "PELOD" },
        { icon: Brain, color: "hsl(var(--medical-warning))", value: "21", label: "Brain" },
        { icon: Heart, color: "hsl(var(--medical-normal))", value: "0", label: "Heart" },
        { icon: Wind, color: "hsl(var(--medical-normal))", value: "0", label: "Lungs" },
      ]
    },
    "#16": {
      medicalAntecedent: "Heart failure, Viral cardiomyopathy",
      organScores: [
        { icon: BarChart3, color: "hsl(var(--medical-critical))", value: "30/70", label: "PELOD" },
        { icon: Brain, color: "hsl(var(--medical-warning))", value: "21", label: "Brain" },
        { icon: Heart, color: "hsl(var(--medical-normal))", value: "0", label: "Heart" },
        { icon: Wind, color: "hsl(var(--medical-normal))", value: "0", label: "Lungs" },
      ]
    },
    "#14": {
      exam: "Thoracic scan",
      medicalAntecedent: "Congenital diaphragmatic hernia, Pulmonary hypoplasia",
      organScores: [
        { icon: BarChart3, color: "hsl(var(--medical-critical))", value: "30/70", label: "PELOD" },
        { icon: Brain, color: "hsl(var(--medical-warning))", value: "21", label: "Brain" },
        { icon: Heart, color: "hsl(var(--medical-normal))", value: "0", label: "Heart" },
        { icon: Wind, color: "hsl(var(--medical-normal))", value: "0", label: "Lungs" },
      ]
    }
  };

  const getCurrentPatientData = () => {
    return patients.find(p => p.id === selectedPatient) || patients[0];
  };

  const getCurrentPatientMedicalData = () => {
    return patientsData[selectedPatient] || patientsData["#25"];
  };

  const currentPatientData = getCurrentPatientData();
  const currentMedicalData = getCurrentPatientMedicalData();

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
      navigate('/optibrain', {
        state: { selectedPatient: patientData },
        replace: true
      });
    }
  };

  const handlePatientSelect = (patientId: string) => {
    setSelectedPatient(patientId);
    const patient = patients.find(p => p.id === patientId);
    if (patient) {
      navigate('/optibrain', { state: { selectedPatient: patient } });
    }
  };

  // Organ scores data (now dynamic)
  const organScores = currentMedicalData.organScores;

  // PIC monitoring data
  const picData = [
    { time: 90, pic: 30 },
    { time: 100, pic: 18 },
    { time: 110, pic: 8 },
    { time: 120, pic: 15 },
    { time: 130, pic: 25 },
    { time: 140, pic: 35 },
    { time: 150, pic: 40 },
    { time: 160, pic: 32 },
    { time: 170, pic: 20 },
    { time: 180, pic: 15 },
  ];

  // Detailed PIC chart data
  const detailedPicData = [
    { time: 90, pic: 30 },
    { time: 95, pic: 32 },
    { time: 100, pic: 28 },
    { time: 105, pic: 26 },
    { time: 110, pic: 24 },
    { time: 115, pic: 22 },
    { time: 120, pic: 25 },
    { time: 125, pic: 27 },
    { time: 130, pic: 30 },
    { time: 135, pic: 32 },
    { time: 140, pic: 35 },
    { time: 145, pic: 33 },
    { time: 150, pic: 30 },
    { time: 155, pic: 28 },
    { time: 160, pic: 25 },
    { time: 165, pic: 22 },
    { time: 170, pic: 20 },
    { time: 175, pic: 18 },
    { time: 180, pic: 15 },
  ];

  // Clinical indicators
  const clinicalIndicators = [
    { label: "PaCO2", value: "N/A", range: "35-45mmHg", status: "critical" },
    { label: "PIC", value: "27mmHg", range: "< 20mmHg", status: "critical", selected: true },
    { label: "PPC", value: "43mmHg", range: "60-70 mmHg", status: "critical" },
    { label: "INR", value: "1,14", range: "< 1,2", status: "warning" },
    { label: "Head position", value: "32°", range: "0-30°", status: "normal" },
    { label: "Hb", value: "8 g/L", range: "> 7g/L", status: "normal" },
    { label: "Temp.", value: "35,8°C", range: "35-38°C", status: "normal" },
    { label: "Platelets", value: "179 g/L", range: "> 100 g/L", status: "normal" },
    { label: "Glycemia", value: "5.9 mmol/L", range: "5-11 mmol/L", status: "normal" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-medical-critical';
      case 'warning': return 'bg-orange-500';
      case 'normal': return 'bg-medical-normal';
      default: return 'bg-gray-500';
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
                <div className="font-bold">{currentMedicalData.medicalAntecedent}</div>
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
                range="40-160"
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

      {/* PIC, Neurological states and Optimal PPC */}
<Collapsible open={isPicSectionOpen} onOpenChange={setPicSectionOpen}>
  <Card>
    <CollapsibleTrigger asChild>
      <CardHeader className="cursor-pointer hover:bg-accent/50">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <span>PIC, Neurological states and Optimal PPC</span>
            <Info className="w-4 h-4 text-muted-foreground" />
          </CardTitle>
          {isPicSectionOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </CardHeader>
    </CollapsibleTrigger>
    <CollapsibleContent>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          {/* All / PIC Mean */}
          <div className="border-2 border-primary rounded-lg p-3 bg-primary/5 flex flex-col">
            <div className="flex items-center space-x-2 mb-1">
              <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
              <span className="text-sm font-medium">All : 180 min</span>
            </div>
            <div className="text-sm font-medium text-medical-critical">PIC Mean: 26 mmHg</div>
          </div>

          {/* Hyperhemia */}
          <div className="flex flex-col">
            <div className="text-sm text-muted-foreground">Hyperhemia : 70 min</div>
            <div className="text-sm font-medium">27 mmHg</div>
          </div>

          {/* HTIC / Hyp. */}
          <div className="flex flex-col">
            <div className="text-sm text-muted-foreground">HTIC / Hyp.: 60 min</div>
            <div className="text-sm font-medium">26 mmHg</div>
          </div>

          {/* Ischemia */}
          <div className="flex flex-col">
            <div className="text-sm text-muted-foreground">Ischemia : 20 min</div>
            <div className="text-sm font-medium">21 mmHg</div>
          </div>

          {/* Controlled */}
          <div className="flex flex-col">
            <div className="text-sm text-muted-foreground">Controlled : 30 min</div>
            <div className="text-sm font-medium">16 mmHg</div>
          </div>

          {/* Optimal PPC */}
          <div className="flex flex-col items-end">
            <div className="text-sm text-muted-foreground">Optimal PPC</div>
            <div className="text-sm font-medium">72 mmHg</div>
          </div>
        </div>

        {/* PIC Area Chart */}
        <div className="mb-4">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={picData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                <XAxis
                  dataKey="time"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                />
                <Area
                  type="monotone"
                  dataKey="pic"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  fill="hsl(var(--primary))"
                  fillOpacity={0.2}
                  dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between text-sm text-muted-foreground mt-2">
            <span>90 min</span>
            <span>180 min</span>
          </div>
        </div>
      </CardContent>
    </CollapsibleContent>
  </Card>
</Collapsible>


        {/* Analysis of clinical indicators */}
        <Collapsible open={isAnalysisOpen} onOpenChange={setAnalysisOpen}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-accent/50">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <span>Analysis of clinical indicators</span>
                    <Info className="w-4 h-4 text-muted-foreground" />
                  </CardTitle>
                  {isAnalysisOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {clinicalIndicators.map((indicator, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg border-2 ${indicator.selected ? 'border-primary bg-primary/5' : 'border-border'
                        }`}
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        <div className={`w-3 h-3 ${getStatusColor(indicator.status)} rounded-full`}></div>
                        <span className="font-medium text-sm">{indicator.label}: {indicator.value}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">{indicator.range}</div>
                    </div>
                  ))}
                </div>

                {/* Detailed PIC Chart */}
                <div className="mb-4">
                  <div className="text-sm text-muted-foreground mb-2">PIC mmHg</div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={detailedPicData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                        <XAxis
                          dataKey="time"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                        />
                        <YAxis
                          domain={[0, 40]}
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                        />
                        <Area
                          type="monotone"
                          dataKey="pic"
                          stroke="hsl(var(--primary))"
                          strokeWidth={2}
                          fill="hsl(var(--primary))"
                          fillOpacity={0.3}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground mb-4">
                    <span>90 min</span>
                    <span>180 min</span>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-3 h-3 bg-medical-critical rounded-full"></div>
                      <span className="text-sm">Global adherence 70% : Indicators to monitor : PaCO2, PIC, PPC et INR</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* Global adherence of monitoring and treatment objectives */}
        <Collapsible open={isObjectivesOpen} onOpenChange={setObjectivesOpen}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-accent/50">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <span>Global adherence of monitoring and treatment objectives: Check pupils and EtCo2</span>
                    <Info className="w-4 h-4 text-muted-foreground" />
                  </CardTitle>
                  {isObjectivesOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent>
                <div className="flex items-start space-x-8">
                  {/* Circular Progress */}
                  <div className="flex flex-col items-center">
                    <div className="relative w-24 h-24 mb-2">
                      <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          stroke="hsl(var(--muted))"
                          strokeWidth="8"
                          fill="transparent"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          stroke="hsl(var(--primary))"
                          strokeWidth="8"
                          fill="transparent"
                          strokeDasharray={2 * Math.PI * 40}
                          strokeDashoffset={2 * Math.PI * 40 * (1 - 0.8)}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-bold text-primary">80%</span>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-medium">Monitoring</div>
                      <div className="text-sm font-medium">Therapeutic</div>
                    </div>
                  </div>

                  {/* Monitoring and Treatment Grid */}
                  <div className="flex-1">
                    <div className="grid grid-cols-4 gap-6">
                      {/* Monitoring Items */}
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <div className="w-4 h-4 border-2 border-muted-foreground rounded-full"></div>
                          <span className="text-sm font-medium">Pupils 2/3</span>
                        </div>
                        <div className="text-xs text-muted-foreground">12h03</div>
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <div className="w-4 h-4 border-2 border-muted-foreground rounded-full"></div>
                          <span className="text-sm font-medium">EtCO2 1/3</span>
                        </div>
                        <div className="text-xs text-muted-foreground">11 am</div>
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <div className="w-4 h-4 bg-primary rounded-full"></div>
                          <span className="text-sm font-medium">PAM: 3/3</span>
                        </div>
                        <div className="text-xs text-muted-foreground">15h00</div>
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <div className="w-4 h-4 bg-primary rounded-full"></div>
                          <span className="text-sm font-medium">PVC : 1/1</span>
                        </div>
                        <div className="text-xs text-muted-foreground">14h32</div>
                      </div>

                      {/* Therapeutic Items */}
                      <div>
                        <div className="text-sm font-medium mb-1">Anti-epileptic</div>
                        <div className="text-xs text-muted-foreground">Yesterday 8pm</div>
                        <div className="text-xs text-muted-foreground">Midazolam</div>
                      </div>
                      <div>
                        <div className="text-sm font-medium mb-1">Feeding &lt;72h</div>
                        <div className="text-xs text-muted-foreground">Fed 11am</div>
                        <div className="text-xs text-muted-foreground">Intravenous</div>
                      </div>
                      <div>
                        <div className="text-sm font-medium mb-1">Morphinic</div>
                        <div className="text-xs text-muted-foreground">Shot at 12pm</div>
                        <div className="text-xs text-muted-foreground">Fentanyl</div>
                      </div>
                      <div>
                        <div className="text-sm font-medium mb-1">Propofol &lt;48h</div>
                        <div className="text-xs text-muted-foreground">Since yesterday 3pm</div>
                        <div className="text-xs text-muted-foreground">Intravenous</div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                        <span className="text-sm">80% : Check pupils and EtCO2</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>
      </main>
    </div>
  );
};

export default Optibrain;