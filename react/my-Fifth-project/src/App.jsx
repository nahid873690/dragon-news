import { Suspense, useState } from "react";
import Batsman from './Batsman';
import Run from './Run';
import Users from './Users';
import Friends from './Friends';
import './App.css'

const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
  .then(res => res.json())

const fetchFriends = async() =>{
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  return res.json();
}
function App() {

 const friendsPromise = fetchFriends();
  return (
    <>
      <h3>All The Project </h3>
      <Suspense fallback={ <h3>Loading ...</h3>}>
        <Users fetchUsers = {fetchUsers}></Users>
      </Suspense>
     <Suspense fallback={ <h3>Friends are coming for treat ...</h3>}>
      <Friends friendsPromise={friendsPromise}>
      
      </Friends>
     </Suspense>

      <Run></Run>
      <Users></Users>
      {/* <Batsman></Batsman> */}

    </>
  )
}

export default App
