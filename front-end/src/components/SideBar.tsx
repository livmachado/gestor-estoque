import { useState } from "react";
import { Link } from "react-router-dom";

import type { IconType } from "react-icons";

import { MdMenuOpen } from "react-icons/md";
import { FiPackage } from "react-icons/fi";
import { GrTransaction } from "react-icons/gr";
import { TbReportAnalytics } from "react-icons/tb";

type MenuItem = {
  label: string;
  icon: IconType;
  path: string;
};

const menuItems: MenuItem[] = [
  {
    label: "Estoque",
    icon: FiPackage,
    path: "/",
  },
  {
    label: "Transações",
    icon: GrTransaction,
    path: "/transacoes",
  },
  {
    label: "Relatório",
    icon: TbReportAnalytics,
    path: "/relatorio",
  },
];

export function SideBar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className={`shadow-md h-screen bg-blue-600 ${open ? "w-50" : "w-16"}`}>
      <div className="lg:flex-1 px-3 py-2 h-20 flex items-center justify-end">
        <MdMenuOpen
          size={34}
          className={`text-blue-300 cursor-pointer duration-500 ${
            !open && "rotate-180"
          } `}
          onClick={() => setOpen(!open)}
        />
      </div>
      <ul className="flex flex-col mt-40">
        {menuItems.map((item, index) => {
          return (
            // FIX: Link deveria ter key prop
            <Link className="flex" to={item.path}>
              <li
                key={index}
                className="flex px-3 py-2 my-2 hover:bg-blue-300 rounded-md cursor-pointer gap-2 items-center relative group"
              >
                <item.icon
                  size={30}
                  className="text-blue-400 group-hover:text-blue-600 cursor-pointer "
                />
                <span
                  className={`${
                    !open && "w-0 translate-x-24"
                  } overflow-hidden font-inter text-blue-400 text-xl group-hover:text-blue-600`}
                >
                  {item.label}
                </span>
              </li>
            </Link>
          );
        })}
      </ul>
    </nav>
  );
}
