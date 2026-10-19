import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Profile",
  description: "View and edit profile details and settings",
};

export default function Profile() {
  return (
    <main className="flex-col flex-1 bg-black">
      <Navbar />
      <h1 className="text-center text-2xl font-bold">Profile</h1>
    </main>
  )
}