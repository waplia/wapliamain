import { Switch, Route } from "wouter";
import { AdminAuthProvider, useAdminAuth } from "./AdminAuth";
import { AdminLogin } from "./AdminLogin";
import { Dashboard } from "./pages/Dashboard";
import { LeadsList, LeadDetail } from "./pages/Leads";
import { BlogsList, BlogEditor } from "./pages/Blogs";
import { PagesList, PageEditor } from "./pages/Pages";
import {
  SeoPage, MenusPage, TestimonialsPage, FaqsPage, MediaPage,
  SettingsPage, ContactInfoPage, FooterPage, CrmPage, UsersPage,
} from "./pages/Misc";
import { ServicesList, ServiceEditor, IndustriesList, IndustryEditor, TrendingList, TrendingEditor, HireList, HireEditor } from "./pages/CmsPages";
import { BlogTaxonomyPage } from "./pages/BlogTaxonomy";

function Routes() {
  const { user, loading } = useAdminAuth();
  if (loading) return <div className="min-h-screen bg-slate-950 text-slate-400 flex items-center justify-center">Loading…</div>;
  if (!user) return <AdminLogin />;
  return (
    <Switch>
      <Route path="/admin" component={Dashboard} />
      <Route path="/admin/leads" component={LeadsList} />
      <Route path="/admin/leads/:id" component={LeadDetail} />
      <Route path="/admin/blogs" component={BlogsList} />
      <Route path="/admin/blogs/:id" component={BlogEditor} />
      <Route path="/admin/blog-taxonomy" component={BlogTaxonomyPage} />
      <Route path="/admin/pages" component={PagesList} />
      <Route path="/admin/pages/:id" component={PageEditor} />
      <Route path="/admin/cms/service" component={ServicesList} />
      <Route path="/admin/cms/service/:id" component={ServiceEditor} />
      <Route path="/admin/cms/industry" component={IndustriesList} />
      <Route path="/admin/cms/industry/:id" component={IndustryEditor} />
      <Route path="/admin/cms/trending" component={TrendingList} />
      <Route path="/admin/cms/trending/:id" component={TrendingEditor} />
      <Route path="/admin/cms/hire" component={HireList} />
      <Route path="/admin/cms/hire/:id" component={HireEditor} />
      <Route path="/admin/seo" component={SeoPage} />
      <Route path="/admin/menus" component={MenusPage} />
      <Route path="/admin/testimonials" component={TestimonialsPage} />
      <Route path="/admin/faqs" component={FaqsPage} />
      <Route path="/admin/media" component={MediaPage} />
      <Route path="/admin/contact" component={ContactInfoPage} />
      <Route path="/admin/footer" component={FooterPage} />
      <Route path="/admin/crm" component={CrmPage} />
      <Route path="/admin/settings" component={SettingsPage} />
      <Route path="/admin/users" component={UsersPage} />
      <Route>
        <div className="min-h-screen bg-slate-950 text-slate-400 flex items-center justify-center">Page not found</div>
      </Route>
    </Switch>
  );
}

export default function AdminApp() {
  return (
    <AdminAuthProvider>
      <Routes />
    </AdminAuthProvider>
  );
}
