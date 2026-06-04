import { Drawer } from "../ui";
import { Sidebar } from "./Sidebar";

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      {open ? <button className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" aria-label="Close navigation" onClick={onClose} /> : null}
      <Drawer open={open}>
        <Sidebar onNavigate={onClose} />
      </Drawer>
    </>
  );
}
