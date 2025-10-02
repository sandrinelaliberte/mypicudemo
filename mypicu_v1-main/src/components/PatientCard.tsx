import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, Heart, Activity, Thermometer, Stethoscope, GripVertical, CheckCircle } from "lucide-react";
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface PatientCardProps {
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
  onSelect?: () => void;
  organizeTourMode?: boolean;
  currentVisit?: any;
  completedVisits?: Set<string>;
  onStartVisit?: (patient: any) => void;
}

const PatientCard = ({ 
  id, name, age, weight, picuId, pelodScore, adherence, diagnosis, exam, priority, 
  onSelect, organizeTourMode = false, currentVisit, completedVisits = new Set(), onStartVisit
}: PatientCardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ 
    id: id,
    disabled: !organizeTourMode
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const isCurrentlyVisiting = currentVisit?.id === id;
  const isCompleted = completedVisits.has(id);
  const currentPatient = { id, name, age, weight, picuId, pelodScore, adherence, diagnosis, exam, priority };
  const getPriorityColor = (priority?: string) => {
    if (priority === "Priority") return "bg-medical-critical";
    return "bg-transparent";
  };

  const getScoreColor = (score: number) => {
    if (score >= 20) return "text-medical-critical";
    if (score >= 15) return "text-medical-warning";
    return "text-medical-normal";
  };

  const getAdherenceColor = (adherence: number) => {
    if (adherence >= 80) return "text-medical-normal";
    if (adherence >= 60) return "text-medical-warning";
    return "text-medical-critical";
  };

  return (
    <tr 
      ref={setNodeRef}
      style={style}
      {...attributes}
      className={`border-b border-border hover:bg-muted/50 cursor-pointer transition-all duration-200 ${
        isDragging ? 'opacity-50 z-50 shadow-lg' : ''
      } ${organizeTourMode ? 'hover:shadow-md' : ''} ${
        isCompleted ? 'bg-green-50 border-green-200' : ''
      } ${isCurrentlyVisiting ? 'bg-primary/5 border-primary/20' : ''}`}
      onClick={(e) => {
        // Prevent patient selection when clicking on drag handle
        if (!e.defaultPrevented) {
          onSelect?.();
        }
      }}
    >
      <td className="px-2 md:px-4 py-3">
          <div className="flex items-center space-x-2 md:space-x-3">
            {organizeTourMode && (
               <div 
                 {...listeners}
                 className="cursor-grab active:cursor-grabbing p-1 hover:bg-muted rounded transition-colors"
                 onClick={(e) => e.preventDefault()}
               >
                <GripVertical className="w-3 h-3 md:w-4 md:h-4 text-muted-foreground" />
              </div>
            )}
            <div className={`w-1 md:w-2 h-6 md:h-8 rounded-full ${getPriorityColor(priority)}`} />
            <div>
              <div className="font-medium text-foreground flex items-center space-x-2 text-xs md:text-base">
                <span>{id} {name}</span>
                {isCompleted && (
                  <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-green-600" />
                )}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground">{weight}</div>
            </div>
          </div>
      </td>
      <td className="px-2 md:px-4 py-3 text-muted-foreground text-xs md:text-sm hidden sm:table-cell">{age}</td>
      <td className="px-2 md:px-4 py-3 text-muted-foreground text-xs md:text-sm hidden md:table-cell">{picuId}</td>
      <td className="px-2 md:px-4 py-3">
        <span className={`font-medium text-xs md:text-sm ${getScoreColor(pelodScore)}`}>
          {pelodScore}
        </span>
      </td>
      <td className="px-2 md:px-4 py-3 hidden lg:table-cell">
        <span className={`font-medium text-xs md:text-sm ${getAdherenceColor(adherence)}`}>
          {adherence}%
        </span>
      </td>
      <td className="px-2 md:px-4 py-3 text-muted-foreground text-xs md:text-sm hidden xl:table-cell">{diagnosis}</td>
      <td className="px-2 md:px-4 py-3 hidden lg:table-cell">
        <div className="flex items-center space-x-1">
          <Brain className="w-4 h-4 md:w-5 md:h-5 text-medical-critical" />
          <Stethoscope className="w-4 h-4 md:w-5 md:h-5 text-medical-warning" />
          <Heart className="w-4 h-4 md:w-5 md:h-5 text-medical-normal" />
          <Activity className="w-4 h-4 md:w-5 md:h-5 text-medical-info" />
          <Thermometer className="w-4 h-4 md:w-5 md:h-5 text-vital-temp" />
        </div>
      </td>
      <td className="px-2 md:px-4 py-3 hidden md:table-cell">
        {exam && (
          <Badge variant="outline" className="text-[10px] md:text-xs">
            {exam}
          </Badge>
        )}
      </td>
      <td className="px-2 md:px-4 py-3 hidden lg:table-cell">
        {priority && (
          <span className="text-medical-critical font-medium text-xs md:text-sm">
            {priority}
          </span>
        )}
      </td>
      <td className="px-2 md:px-4 py-3">
        {organizeTourMode ? (
          isCurrentlyVisiting ? (
            <div className="flex items-center space-x-1 md:space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span className="text-primary font-medium text-[10px] md:text-xs hidden sm:inline">Visiting...</span>
            </div>
          ) : isCompleted ? (
            <div className="flex items-center space-x-1 md:space-x-2">
              <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-green-600" />
              <span className="text-green-600 font-medium text-[10px] md:text-xs hidden sm:inline">Completed</span>
            </div>
          ) : (
             <button
               onClick={(e) => {
                 e.preventDefault();
                 e.stopPropagation();
                 onStartVisit?.(currentPatient);
               }}
               className="text-primary hover:text-primary/80 font-medium text-xs md:text-sm transition-colors px-1 md:px-2 py-1 rounded hover:bg-primary/10"
               disabled={!!currentVisit}
             >
              Visit
            </button>
          )
        ) : isCompleted ? (
          <div className="flex items-center space-x-1 md:space-x-2">
            <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-green-600" />
            <span className="text-green-600 font-medium text-[10px] md:text-xs hidden sm:inline">Completed</span>
          </div>
        ) : (
          <span className="text-muted-foreground text-xs md:text-sm">—</span>
        )}
      </td>
    </tr>
  );
};

export default PatientCard;