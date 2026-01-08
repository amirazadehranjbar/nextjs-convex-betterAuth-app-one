"use client"
import React from 'react'
import Link from "next/link";
import {buttonVariants} from "@/components/ui/button";
import {ThemeToggleButton} from "@/components/ui/ThemeToggleButton";
import {useConvexAuth} from "convex/react"
import {authClient} from "@/lib/auth-client";
import {toast} from "sonner";

function NavbarComp() {

    const {isLoading, isAuthenticated} = useConvexAuth();

    const handleLogout = async ()=>{

        await authClient.signOut();
        toast.success("user logout successfully")
    }

    return (
        <nav className="flex flex-row items-center justify-between w-full pr-4 py-2 pl-4">

            <h1 className="text-3xl text-sky-800 items-center font-bold font-mono">
                My App
            </h1>

            <div className="flex justify-center items-center gap-8">
                <Link href="/public" className={buttonVariants({variant: "ghost"})}>home</Link>
                <Link href="/public" className={buttonVariants({variant: "ghost"})}>blogs</Link>
                <Link href="/public" className={buttonVariants({variant: "ghost"})}>about</Link>
            </div>

            {isLoading && (<div> Loading ..... </div>)}

            {isAuthenticated

                ? <div className="flex items-center gap-5">
                    <Link href="/" className={buttonVariants()} onClick={()=>handleLogout()}>sign out</Link>
                    <ThemeToggleButton/>
                </div>

                : <div className="flex items-center gap-5">
                    <Link href="/auth/register" className={buttonVariants()}>register</Link>
                    <Link href="/auth/sign-in">sign in</Link>
                    <ThemeToggleButton/>
                </div>}


        </nav>
    )
}

export default NavbarComp
