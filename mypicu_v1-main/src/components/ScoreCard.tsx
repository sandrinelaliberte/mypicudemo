import { Card, CardContent } from "@/components/ui/card";

interface ScoreCardProps {
  value: string;
  label: string;
  color: string;
  sublabel?: string;
}

const ScoreCard = ({ value, label, color, sublabel }: ScoreCardProps) => {
  return (
    <Card className="text-center">
      <CardContent className="p-2 md:p-4">
        <div 
          className={`w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center mx-auto mb-1 md:mb-2`}
          style={{ backgroundColor: color }}
        >
          <span className="text-white font-bold text-base md:text-lg">{value}</span>
        </div>
        <div className="text-[10px] md:text-xs text-muted-foreground">{label}</div>
        {sublabel && (
          <div className="text-[10px] md:text-xs text-muted-foreground mt-1">{sublabel}</div>
        )}
      </CardContent>
    </Card>
  );
};

export default ScoreCard;