declare global {
  interface Window {
    tidioChatApi?: { open: () => void };
  }
}

import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Server, ArrowRightLeft, ShieldCheck, Lightbulb, Rocket, Headset,
  BookOpen, Users, Mail, ArrowRight, AlertTriangle, MessageCircle, Tag, Workflow, HelpCircle,
} from "lucide-react";
import logo from "@/assets/bts-logo.jpg";

const mainNav = [
  { title: "Services", url: "/services", icon: Server },
  { title: "Pricing", url: "/pricing", icon: Tag },
  { title: "Process", url: "/process", icon: Workflow },
  { title: "Case Studies", url: "/case-studies", icon: BookOpen },
  { title: "FAQ", url: "/faq", icon: HelpCircle },
  { title: "About", url: "/about", icon: Users },
  { title: "Contact", url: "/contact", icon: Mail },
];

const serviceLinks = [
  { title: "Infrastructure & Operations", url: "/services#infrastructure-operations", icon: Server },
  { title: "Migration & Onboarding", url: "/services#migration-onboarding", icon: ArrowRightLeft },
  { title: "Security & Compliance", url: "/services#security-compliance", icon: ShieldCheck },
  { title: "Advisory & Modernization", url: "/services#advisory-modernization", icon: Lightbulb },
  { title: "Platform Delivery", url: "/services#platform-delivery", icon: Rocket },
  { title: "Managed Support", url: "/services#managed-support", icon: Headset },
];

const AppSidebar = () => {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarContent className="pt-4">
        <div className={`px-4 mb-6 ${collapsed ? "flex justify-center" : ""}`}>
          <Link to="/" className="flex items-center gap-2.5">
            <img src={logo} alt="Beyond the Stack" className={`${collapsed ? "h-8 w-8 rounded-md object-cover" : "h-9 w-auto rounded-md"}`} />
            {!collapsed && (
              <span className="font-heading text-sm font-bold tracking-tight text-sidebar-foreground leading-tight">
                Beyond<br />the Stack
              </span>
            )}
          </Link>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs text-sidebar-foreground font-bold uppercase tracking-widest">Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/"}
                      className="hover:bg-sidebar-accent/50 text-sidebar-foreground font-semibold"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-bold"
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span className="text-sm font-semibold">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {!collapsed && (
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs text-sidebar-foreground font-bold uppercase tracking-widest">Service Areas</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {serviceLinks.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <Link
                        to={item.url}
                        className="text-xs text-sidebar-foreground font-semibold hover:text-sidebar-primary hover:bg-sidebar-accent/50 transition-colors"
                      >
                        <item.icon className="mr-2 h-3.5 w-3.5" />
                        <span className="font-semibold">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {/* Emergency Support */}
        {!collapsed && (
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs text-sidebar-foreground font-bold uppercase tracking-widest">Emergency</SidebarGroupLabel>
            <SidebarGroupContent>
              <div className="px-3 space-y-2">
                <a
                  href="mailto:priority@bethestack.com"
                  className="flex items-center gap-2 text-xs text-sidebar-foreground font-semibold hover:text-sidebar-primary transition-colors"
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  priority@bethestack.com
                </a>
                <button
                  type="button"
                  onClick={() => {
                    if (window.tidioChatApi) {
                      window.tidioChatApi.open();
                    }
                  }}
                  className="flex items-center gap-2 text-xs text-sidebar-foreground font-semibold hover:text-sidebar-primary transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Live Chat
                </button>
              </div>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="p-4">
        {!collapsed ? (
          <Button variant="hero" size="sm" className="w-full" asChild>
            <Link to="/contact">
              Book a Consultation <ArrowRight className="ml-1" size={14} />
            </Link>
          </Button>
        ) : (
          <Button variant="hero" size="icon" asChild>
            <Link to="/contact">
              <Mail size={16} />
            </Link>
          </Button>
        )}
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
