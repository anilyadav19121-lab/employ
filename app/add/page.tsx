"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddEmployee() {
  const [formData, setFormData] = useState({ name: '', email: '', department: '' });
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('http://127.0.0.1:8000/employees/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    // Redirect back to home page after adding
    router.push('/');
  };

  return (
    <div className="p-10 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add New Employee</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="border p-2 w-full" placeholder="Name" required 
          onChange={(e) => setFormData({...formData, name: e.target.value})} />
        <input className="border p-2 w-full" placeholder="Email" required type="email"
          onChange={(e) => setFormData({...formData, email: e.target.value})} />
        <input className="border p-2 w-full" placeholder="Department" required
          onChange={(e) => setFormData({...formData, department: e.target.value})} />
        <button type="submit" className="bg-blue-600 text-white p-2 w-full rounded">
          Submit
        </button>
      </form>
    </div>
  );
}