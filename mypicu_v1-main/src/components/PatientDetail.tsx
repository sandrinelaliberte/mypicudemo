import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar } from "lucide-react";
import VitalSignCard from "./VitalSignCard";
import ScoreCard from "./ScoreCard";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from "recharts";

interface PatientDetailProps {
  patient: {
    id: string;
    name: string;
    age: string;
    weight: string;
    picuId: string;
    pelodScore: number;
    adherence: number;
    diagnosis: string;
  };
  onBack: () => void;
}

const PatientDetail = ({ patient, onBack }: PatientDetailProps) => {
  const chartData = [
    { time: '00:00', value: 120 },
    { time: '04:00', value: 115 },
    { time: '08:00', value: 118 },
    { time: '12:00', value: 125 },
    { time: '16:00', value: 122 },
    { time: '20:00', value: 119 },
  ];

  return (
    <div className="space-y-6">
      {/* Patient Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <CardTitle className="text-xl text-primary">
                  {patient.id} {patient.name}
                </CardTitle>
                <div className="flex items-center space-x-4 mt-2">
                  <Button variant="outline" size="sm">
                    Admission diagnosis
                  </Button>
                  <Button variant="outline" size="sm">
                    Up To Date
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="grid grid-cols-5 gap-2">
                <ScoreCard value="30" label="PELOD" color="hsl(var(--medical-critical))" sublabel="30/76" />
                <ScoreCard value="35" label="Score" color="hsl(var(--medical-warning))" />
                <ScoreCard value="0" label="" color="hsl(var(--medical-normal))" />
                <ScoreCard value="0" label="" color="hsl(var(--medical-info))" />
                <ScoreCard value="0" label="" color="hsl(var(--vital-temp))" />
              </div>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="grid grid-cols-6 gap-6 text-sm">
            <div>
              <div className="text-muted-foreground">Weight</div>
              <div className="font-medium">{patient.weight}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Age</div>
              <div className="font-medium">{patient.age}</div>
            </div>
            <div>
              <div className="text-muted-foreground">#D PICU</div>
              <div className="font-medium">{patient.picuId}</div>
            </div>
            <div>
              <div className="text-muted-foreground">PELOD (/76)</div>
              <div className="font-medium text-medical-critical">{patient.pelodScore}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Global Adherence (%)</div>
              <div className="font-medium">{patient.adherence}%</div>
            </div>
            <div>
              <div className="text-muted-foreground">Admission Diagnosis</div>
              <div className="font-medium">{patient.diagnosis}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Vital Signs */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Vital Signs</CardTitle>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">Now</span>
              <Badge variant="outline">Last 3h</Badge>
              <Badge variant="outline">6h</Badge>
              <Badge variant="outline">24h</Badge>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="grid grid-cols-5 gap-4 mb-6">
            <VitalSignCard
              label="FC"
              value="130"
              range="80-100"
              status="warning"
            />
            <VitalSignCard
              label="TAM"
              value="70"
              range="76-101"
              status="normal"
            />
            <VitalSignCard
              label="FR"
              value="25"
              range="22-30"
              status="normal"
            />
            <VitalSignCard
              label="T°"
              value="37"
              range="36-37"
              status="normal"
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

      {/* Therapeutic Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Therapeutic Actions and Problematic Indicators</CardTitle>
        </CardHeader>
        
        <CardContent>
          <div className="mb-4">
            <div className="text-sm font-medium mb-2">Therapeutic actions</div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-medical-critical text-white">Prescriptions</Badge>
              <Badge variant="outline">Access</Badge>
              <Badge className="bg-primary text-white">Investigations</Badge>
              <Badge className="bg-medical-info text-white">Consultants</Badge>
            </div>
          </div>
          
          <div className="text-sm text-muted-foreground mb-4">3 hours ago</div>
          
          <div className="bg-primary/10 p-3 rounded-md mb-4">
            <div className="text-sm text-primary font-medium">Interval</div>
            <div className="text-sm text-muted-foreground">Midazolam • Carbinone • Gentamicine • Metronidazole</div>
          </div>
        </CardContent>
      </Card>

      {/* Problematic Indicators */}
      <Card>
        <CardHeader>
          <CardTitle>Problematic Indicators</CardTitle>
        </CardHeader>
        
        <CardContent>
          <div className="space-y-4">
            {[
              { module: "PIC", indicator: "27mmHg", target: "> 20mmHg", trend: "critical" },
              { module: "PPC", indicator: "73mmHg", target: "60-70 mmHg", trend: "warning" },
              { module: "IHR", indicator: "1.64", target: "< 12", trend: "normal" },
              { module: "Télé", indicator: "37", target: "0-30°", trend: "normal" },
              { module: "EM", indicator: "150 bpm", target: "80-120 bpm", trend: "critical" },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-border rounded-md">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-medical-critical rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">🧠</span>
                  </div>
                  <div>
                    <div className="font-medium">{item.module}: {item.indicator}</div>
                    <div className="text-sm text-muted-foreground">{item.target}</div>
                  </div>
                </div>
                
                <div className="w-32 h-16">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="hsl(var(--medical-critical))" 
                        strokeWidth={2}
                        dot={false}
                      />
                      <XAxis hide />
                      <YAxis hide />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientDetail;