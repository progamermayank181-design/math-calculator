import { Calculator } from '@/components/calculator';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 font-body antialiased">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-headline font-bold text-primary animate-fade-in-up">
          Math Magician
        </h1>
        <p className="text-muted-foreground mt-2 font-body animate-fade-in-up delay-100">
          Your Magical AI-Powered Calculator
        </p>
      </div>
      <Calculator />
    </main>
  );
}
