import React from 'react';
import Link from "next/link";
import {ArrowBigLeftIcon} from "lucide-react";

export default function AuthLayout({children}: { children: React.ReactNode })
{
    return (
        <div className="min-h-screen min-w-screen flex items-center justify-center relative">
            <Link
                href="/"
                className="absolute left-5 top-5 hover:opacity-70 transition-opacity border p-3 rounded-md"
            >
                <ArrowBigLeftIcon/>
            </Link>
            {children}
        </div>
    );
}