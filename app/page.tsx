import { Button } from "@/components/ui/button";
import { PlusCircle, MoreHorizontal, Users } from "lucide-react";
import DeleteButton from "@/components/DeleteButton"; // सुनिश्चित करें कि यह फाइल मौजूद है

// 1. डेटा फेच करने का फंक्शन
async function getEmployees() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://my-django-project-ti9h.onrender.com';
  
  try {
    const res = await fetch(`${apiUrl}/employees/`, { 
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' }
    });
    
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    console.error("Error fetching employees:", error);
    return [];
  }
}

// 2. मुख्य पेज कंपोनेंट
export default async function Page() {
  const employees = await getEmployees();

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Employee Directory</h1>
          <p className="text-gray-500 mt-1">Manage your team members and their information.</p>
        </div>
        <Button asChild className="bg-indigo-600 hover:bg-indigo-700 shadow-md">
          <a href="/add"><PlusCircle className="mr-2 h-4 w-4" /> Add Employee</a>
        </Button>
      </div>

      {/* Grid Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {employees.length > 0 ? (
          employees.map((emp: any) => (
            <div key={emp.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-indigo-50 rounded-xl">
                  <Users className="h-6 w-6 text-indigo-600" />
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <MoreHorizontal />
                </button>
              </div>
              
              <div className="mt-4">
                <h3 className="text-lg font-semibold text-gray-900">{emp.name}</h3>
                <p className="text-sm text-gray-500 font-medium">{emp.department}</p>
                <p className="text-xs text-gray-400 mt-1">{emp.email}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-green-100 text-green-700">Active</span>
                <DeleteButton id={emp.id} />
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-20 text-gray-500">
            No employees found. Please add a new employee.
          </div>
        )}
      </div>
    </main>
  );
}