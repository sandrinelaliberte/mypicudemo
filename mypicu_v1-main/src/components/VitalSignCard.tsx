import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

interface VitalSignCardProps {
  label: string;
  value: string;        // e.g. "85"
  unit?: string;
  range: string;        // e.g. "60-100"
  status?: "normal" | "warning" | "critical";
}

const VitalSignCard = ({
  label,
  value,
  unit,
  range,
  status = "normal",
}: VitalSignCardProps) => {
  const [min, max] = range.split("-").map(n => parseFloat(n));
  const numericValue = parseFloat(value);

  // Calculate where the arrow should sit (0–100% of the track)
  const percent = (!isNaN(min) && !isNaN(max))
    ? Math.min(100, Math.max(0, ((numericValue - min) / (max - min)) * 100))
    : 0;

  const getStatusColor = (s: string) => {
    switch (s) {
      case "critical": return "text-medical-critical";
      case "warning":  return "text-medical-warning";
      default:         return "text-medical-normal";
    }
  };

  return (
    <div className="flex flex-col items-center text-center space-y-2 md:space-y-3 w-full">
      <div className="text-xs md:text-sm font-medium text-muted-foreground">{label}</div>
      <div className={`text-xl md:text-3xl font-bold ${getStatusColor(status)}`}>
        {value}
        {unit && <span className="text-sm md:text-lg ml-1">{unit}</span>}
      </div>

      {/* --- Range Scale with Arrow --- */}
      <div className="w-32 md:w-48 relative h-6">
        {/* Track */}
        <div className="absolute top-3 w-full h-2 bg-muted rounded-full" />

        {/* Arrow with value on top */}
        <div
          className="absolute flex flex-col items-center -top-1"
          style={{ left: `calc(${percent}% - 8px)` }}
        >
          <div
            className={`w-0 h-0 border-l-8 border-r-8 border-t-8 ${getStatusColor(status)}`}
            style={{
              borderLeftColor: "transparent",
              borderRightColor: "transparent",
              borderTopColor: "currentColor",
            }}
          />
        </div>

        {/* Min/Max labels */}
        <div className="flex justify-between text-xs text-muted-foreground mt-4">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      </div>
    </div>
  );
};

export default VitalSignCard;
