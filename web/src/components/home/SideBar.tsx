import type { IconType } from "react-icons";
import { RiFileChartFill } from "react-icons/ri";
import { RxArrowRight, RxBookmark, RxFile, RxHome, RxPerson, RxPlusCircled } from "react-icons/rx";
import { brandMark } from "../../layouts/public/PublicLayout";

interface SidebarItemProps {
    label: string;
    icon: IconType;
    active?: boolean;
  }

  function SidebarItem({
    label,
    icon,
    active = false,
  }: SidebarItemProps) {
    const Icon = icon;

    return (
      <button
        className={`w-full rounded-lg px-3 py-2 text-left text-sm flex items-center gap-5 transition
          ${
            active
              ? "bg-sage/50 text-offwhite"
              : " text-offwhite"
          }`}
      >
        <Icon />
        {label}
      </button>
    );
  }

  export function Sidebar() {
    return (
      <aside className="w-60 border-r bg-other p-4 rounded-s-xl">
      <a href="#top" className="flex items-center gap-3 mb-5">
            <img
              className="h-12 w-12 rounded-[1rem] bg-brand-500/10 p-2.5 shadow-lift"
              src={brandMark}
              alt="UONDO Desk"
            />
            <div className='flex gap-2 '>
              <p className="m-0  p-0 text-xl font-bold uppercase  text-offwhite">
                UONDO
              </p>
              <p className=" p-0 text-lg font-bold text-muted">DESK</p>
            </div>
          </a>

        <nav className="space-y-2">
          <SidebarItem icon={RxHome} label="Início" active />
          <SidebarItem icon={RxFile} label="Meus chamados" />
          <SidebarItem icon={RxPlusCircled} label="Abri chamado" />
          <SidebarItem icon={RxBookmark} label="Base de Conhecimento" />
          <SidebarItem icon={RiFileChartFill} label="Relatorios" />
          <SidebarItem icon={RxPerson} label="Minha Conta" />
          <SidebarItem icon={RxArrowRight} label="Sair" />
        </nav>
      </aside>
    );
  }
