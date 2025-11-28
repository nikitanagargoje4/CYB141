import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, X, Search, MousePointer, Share2, FileText, Mail, BarChart3, Users, Globe2, Palette } from "lucide-react";

interface MobileNavigationProps {
  isOpen: boolean;
  onToggle: () => void;
}

const MobileNavigation = ({
  isOpen,
  onToggle
}: MobileNavigationProps) => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [digitalMarketingOpen, setDigitalMarketingOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [careersOpen, setCareersOpen] = useState(false);
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;
  
  const handleResourcesClick = () => {
    if (location.pathname === "/resources") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    onToggle();
  };

  const digitalMarketingServices = [
    { name: "Search Engine Optimization", icon: Search },
    { name: "Pay-Per-Click Advertising", icon: MousePointer },
    { name: "Social Media Marketing", icon: Share2 },
    { name: "Content Marketing", icon: FileText },
    { name: "Email Marketing", icon: Mail },
    { name: "Analytics & Reporting", icon: BarChart3 },
    { name: "Influencer Marketing", icon: Users },
    { name: "Website Audit", icon: Globe2 },
    { name: "Branding and Creative", icon: Palette },
  ];

  const otherServices = [
    { label: "Cloud Solutions & Infrastructure", path: "/cloud-solutions" },
    { label: "AI & Data Analytics", path: "/ai-data-analytics" },
    { label: "Computer AMC Services", path: "/computer-amc-services" },
    { label: "Cybersecurity Services", path: "/cybersecurity-services" },
    { label: "Enterprise Solutions", path: "/enterprise-solutions" },
    { label: "Managed Services", path: "/managed-services" },
    { label: "IT Augmentation", path: "/it-augmentation" },
    { label: "On-Site IT Engineer Outsourcing", path: "/onsite-it-engineer" }
  ];

  return (
    <Sheet open={isOpen} onOpenChange={onToggle}>
      <SheetContent side="right" className="w-80 bg-black border-gray-800 p-0 flex flex-col">
        <SheetHeader className="px-6 py-4 border-b border-gray-800 flex-shrink-0">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-white text-lg font-bold">
              CybaemTech
            </SheetTitle>
            <Button variant="ghost" size="icon" onClick={onToggle} className="touch-target text-white hover:bg-white/10">
              <X className="h-5 w-5" />
            </Button>
          </div>
        </SheetHeader>
        
        <nav className="flex flex-col py-2 overflow-y-auto flex-1 mobile-nav-scrollbar">
          {/* Services Menu */}
          <div className="mb-1">
            <Collapsible open={servicesOpen} onOpenChange={setServicesOpen}>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" className="w-full justify-between px-5 py-3 text-left text-white hover:bg-white/10 touch-target">
                  <span className="font-medium">Services</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-0 bg-gray-900/50">
                {/* Digital Marketing with Submenu */}
                <Collapsible open={digitalMarketingOpen} onOpenChange={setDigitalMarketingOpen}>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" className="w-full justify-between px-7 py-2 text-left text-gray-300 hover:text-white hover:bg-white/5 touch-target">
                      <span className="text-sm">Digital Marketing & Consulting</span>
                      <ChevronDown className={`h-3 w-3 transition-transform ${digitalMarketingOpen ? 'rotate-180' : ''}`} />
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="bg-gray-900/80">
                    {digitalMarketingServices.map((service, index) => (
                      <Link 
                        key={index}
                        to="/digital-marketing" 
                        onClick={onToggle}
                        className="flex items-center gap-3 px-9 py-2 text-xs text-gray-400 hover:text-primary hover:bg-white/5 transition-colors touch-target"
                      >
                        <service.icon className="h-3.5 w-3.5 text-primary/70" />
                        <span>{service.name}</span>
                      </Link>
                    ))}
                  </CollapsibleContent>
                </Collapsible>

                {/* Other Services */}
                {otherServices.map((service, index) => (
                  <li key={index} className="list-none">
                    <Link 
                      to={service.path} 
                      onClick={onToggle} 
                      className={`block px-7 py-2 text-sm transition-colors touch-target ${isActive(service.path) ? 'text-primary bg-primary/10 border-r-2 border-primary' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}
                    >
                      {service.label}
                    </Link>
                  </li>
                ))}
              </CollapsibleContent>
            </Collapsible>
          </div>

          {/* Industries We Serve */}
          <div className="mb-1">
            <Link 
              to="/industries" 
              onClick={onToggle} 
              className={`block px-5 py-3 font-medium transition-colors touch-target ${isActive("/industries") ? 'text-primary bg-primary/10 border-r-2 border-primary' : 'text-white hover:bg-white/10'}`}
            >
              Industries We Serve
            </Link>
          </div>

          {/* About Us */}
          <div className="mb-1">
            <Collapsible open={aboutOpen} onOpenChange={setAboutOpen}>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" className="w-full justify-between px-5 py-3 text-left text-white hover:bg-white/10 touch-target">
                  <span className="font-medium">About Us</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${aboutOpen ? 'rotate-180' : ''}`} />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-0 bg-gray-900/50">
                <li className="list-none">
                  <Link to="/about" onClick={onToggle} className={`block px-7 py-2 text-sm transition-colors touch-target ${isActive("/about") ? 'text-primary bg-primary/10 border-r-2 border-primary' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}>
                    About CybaemTech
                  </Link>
                </li>
                <li className="list-none">
                  <Link to="/leadership" onClick={onToggle} className={`block px-7 py-2 text-sm transition-colors touch-target ${isActive("/leadership") ? 'text-primary bg-primary/10 border-r-2 border-primary' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}>
                    Leadership & Awards
                  </Link>
                </li>
              </CollapsibleContent>
            </Collapsible>
          </div>

          {/* Careers */}
          <div className="mb-1">
            <Collapsible open={careersOpen} onOpenChange={setCareersOpen}>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" className="w-full justify-between px-5 py-3 text-left text-white hover:bg-white/10 touch-target">
                  <span className="font-medium">Careers</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${careersOpen ? 'rotate-180' : ''}`} />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-0 bg-gray-900/50">
                <li className="list-none">
                  <Link to="/careers" onClick={onToggle} className={`block px-7 py-2 text-sm transition-colors touch-target ${isActive("/careers") ? 'text-primary bg-primary/10 border-r-2 border-primary' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}>
                    Job Opportunities
                  </Link>
                </li>
                <li className="list-none">
                  <Link to="/life-at-cybaemtech" onClick={onToggle} className={`block px-7 py-2 text-sm transition-colors touch-target ${isActive("/life-at-cybaemtech") ? 'text-primary bg-primary/10 border-r-2 border-primary' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}>
                    Life at CybaemTech
                  </Link>
                </li>
                <li className="list-none">
                  <a href="https://skilltonitedu.com/" target="_blank" rel="noopener noreferrer" className="block px-7 py-2 text-sm transition-colors touch-target text-gray-300 hover:text-white hover:bg-white/5">
                    Train with CybaemTech
                  </a>
                </li>
              </CollapsibleContent>
            </Collapsible>
          </div>

          {/* Resources */}
          <div className="mb-1">
            <Link 
              to="/resources" 
              onClick={handleResourcesClick} 
              className={`block px-5 py-3 font-medium transition-colors touch-target ${isActive("/resources") ? 'text-primary bg-primary/10 border-r-2 border-primary' : 'text-white hover:bg-white/10'}`}
            >
              Resources
            </Link>
          </div>
          
          {/* Mobile-specific contact button only */}
          <div className="px-6 pt-6 border-t border-gray-800 mt-4 flex flex-col gap-3">
            <Link to="/contact?source=mobile-menu" onClick={onToggle}>
              <Button className="w-full bg-primary hover:bg-primary/90 text-white touch-target">
                Contact
              </Button>
            </Link>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNavigation;
