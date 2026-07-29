import React, { useState ,useEffect} from "react";
import axios from "axios"


 

  function Form() {
  const [createTable, setCreateTable] = useState(false);
  const [name, setName] = useState("");
  const [email,setEmail]=useState("")
  const [car, setCar] = useState("");
  const [choice, setChoice] = useState(""); 
  const [choice2, setChoice2] = useState(""); 
  const [users,setUsers]=useState([])
//   const [loadUsers,setloadUsers]=useState()



//   const email = "test@gmail.com";
const handleSubmit =async (e) => {
    e.preventDefault();
    try{
        const res=await axios.post("http://localhost:3000/complete",{
            name,
            email,
            fav_car:car,
            would_you:choice,
            would_you2:choice2,
        })

console.log(res.data);
           await loadUsers()
            setCreateTable(true);

    }catch(err){
        console.log(err);
        
    }
  };
 
  const handleEdit=(user)=>{
    setName(user.name);
  setEmail(user.email);
  setCar(user.fav_car);
  setChoice(user.would_you);
  setChoice2(user.would_you2);
  }

  const handleDelete=async (id)=>{
     await axios.delete(`http://localhost:3000/delete/${id}`);
    loadUsers()
  }

  //load data from the back end
  useEffect(()=>{
    loadUsers()
  },[])
  const loadUsers=async()=>{
    const res=await axios("http://localhost:3000/get/hobby")
    // console.log(res.data);
    
    setUsers(res.data)
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl">

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow-xl p-8 space-y-5"
        >
          <h1 className="text-3xl font-bold text-center text-indigo-950">
            Hobby Survey
          </h1>

          <p className="text-center text-gray-500">
            Fill in your favorite things.
          </p>

          <div>
            <label className="block mb-2 font-semibold">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="w-full border rounded-lg p-3 bg-gray-100 text-gray-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Favorite Car
            </label>

            <input
              type="text"
              placeholder="BMW, Mercedes,Cardilac..."
              value={car}
              onChange={(e) => setCar(e.target.value)}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Would you rather...
            </label>

            <select
              value={choice}
              onChange={(e) => setChoice(e.target.value)}
              className="w-full border rounded-lg p-3 mb-2"
            >
              <option value="">Choose one</option>
              <option>Travel the world for free 🌍</option>
              <option>Get free food for life 🍕</option>
            </select>
           <select
             value={choice2}
             onChange={(e) => setChoice2(e.target.value)}
             className="w-full border rounded-lg p-3"

            >
              <option value="">Choose one</option>
              <option>Have unlimited money 💰</option>
              <option>Have unlimited free time ⏰</option>
             </select>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Save
          </button>
        </form>

        { (
          <div className="mt-8 bg-white rounded-xl shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-4 text-indigo-700">
              Submitted Information
            </h2>

            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-indigo-600 text-white">
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Favorite Car</th>
                  <th className="p-3">Choice</th> 
                  <th className="p-3">Choice2</th> 
                  <th>Actions</th>
                </tr>
              </thead>
             <tbody>
  {users.map((user) => {
    return (
      <tr key={user.id} className="text-center border-b hover:bg-gray-100">
        <td className="p-3">{user.name}</td>
        <td className="p-3">{user.email}</td>
        <td className="p-3">{user.fav_car}</td>
        <td className="p-3">{user.would_you}</td>
        <td className="p-3">{user.would_you2}</td>

        <td>
          <button
            className="bg-indigo-600 text-white py-2 px-3 rounded"
            onClick={() => handleEdit(user)}
          >
            Edit
          </button>

          <button
            className="bg-red-600 text-white py-2 px-3 rounded ml-2"
            onClick={() => handleDelete(user.id)}
          >
            Delete
          </button>
        </td>
      </tr>
    );
  })}
</tbody>
             
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Form 