import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCaseStudies, deleteCaseStudy, saveCaseStudy, type CaseStudy } from "@/lib/case-studies-store";
import { useRequireAdmin, adminSignOut } from "@/hooks/use-admin-auth";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Plus, Edit, Trash2, Eye, EyeOff, Star, StarOff } from "lucide-react";

const AdminCaseStudies = () => {
  const { loading, isAdmin } = useRequireAdmin();
  const navigate = useNavigate();
  const [items, setItems] = useState<CaseStudy[]>([]);

  useEffect(() => {
    setItems(getCaseStudies());
  }, [navigate]);

  const refresh = () => setItems(getCaseStudies());

  const handleDelete = (id: string) => {
    if (confirm("Delete this case study?")) {
      deleteCaseStudy(id);
      refresh();
    }
  };

  const toggleStatus = (cs: CaseStudy) => {
    saveCaseStudy({ ...cs, status: cs.status === "published" ? "draft" : "published" });
    refresh();
  };

  const toggleFeatured = (cs: CaseStudy) => {
    saveCaseStudy({ ...cs, isFeatured: !cs.isFeatured });
    refresh();
  };

  if (loading || !isAdmin) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/admin" className="text-muted-foreground hover:text-foreground"><ArrowLeft size={18} /></Link>
            <h1 className="font-heading text-lg font-bold text-foreground">Case Studies</h1>
          </div>
          <Button variant="hero" size="sm" asChild>
            <Link to="/admin/case-studies/new"><Plus size={14} className="mr-1" /> New Case Study</Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="space-y-3">
          {items.map((cs) => (
            <div key={cs.id} className="flex items-center justify-between p-4 rounded-lg border border-border bg-card">
              <div className="flex-1 min-w-0 mr-4">
                <h3 className="text-sm font-semibold text-foreground truncate">{cs.title}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-muted-foreground">{cs.category}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${cs.status === "published" ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground"}`}>
                    {cs.status}
                  </span>
                  {cs.isFeatured && <span className="text-xs text-primary">★ Featured</span>}
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" onClick={() => toggleFeatured(cs)} title={cs.isFeatured ? "Unfeature" : "Feature"}>
                  {cs.isFeatured ? <StarOff size={14} /> : <Star size={14} />}
                </Button>
                <Button variant="ghost" size="icon" onClick={() => toggleStatus(cs)} title={cs.status === "published" ? "Unpublish" : "Publish"}>
                  {cs.status === "published" ? <EyeOff size={14} /> : <Eye size={14} />}
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <Link to={`/admin/case-studies/${cs.id}`}><Edit size={14} /></Link>
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(cs.id)}>
                  <Trash2 size={14} className="text-destructive" />
                </Button>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <p className="text-center text-muted-foreground py-12">No case studies yet. Create your first one.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminCaseStudies;
