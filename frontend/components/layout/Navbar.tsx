import Link from 'next/link';

export default function Navbar() {
  return (
    <header>
      <div className="flex justify-evenly items-center gap-4 bg-black p-4 text-white">
        <h1 className="text-3xl font-bold">SheBuggin</h1>
        <nav className="flex gap-6 text-md">
          <Link href="/" className="text-white hover:text-gray-400">Home</Link>
          <Link href="/incidents" className="text-white hover:text-gray-400">Incidents</Link>
          <Link href="/" className="text-white hover:text-gray-400">Contact</Link>
        </nav>

        <div className="flex gap-4">
          <Link href="/profile" className="text-white hover:text-gray-400">
            Profile
          </Link>
        </div>
      </div>
    </header>
  )
}