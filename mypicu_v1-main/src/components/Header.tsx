import { useState } from "react";
import { useOrganizeTour } from "@/hooks/useOrganizeTour";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator, DropdownMenuLabel } from "@/components/ui/dropdown-menu";
import { Bell, HelpCircle, User, ChevronDown } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { pedData, getPatientsForPed, getAllOrderedPatients as getAllOrderedPatientsUtil } from "@/utils/patientOrdering";

const Header = ({
  selectedPatientName,
  organizeTourMode = false,
  patientOrders = {},
  selectedPed = "PED A"
}: {
  selectedPatientName?: string;
  organizeTourMode?: boolean;
  patientOrders?: Record<string, string[]>;
  selectedPed?: string;
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [localSelectedPed, setLocalSelectedPed] = useState(selectedPed);

  // Get current patient data from route state
  const currentPatientFromState = location.state?.selectedPatient;

  const navigationItems = [
    { label: "All patients", path: "/" },
    ...(selectedPatientName ? [
      { label: "Optistats", path: "/optistats" },
      { label: "Optibrain", path: "/optibrain" },
      { label: "Optiheart", path: "/optiheart" },
      { label: "Optilungs", path: "/optilungs" },

    ] : [])
  ];

  // Function to navigate to patient pages while preserving patient context
  const navigateWithPatientContext = (path: string) => {
    if (currentPatientFromState && (path.includes('opti'))) {
      navigate(path, { state: { selectedPatient: currentPatientFromState } });
    } else {
      navigate(path);
    }
  };

  const getCurrentPatients = () => {
    return getPatientsForPed(localSelectedPed as keyof typeof pedData, organizeTourMode, patientOrders);
  };

  // Get all patients respecting the organize tour ordering from all PEDs
  const getAllOrderedPatients = () => {
    return getAllOrderedPatientsUtil(organizeTourMode, patientOrders);
  };

  const handlePatientSelect = (patientId: string) => {
    const allPatients = getAllOrderedPatients();
    const selectedPatient = allPatients.find(p => p.id === patientId);
    if (selectedPatient) {
      // Navigate to optistats with patient context
      navigate('/optistats', { state: { selectedPatient } });
    }
  };

  return (
    <header className="bg-card border-b border-border px-3 md:px-6 py-3 md:py-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center space-x-3 md:space-x-8">
          <div
            className="flex items-center space-x-3 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => navigate('/')}
          >
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <img
                  src="/favicon.ico"
                  alt="Company logo"
                  className="w-5 h-5 object-contain"
                />
              </div>
              <h1 className="text-2xl font-bold text-primary">MYPICU</h1>
            </div>          </div>

          <nav className="flex items-center space-x-2 md:space-x-6 flex-wrap">
            {navigationItems.map((item) => (
              item.path === "/" ? (
                // Only show dropdown on main menu
                location.pathname === "/" ? (
                  <DropdownMenu key={item.path}>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className={`font-medium ${location.pathname === item.path
                          ? "text-primary"
                          : "text-muted-foreground"
                          }`}
                      >
                        {item.label}
                        <ChevronDown className="w-4 h-4 ml-1" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-80 bg-background border-border shadow-lg z-50">
                      <DropdownMenuItem
                        className="cursor-pointer hover:bg-accent focus:bg-accent px-3 py-2 font-medium"
                        onClick={() => navigate('/')}
                      >
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span>Go to Main Menu</span>
                        </div>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuLabel className="px-2 py-1.5">
                        <Select value={localSelectedPed} onValueChange={setLocalSelectedPed}>
                          <SelectTrigger className="w-full bg-background border-border">
                            <SelectValue placeholder="Select PED" />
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
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <div className="max-h-64 overflow-y-auto">
                        {getCurrentPatients().map((patient) => (
                          <DropdownMenuItem
                            key={patient.id}
                            className="cursor-pointer hover:bg-accent focus:bg-accent px-3 py-2"
                            onClick={() => handlePatientSelect(patient.id)}
                          >
                            <div className="flex flex-col space-y-1 w-full">
                              <div className="flex items-center justify-between">
                                <span className="font-medium text-sm">{patient.id} {patient.name}</span>
                              </div>
                              <span className="text-xs text-muted-foreground">{patient.diagnosis}</span>
                            </div>
                          </DropdownMenuItem>
                        ))}
                        {getCurrentPatients().length === 0 && (
                          <DropdownMenuItem disabled className="text-muted-foreground">
                            No patients available
                          </DropdownMenuItem>
                        )}
                      </div>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  // Show patient dropdown when not on main menu and patient is selected
                  selectedPatientName ? (
                    <DropdownMenu key={item.path}>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          className={`font-medium ${location.pathname === item.path
                            ? "text-primary"
                            : "text-muted-foreground"
                            }`}
                        >
                          {selectedPatientName}
                          <ChevronDown className="w-4 h-4 ml-1" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-80 bg-background border-border shadow-lg z-[100]">
                        <DropdownMenuItem
                          className="cursor-pointer hover:bg-accent focus:bg-accent px-3 py-2 font-medium"
                          onClick={() => navigate('/')}
                        >
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            <span>Go to Main Menu</span>
                          </div>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuLabel className="px-2 py-1.5 text-xs text-muted-foreground font-medium">
                          Select Patient {organizeTourMode ? "(Tour Order)" : ""}
                        </DropdownMenuLabel>
                        <div className="max-h-64 overflow-y-auto">
                          {getAllOrderedPatients().map((patient) => (
                            <DropdownMenuItem
                              key={patient.id}
                              className="cursor-pointer hover:bg-accent focus:bg-accent px-3 py-2"
                              onClick={() => handlePatientSelect(patient.id)}
                            >
                              <div className="flex flex-col space-y-1 w-full">
                                <div className="flex items-center justify-between">
                                  <span className="font-medium text-sm">{patient.id} {patient.name}</span>
                                  {organizeTourMode && (
                                    <span className="text-xs text-muted-foreground">
                                      {Object.keys(pedData).find(ped =>
                                        pedData[ped as keyof typeof pedData].some((p: any) => p.id === patient.id)
                                      )}
                                    </span>
                                  )}
                                </div>
                                <span className="text-xs text-muted-foreground">{patient.diagnosis}</span>
                              </div>
                            </DropdownMenuItem>
                          ))}
                        </div>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <Button
                      key={item.path}
                      variant="ghost"
                      className={`font-medium ${location.pathname === item.path
                        ? "text-primary"
                        : "text-muted-foreground"
                        }`}
                      onClick={() => navigateWithPatientContext(item.path)}
                    >
                      All patients
                    </Button>
                  )
                )
              ) : (
                <Button
                  key={item.path}
                  variant="ghost"
                  className={`font-medium ${location.pathname === item.path
                    ? "text-primary"
                    : "text-muted-foreground"
                    }`}
                  onClick={() => navigateWithPatientContext(item.path)}
                >
                  {item.label}
                </Button>
              )
            ))}
          </nav>
        </div>

        <div className="flex items-center space-x-2 md:space-x-4">
          <Button variant="ghost" size="sm" className="text-muted-foreground hidden md:flex">
            <HelpCircle className="w-4 h-4 mr-2" />
            <span className="hidden lg:inline">Help mode</span>
          </Button>
          <Button variant="ghost" size="sm" className="text-muted-foreground hidden sm:flex">
            <User className="w-4 h-4 mr-2" />
            <span className="hidden md:inline">Philippe Jouvet</span>
            <ChevronDown className="w-4 h-4 ml-1" />
          </Button>
          <Bell className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground" />
        </div>
      </div>
    </header>
  );
};

export default Header;