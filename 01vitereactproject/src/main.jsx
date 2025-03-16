import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

function MyApp(){
  return (
  <div>
    <h1>React in main.jxs</h1>
  </div>
  )
}

/*
this code can't work here becpz it is the custome code we 
write according to us, not as like react want.
const reactElement = {
  type : 'a',
  props:{
      href : 'http://google.com',
      target : '_blank'
  },
  Children : 'click me to visit google'
}*/ 

const anotherElement = (
  <a href="http://google.com" target = '_blank'>Visit Google</a>
)

const reactElement = React.createElement(
  'a',
  {href: 'http://google.com', target:'_blank'},
  'click me to visite Google' 
)
ReactDOM.createRoot(document.getElementById('root')).render(
    //anotherElement
    //reactElement
    <App/>
  
)
