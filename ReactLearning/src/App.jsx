import { useState } from 'react'
import Learning from './Components/Learning'
import Header from './Components/Header'
import Student from './Components/Student'
import Child from './Components/Child'
import ArraySample from './Components/ArraySample'
import OneofSample from './Components/OneofSample'
import UserCard from './Components/UserCard'
const items=[
  {id:1,name:"item1"},
  {id:2,name:"item2"},
  {id:3,name:"item3"},
];


function App() {
 

  return (
    <>
     <Header/>
     <Learning/>
     <Student  name="Deepak" age={25} isMarried={true}/>
     <Student  name="Deepak" age={25} isMarried={true}/>
     <Student  name="Deepak" age="25" isMarried/>
     <Student/>

     <Child>
      <p>This is para 1</p>
      <p>This is para 1</p>
     </Child>

     <ArraySample items={items}/>

     <OneofSample color="red"/>
     <UserCard/>
     
    </>
  )
}

export default App
