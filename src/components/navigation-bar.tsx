"use client";

import * as React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  MenuIcon,
  Moon,
  Sun,
  ComputerIcon
} from "lucide-react";

export default function NavigationBar() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav
      className={`w-full fixed flex justify-center z-50 transition-all duration-300 ${
        isOpen ? "h-screen" : "h-24"
      }`}
    >
      <div className="w-11/12 bg-background shadow-lg p-4 rounded-md flex flex-col justify-between align-middle items-center m-4">
        <div className="flex w-full justify-between mt-2">
         

          <div className="flex justify-between align-middle items-center">
            <div className="hidden lg:block w-fit">
              {theme == "light" && (
                <Sun
                  className="p-2 w-8 h-8 rounded-md text-muted-foreground stroke-black fill-white bg-muted/40 shadow-md"
                  onClick={() => setTheme("dark")}
                />
              )}
              {theme == "dark" && (
                <Moon
                  className="p-2 w-8 h-8 rounded-md text-muted-foreground stroke-white fill-black bg-muted/40"
                  onClick={() => setTheme("light")}
                />
              )}
              {theme == "system" && (
                <ComputerIcon
                  className="p-2 w-8 h-8 rounded-md text-muted-foreground stroke-black fill-black bg-white"
                  onClick={() => setTheme("light")}
                />
              )}
            </div>

            <MenuIcon
              className="h-6 w-6 lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
            />
          </div>
        </div>

       
      </div>
    </nav>
  );
}
