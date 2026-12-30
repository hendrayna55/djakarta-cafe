import { useSidebar } from "@/Contexts/BackEnd/SidebarContext";

const Backdrop = () => {
  const { isMobileOpen, toggleMobileSidebar } = useSidebar();

  if (!isMobileOpen) return null;

  return (
    <div
      className="fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-[2px] lg:hidden"
      onClick={toggleMobileSidebar}
    />
  );
};

export default Backdrop;
