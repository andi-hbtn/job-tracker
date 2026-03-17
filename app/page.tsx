import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex-1">
        <section className="container mx-auto py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-black mb-6 text-6xl font-bold">A better job application</h1>
            <p className="text-muted-foreground">Capture, organize, and manage your job search in one place</p>
            <div className="flex flex-col items-center gap-4">
              <button>Start for free</button>
              <p className="text-muted-foreground mb-10 text-xl">Free forever. No credit card required.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}