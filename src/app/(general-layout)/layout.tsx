import React from "react";
import NavbarComp from "@/components/web/NavbarComp";

export default function GeneralLayout({
                                          children,
                                      }: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col h-screen w-screen">
            <NavbarComp />
            {children}
        </div>
    );
}