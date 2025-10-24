import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col from-white via-gray-50 to-gray-100">
      {/* Navbar */}
      <nav className="bg-primary text-primary-foreground backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between py-4 px-25">
          <h1 className="text-2xl font-bold tracking-tight">Priorize</h1>
          <div className="flex space-x-2">
            <Button variant="default" asChild className="border">
              <Link href="/register">Sign Up</Link>
            </Button>
            <Button variant="outline" asChild className="text-black">
              <Link href="/login">Sign In</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center flex-1 px-6 py-24">
        <h1 className="scroll-m-20 text-5xl font-extrabold tracking-tight lg:text-6xl mb-6">
          Organize. Focus. <span className="text-primary">Achieve.</span>
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground mb-10">
          Priorize helps you manage tasks effortlessly with a clean and intuitive interface. Stay
          productive, beat procrastination, and make every day count.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button size="lg" className="px-8 py-6 text-lg shadow-lg">
            <Link href="/login">Get Started Free</Link>
          </Button>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-4xl ">
          {[
            { title: "Easy to Use", desc: "A simple interface designed for productivity." },
            { title: "Stay on Track", desc: "Set priorities and never miss what matters." },
            { title: "Boost Efficiency", desc: "Organize your day and get more done." },
          ].map((f, i) => (
            <div
              key={i}
              className="bg-primary text-primary-foreground rounded-2xl shadow-sm p-6 border flex flex-col items-center text-center hover:shadow-md transition">
              <CheckCircle className="w-8 h-8 mb-4" />
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-primary text-primary-foreground py-6">
        <div className="container mx-auto flex items-center justify-center">
          <span className="text-sm">
            &copy; {new Date().getFullYear()} Priorize. All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}
