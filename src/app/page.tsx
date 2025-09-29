'use client'; // because we use useState
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function HomePage() {
  const [name, setName] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      localStorage.setItem('userName', name);
      router.push('/profile');
    }
  };

  return (
    <main className="flex flex-col items-center justify-center text-center min-h-screen p-4">
      <h1 className="text-2xl mb-7r p-5">What is your name? 🐣</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-2 rounded border border-orange-300"
        />
        <button
          type="submit"
          className="bg-orange-400 text-white px-4 py-2 rounded"
        >
          Start
        </button>
      </form>
    </main>
  );
}
