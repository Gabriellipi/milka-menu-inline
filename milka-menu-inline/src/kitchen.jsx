import React from 'react'
import { createRoot } from 'react-dom/client'
function K(){return <div style={{padding:20}}>Kitchen listo.</div>}
createRoot(document.getElementById('root')).render(<K />)