// src/app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <div>
      
      <main className="p-8 text-center">
        <h1 className="text-4xl font-bold mb-6 text-blue-900">Welcome to ABC Public School</h1>
        <p className="mb-6 text-gray-700">
          Empowering students through knowledge, values, and discipline.
        </p>
        <Image
          src="/school.jpeg"
          alt="School Building"
          width={400}
          height={200}
          className="mx-auto rounded shadow-lg"
        />
      </main>
    </div>
  );
}
