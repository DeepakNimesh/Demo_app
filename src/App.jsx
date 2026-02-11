import use from 'react'
import './App.css'
import { UserCard } from './UserCArd'
import Wrapper from './wrapper'
const App = () => {
  const users =[
    {
      name:"Virat Kohli",
      role:"Batsman",
      country:"India"
    },
    {
      name:"M S Dhoni",
      role:"WK-Batsman",
      country:"India"
    },
    {
      name:"Rhit Sharma",
      role:"Batsman",
      country:"India"
    }
  ]
  return (
    <>
    <h1>Users Dashboard</h1>
    <Wrapper title='Users List'>
      {
        users.map((key,index)=>(<UserCard user={key} key={index} />))  
      }
    </Wrapper>
    </>
  )
}

export default App
