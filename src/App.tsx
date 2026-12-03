import { useEffect } from "react";
import { RouterProvider, useRouter } from "./lib/router";
import { MarketplaceStoreProvider } from "./lib/marketplaceStore";
import { initGoogleIntegrationsOnce } from "./lib/seo";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import {
  AiToolsPage,
  FreeToolsPage,
  ProductivityToolsPage,
  ToolDetailPage,
} from "./pages/DirectoryAndToolPages";
import {
  SoftwareMarketplacePage,
  ProductDetailPage,
  CategoriesIndexPage,
  CategoryDetailPage,
  ComparisonsPage,
  DealsOffersPage,
  LearningCenterPage,
  SiteSearchPage,
} from "./pages/MarketplaceAndCategoryPages";
import {
  CartPage,
  WishlistPage,
  LoginPage,
  RegisterPage,
  UserDashboardPage,
} from "./pages/AccountCartWishlistPages";
import {
  AffiliateProgramsPage,
  AffiliateMarketingPage,
  AdvertisePage,
  MembershipAndPricingPage,
} from "./pages/AffiliateAndMonetizationPages";
import {
  SoftwareReviewsPage,
  OnlineEarningPage,
  BuildWebsitePage,
  ResourcesPage,
  FreeEbookPage,
} from "./pages/EditorialAndResourcePages";
import {
  AboutPage,
  ContactPage,
  AdminArchitecturePage,
  AffiliateDisclosurePage,
  PrivacyPolicyPage,
  CookiePolicyPage,
  TermsPage,
  NotFoundPage,
} from "./pages/CompanyLegalAdminPages";

function AppRoutes() {
  const { path } = useRouter();

  useEffect(() => {
    initGoogleIntegrationsOnce();
  }, []);

  if (path === "/") return <HomePage />;
  if (path === "/about") return <AboutPage />;
  if (path === "/ai-tools") return <AiToolsPage />;
  if (path === "/free-tools") return <FreeToolsPage path="/free-tools" />;
  if (path === "/productivity-tools") return <ProductivityToolsPage />;
  if (path === "/currency-converter") return <ToolDetailPage slug="currency-converter" />;
  if (path.startsWith("/tools/")) {
    const slug = path.slice("/tools/".length).split("/")[0];
    return <ToolDetailPage slug={slug} />;
  }
  if (path === "/software-marketplace") return <SoftwareMarketplacePage path="/software-marketplace" />;
  if (path === "/marketplace") return <SoftwareMarketplacePage path="/marketplace" />;
  if (path.startsWith("/products/")) {
    const slug = path.slice("/products/".length).split("/")[0];
    return <ProductDetailPage slug={slug} />;
  }
  if (path === "/categories") return <CategoriesIndexPage />;
  if (path.startsWith("/categories/")) {
    const slug = path.slice("/categories/".length).split("/")[0];
    return <CategoryDetailPage slug={slug} />;
  }
  if (path === "/comparisons") return <ComparisonsPage />;
  if (path === "/deals") return <DealsOffersPage />;
  if (path === "/learning-center") return <LearningCenterPage />;
  if (path === "/search") return <SiteSearchPage />;
  if (path === "/cart") return <CartPage />;
  if (path === "/wishlist") return <WishlistPage />;
  if (path === "/login") return <LoginPage />;
  if (path === "/register") return <RegisterPage />;
  if (path === "/dashboard") return <UserDashboardPage />;
  if (path === "/reviews") return <SoftwareReviewsPage />;
  if (path === "/online-earning") return <OnlineEarningPage />;
  if (path === "/affiliate-marketing") return <AffiliateMarketingPage />;
  if (path === "/affiliate-programs") return <AffiliateProgramsPage />;
  if (path === "/advertise") return <AdvertisePage />;
  if (path === "/membership") return <MembershipAndPricingPage mode="membership" />;
  if (path === "/pricing") return <MembershipAndPricingPage mode="pricing" />;
  if (path === "/build-a-website") return <BuildWebsitePage />;
  if (path === "/resources") return <ResourcesPage />;
  if (path === "/free-ebook") return <FreeEbookPage />;
  if (path === "/contact") return <ContactPage />;
  if (path === "/admin") return <AdminArchitecturePage />;
  if (path === "/affiliate-disclosure") return <AffiliateDisclosurePage />;
  if (path === "/privacy-policy") return <PrivacyPolicyPage />;
  if (path === "/cookie-policy") return <CookiePolicyPage />;
  if (path === "/terms") return <TermsPage />;

  return <NotFoundPage />;
}

export default function App() {
  return (
    <RouterProvider>
      <MarketplaceStoreProvider>
        <Layout>
          <AppRoutes />
        </Layout>
      </MarketplaceStoreProvider>
    </RouterProvider>
  );
}
