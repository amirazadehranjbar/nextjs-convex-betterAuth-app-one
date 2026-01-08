import Link from "next/dist/client/link";


export default function Home() {

  return (
    <div className="h-screen grid grid-cols-3 space-x-2 space-y-5 bg-slate-800 font-sans overscroll-y-none overflow-y-hidden">
      <Link href="/about" className="border-2 bg-slate-500 rounded-md p-2 h-1/18">go to about page</Link>
      <Link href="/blogs" className="border-2 bg-slate-500 rounded-md p-2 h-1/18">go to blogs page</Link>

    </div>
  );
}
