
import React, { useReducer } from 'react'

const usersData = [
  { id: 1, name: "Ali", email: "ali@gmail.com" },
  { id: 2, name: "Hossein", email: "Hossein@gmail.com" },
  { id: 3, name: "Reza", email: "Reza@gmail.com" },
  { id: 4, name: "Hana", email: "Hana@gmail.com" },
  { id: 5, name: "Maryam", email: "Maryam@gmail.com" },
  { id: 6, name: "Tiam", email: "Tiam@gmail.com" },
  { id: 7, name: "Mohamad", email: "alMohamadi@gmail.com" },
  { id: 8, name: "Fatemeh", email: "Fatemeh@gmail.com" },
];

const initialState={
  filter:"",
  sort:"asc",
  itemsPage:4 ,
  currentPage:1,
}
function reducer(state , action){
  switch(action.type){
    case "SET_FILTER":
      return {...state,filter:action.payload , currentPage:1};
    case "TOGGLE_SORT":
      return {...state ,sort:state.sort === "asc"? "desc":"asc"};
    case "SET_PAGE":
      return {...state , currentPage:action.payload};
      default:
        return state
  }
}
export default function AdminPanle() {
const [state , dispatch]= useReducer(reducer , initialState)
  
const filteredUsers= usersData 
.filter(user => user.name.toLocaleLowerCase().includes(state.filter.toLocaleLowerCase()))
.sort((a,b) =>{
  const compare=a.name.localeCompare(b.name)
     return state.sort === "asc" ? compare : -compare
})

const userId=(state.currentPage -1) * state.itemsPage;
const paginatedUsers=filteredUsers.slice(userId, userId+ state.itemsPage);
const totalPages=Math.ceil(filteredUsers.length /state.itemsPage)
return (
  <div className=''>
  <div className='p-6 mx-auto mt-10 bg-blue-100 max-w-4xl  shadow-lg shadow-blue-500/40 rounded-lg' >
      <h1 className='text-2xl font-bold text-center  text-blue-600  '> کاربران  </h1>
      <div>
        <input type='text' placeholder=' filter by name...' value={state.filter}
        onChange={(e)=> dispatch({type:"SET_FILTER", payload:e.target.value})}
      className='w-80 bg-white p-2 rounded-lg shadow-lg    transition  duration-300 transform  hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-600'
      />
        <button onClick={()=>dispatch({type:"TOGGLE_SORT"})}
          className='px-4 py-4  translate-x-60 -translate-y-10 text-white font-bold font-mono rounded-lg ml-90 bg-blue-600'
          >
                 فیلتر: {state.sort === "asc" ?"A =>Z" :"Z=>A"}
        </button>
         <table  className=' border-colapse border border-gray-600 w-full '>
          <thead>
            <tr className='bg-gray-100'>
              <th className='px-4 py-2 border border-gray-300 text-left font-bold'>#</th>
              <th className='px-4 py-2 border border-gray-300 text-left font-bold'>اسم</th>
              <th className='px-4 py-2 border border-gray-300 text-left font-bold'>ایمیل</th>
            </tr>
          </thead>
          <tbody>
            {paginatedUsers.length >0 ? paginatedUsers.map(user=>(
              <tr key={user.id} className='hover:bg-gray-100 cursor-pointer'>
   
   <td  className='px-4 py-2 border border-gray-300 text-left font-bold '>{user.id}</td>
   <td  className='px-4 py-2 border border-gray-300 text-left font-bold '>{user.name}</td>
   <td  className='px-4 py-2 border border-gray-300 text-left font-bold '>{user.email}</td>
              </tr>
             )):(
                <tr>
                  <td className='text-gray-600  text-center bg-gray-100'> no user found</td>
                </tr>
              )}
          </tbody>
        </table>
      </div>
      <div className='mt-4 flex justify-center gap-2'>
        {Array.from({length : totalPages}, (_ ,i)=>(
          <button key={i} onClick={()=>dispatch({type:"SET_PAGE" , payload:i+1})}  
 className={`px-3 py-1 rounded border border-gray-300 hover:bg-blue-500 hover:text-white transition                         
             ${state.currentPage === i + 1 ? "bg-blue-600 text-white" : "bg-white text-gray-700"}`}>
    {i+1}
          </button>
        ))}
      </div>
    </div>

    </div>
  )
}

//hossein khalili kave