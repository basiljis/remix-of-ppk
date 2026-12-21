import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import i18n from "@/i18n";
import { PrerenderContext } from "@/lib/prerenderContext";
import Home from "@/pages/Home";
import ForSpecialists from "@/pages/ForSpecialists";
import ForOrganizations from "@/pages/ForOrganizations";
import ForParents from "@/pages/ForParents";
import Pricing from "@/pages/Pricing";
import About from "@/pages/About";
import Features from "@/pages/Features";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import Legal from "@/pages/Legal";
import LegalSection from "@/pages/LegalSection";
import LegalDocument from "@/pages/LegalDocument";
import GuidePage from "@/pages/guides/GuidePage";
import PmpkPreparation from "@/pages/guides/PmpkPreparation";
import PpkConclusion from "@/pages/guides/PpkConclusion";
import PpkProtocol from "@/pages/guides/PpkProtocol";
import WorkloadNorms from "@/pages/guides/WorkloadNorms";
import Templates from "@/pages/Templates";
import ParentTestDemo from "@/pages/ParentTestDemo";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import Installation from "@/pages/Installation";
import Registry from "@/pages/Registry";
import type { BlogPost as Post } from "@/types/blog";
import type { SeoMeta } from "@/hooks/useSeoMeta";

export async function renderPublicPage(path: string, posts: Post[]) {
  await i18n.changeLanguage("ru");
  const collector: { meta?: SeoMeta } = {};
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const html = renderToString(<PrerenderContext.Provider value={collector}><QueryClientProvider client={queryClient}><TooltipProvider><StaticRouter location={path}><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/for-specialists" element={<ForSpecialists />} />
    <Route path="/for-organizations" element={<ForOrganizations />} />
    <Route path="/for-parents" element={<ForParents />} />
    <Route path="/pricing" element={<Pricing />} />
    <Route path="/about" element={<About />} />
    <Route path="/features" element={<Features />} />
    <Route path="/blog" element={<Blog initialPosts={posts} />} />
    <Route path="/blog/:slug" element={<BlogPost initialPost={posts.find(post => `/blog/${post.slug}` === path)} />} />
    <Route path="/legal" element={<Legal />} />
    <Route path="/legal/:sectionId" element={<LegalSection />} />
    <Route path="/legal/:sectionId/documents/:documentId" element={<LegalDocument />} />
    <Route path="/guides/pmpk-preparation" element={<PmpkPreparation />} />
    <Route path="/guides/ppk-conclusion" element={<PpkConclusion />} />
    <Route path="/guides/ppk-protocol" element={<PpkProtocol />} />
    <Route path="/guides/workload-norms" element={<WorkloadNorms />} />
    <Route path="/guides/:slug" element={<GuidePage />} />
    <Route path="/templates" element={<Templates />} />
    <Route path="/parent-test" element={<ParentTestDemo />} />
    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
    <Route path="/installation" element={<Installation />} />
    <Route path="/registry" element={<Registry />} />
  </Routes></StaticRouter></TooltipProvider></QueryClientProvider></PrerenderContext.Provider>);
  queryClient.clear();
  if (!collector.meta || !html.includes("<h1")) throw new Error(`Нет готового содержания для ${path}`);
  return { html, meta: collector.meta };
}