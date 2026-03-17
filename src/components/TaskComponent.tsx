//import React from 'react'


// Must have a parent tag and it should wrap all other tags inside it
{/* <div> A Parent tag </div> */} // and within this every other tag should be wrapped

//instead of div => Fragments and this element can be used 
 // empty tags can also be used <> 

const TaskComponent = () => {
  return (
    <div>
        <div className="card" >
            <button type="button" className="btn">Click</button>
            <img src="ReactApp\project\public\favicon.svg" className="card-img-top" alt="favicon" />
            <div className="card-body">
                <h5 className="card-title">Card title</h5>
                <p className="card-text">This is a sample card component</p>
                <a href="https://github.com/AsifAlthaf" target="_blank" className="btn btn-primary">Click to Open</a>
            </div>
        </div>
    </div>
  )
}

export default TaskComponent