"use client";

import { ArrowRight, Sparkles } from "lucide-react";

export default function BadHomePage() {
  function handleAction() {
    if (window.confirm("Are you sure?")) {
      console.log("confirmed");
    }
  }

  return (
    <main className="ml-4 text-left">
      <span className="uppercase tracking-widest rounded-full px-3 py-1">
        Introducing AI
      </span>
      <h1 className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
        Elevate your workflow today
      </h1>
      <h1 className="mt-4 leading-tight tracking-tight">Second H1 Violation</h1>
      <button onClick={handleAction} className="animate-bounce hover:bg-blue-600">
        🚀 Get Started <Sparkles className="w-4 h-4" /> <ArrowRight className="w-4 h-4" />
      </button>
      <img src="/demo.png" />
      <section>
        <div><span>01</span><h3>Fast</h3></div>
        <div><span>02</span><h3>Easy</h3></div>
        <div><span>03</span><h3>Scale</h3></div>
      </section>
    </main>
  );
}
