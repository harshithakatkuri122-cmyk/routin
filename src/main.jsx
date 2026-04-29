import React from 'react'
import { createRoot } from 'react-dom/client'
import RouterComp from './RouterComp'

function Main() {
  return <RouterComp />
}

createRoot(document.getElementById('root')).render(<Main />)
