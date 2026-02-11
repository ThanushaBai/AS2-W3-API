import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex gap-6">
      <h1 className="font-bold text-lg">API Assignment</h1>

      <Link href="/users" className="hover:underline">Users</Link>
      <Link href="/posts" className="hover:underline">Posts</Link>
      <Link href="/chat" className="hover:underline">Chat</Link>
    </nav>
  );
}
