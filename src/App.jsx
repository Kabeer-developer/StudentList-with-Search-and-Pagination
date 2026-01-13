
import { useState } from "react";

const Users = Array.from({length : 50},(_,i) => ({
  id : i + 1,
  name : `Student${i+1}`,
  email : `student${i+1}@gmail.com`
}));

export default function App() {
  const [search,setSearch] = useState("");
  const [page,setPage] = useState(1);

  const PER_PAGE = 8;

  const filteredUsers = Users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredUsers.length / PER_PAGE);
  const start = (page-1) * PER_PAGE;
  const currentUsers = filteredUsers.slice(start, start + PER_PAGE);



  return(
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">Student List</h1>

        <input type="text" value={search} onChange={(e) => {
          setSearch(e.target.value);
          setPage(1); 
        }} placeholder="Search Students" className="w-full p-2 border rounded mb-4"></input>

        <ul>
          {currentUsers.map(user => 
            <li key={user.id} className="border-b py-2 flex justify-between">
              <span>{user.name}</span>
              <span className="text-gray-500 text-sm">{user.email}</span>
            </li>
          )}
        </ul>

        {currentUsers.length === 0 && (
        <p className="text-center mt-4 text-gray-500">
          Student Not Found
        </p>)}

        <div className="flex justify-center gap-2 mt-6">
          <button disabled={page===1} onClick={()=>setPage(p => p-1)} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>
          <span className="px-3 py-1">{page} / {totalPages}</span>
          <button disabled={page === totalPages} onClick={()=>setPage(p => p+1)} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
        </div>
      </div>
    </div>
  );
}