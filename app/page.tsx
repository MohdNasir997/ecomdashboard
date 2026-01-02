import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <p>Hello</p>
      <Link href={"/user"}>User</Link>
      <Link href={"/admin"}>Admin</Link>
    </div>
  );
}
