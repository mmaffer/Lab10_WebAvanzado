import { ReactNode } from "react";
import { Metadata } from "next";
import RickMortyNavbar from "@/components/rickandmorty/RickMortyNavbar";

export const metadata: Metadata = {
  title: {
    default: "Rick & Morty | Personajes",
    template: "%s | Rick & Morty",
  },
  description: "Explora todos los personajes del universo Rick and Morty",
};

export default function CharacterLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <RickMortyNavbar />
      <main>{children}</main>
    </div>
  );
}
