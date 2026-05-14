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
import { BrandingPage } from "./pages/Branding";

function Routes() {
  const { user, loading } = useAdminAuth();
  if (loading) return <div className="min-h-screen bg-slate-950 text-slate-400 flex items-center justify-center">Loading…</div>;
  if (!user) return <AdminLogin />;
  return (
    <Switch>
      <Route path="/khandelwalservicemain" component={Dashboard} />
      <Route path="/khandelwalservicemain/leads" component={LeadsList} />
      <Route path="/khandelwalservicemain/leads/:id" component={LeadDetail} />
      <Route path="/khandelwalservicemain/blogs" component={BlogsList} />
      <Route path="/khandelwalservicemain/blogs/:id" component={BlogEditor} />
      <Route path="/khandelwalservicemain/blog-taxonomy" component={BlogTaxonomyPage} />
      <Route path="/khandelwalservicemain/pages" component={PagesList} />
      <Route path="/khandelwalservicemain/pages/:id" component={PageEditor} />
      <Route path="/khandelwalservicemain/cms/service" component={ServicesList} />
      <Route path="/khandelwalservicemain/cms/service/:id" component={ServiceEditor} />
      <Route path="/khandelwalservicemain/cms/industry" component={IndustriesList} />
      <Route path="/khandelwalservicemain/cms/industry/:id" component={IndustryEditor} />
      <Route path="/khandelwalservicemain/cms/trending" component={TrendingList} />
      <Route path="/khandelwalservicemain/cms/trending/:id" component={TrendingEditor} />
      <Route path="/khandelwalservicemain/cms/hire" component={HireList} />
      <Route path="/khandelwalservicemain/cms/hire/:id" component={HireEditor} />
      <Route path="/khandelwalservicemain/seo" component={SeoPage} />
      <Route path="/khandelwalservicemain/menus" component={MenusPage} />
      <Route path="/khandelwalservicemain/testimonials" component={TestimonialsPage} />
      <Route path="/khandelwalservicemain/faqs" component={FaqsPage} />
      <Route path="/khandelwalservicemain/media" component={MediaPage} />
      <Route path="/khandelwalservicemain/contact" component={ContactInfoPage} />
      <Route path="/khandelwalservicemain/footer" component={FooterPage} />
      <Route path="/khandelwalservicemain/branding" component={BrandingPage} />
      <Route path="/khandelwalservicemain/crm" component={CrmPage} />
      <Route path="/khandelwalservicemain/settings" component={SettingsPage} />
      <Route path="/khandelwalservicemain/users" component={UsersPage} />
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
