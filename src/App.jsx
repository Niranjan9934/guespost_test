import { useState } from "react";
import { TopNav } from "./components/TopNav";
import { Sidebar } from "./components/Sidebar";
import { LivePage } from "./components/pages/LivePage";
import { TimelinePage } from "./components/pages/TimelinePage";
import { UnrepliedEmailsPage } from "./components/pages/UnrepliedEmailsPage";
import { SpamDetectionPage } from "./components/pages/SpamDetectionPage";
import { UnansweredPage } from "./components/pages/UnansweredPage";
import { DealsPage } from "./components/pages/DealsPage";
import { OffersPage } from "./components/pages/OffersPage";
import { OrdersPage } from "./components/pages/OrdersPage";
import { InvoicesPage } from "./components/pages/InvoicesPage";
import { PaymentMissedPage } from "./components/pages/PaymentMissedPage";
import { LinkRemovalPage } from "./components/pages/LinkRemovalPage";
import { DealRemindersPage } from "./components/pages/DealRemindersPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("timeline");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case "live":
        return <LivePage />;
      case "timeline":
        return <TimelinePage />;
      case "unreplied-emails":
        return <UnrepliedEmailsPage />;
      case "spam-detection":
        return <SpamDetectionPage />;
      case "unanswered":
        return <UnansweredPage />;
      case "deals":
        return <DealsPage />;
      case "offers":
        return <OffersPage />;
      case "orders":
        return <OrdersPage />;
      case "invoices":
        return <InvoicesPage />;
      case "payment-missed":
        return <PaymentMissedPage />;
      case "link-removal":
        return <LinkRemovalPage />;
      case "deal-reminders":
        return <DealRemindersPage />;
      default:
        return <TimelinePage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <TopNav />
      <div className="flex">
        <Sidebar
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        <main
          className={`flex-1 transition-all duration-300 ${
            sidebarCollapsed ? "ml-16" : "ml-0"
          }`}
        >
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
