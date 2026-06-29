import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import "./Layout.css";

function Layout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-area">
        <Topbar />

        <section className="page-content">{children}</section>
      </main>
    </div>
  );
}

export default Layout;