import Sidebar from "./Sidebar";

export default function PageLayout({ children }) {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#f5f6fa]">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="p-4">
          <div className="bg-white rounded shadow p-4 min-h-[calc(100vh-32px)]">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}

