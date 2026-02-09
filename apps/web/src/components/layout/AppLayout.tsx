import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import "./app-layout.css";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="app-layout-main-wrapper">
        <Header />

        <main className="app-layout-main">{children}</main>
      </div>
    </div>
  );
}
