import { createBrowserRouter } from "react-router-dom";
import { RootLayout } from "../ui/RootLayout";
import { HomePage } from "../ui/pages/HomePage";
import { DashboardPage } from "../ui/pages/DashboardPage";
import { RecommendersPage } from "../ui/pages/RecommendersPage";
import { UploadPage } from "../ui/pages/UploadPage";
import { ChatbotPage } from "../ui/pages/ChatbotPage";
import { ProductsPage } from "../ui/pages/ProductsPage";
import { RecommendationsPage } from "../ui/pages/RecommendationsPage";
import { PricingPage } from "../ui/pages/PricingPage";
import { AnalyticsPage } from "../ui/pages/AnalyticsPage";
import { SettingsPage } from "../ui/pages/SettingsPage";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <RootLayout />,
		children: [
			{ index: true, element: <HomePage /> },
			{ path: "dashboard", element: <DashboardPage /> },
			{ path: "dashboard", element: <DashboardPage /> },
			{ path: "products", element: <ProductsPage /> },
			{ path: "recommendations", element: <RecommendationsPage /> },
			{ path: "pricing", element: <PricingPage /> },
			{ path: "analytics", element: <AnalyticsPage /> },
			{ path: "settings", element: <SettingsPage /> },
			{ path: "recommenders", element: <RecommendersPage /> },
			{ path: "upload", element: <UploadPage /> },
			{ path: "chat", element: <ChatbotPage /> },
		],
	},
]);
