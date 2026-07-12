import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex gap-6 p-5 border-b">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/projects">Projects</Link>
    </nav>
  );
}