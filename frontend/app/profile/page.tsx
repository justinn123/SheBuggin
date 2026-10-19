import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Profile",
  description: "View and edit profile details and settings",
};

export default function Profile() {
  return (
    <main className="flex flex-col flex-1 bg-black max-h-screen">
      <Navbar />
      <div className="flex-col">
        <h1 className="text-center text-2xl font-bold">Profile</h1>
      </div>
    </main>
  )
}