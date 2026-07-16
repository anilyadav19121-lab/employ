"use client";

import { Button } from "@/components/ui/button";

export default function DeleteButton({ id }: { id: number }) {
  const handleDelete = async () => {
    // Production के लिए process.env का उपयोग
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
    
    await fetch(`${apiUrl}/employees/${id}/`, { 
      method: 'DELETE' 
    });
    
    window.location.reload(); 
  };

  return (
    <Button 
      variant="destructive" 
      size="sm"
      onClick={handleDelete}
    >
      Delete
    </Button>
  );
}