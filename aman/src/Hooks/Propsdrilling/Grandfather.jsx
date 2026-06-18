import React from 'react'
import { useContext } from 'react'
import { GlobalContext } from '../../Context/GlobalVariable'

const Grandfather = () => {
  const land=useContext(GlobalContext)
  return (
    <div>
      <h1>{land}</h1>
    </div>
  )
}
export default Grandfather