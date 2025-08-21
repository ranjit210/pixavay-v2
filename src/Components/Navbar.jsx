import React, { useContext } from 'react'
import PixabayContext from '../Context/PixabayContext'

const Navbar = () => {
    const { ImageCategory, setImageQuery} = useContext(PixabayContext)
    return (
        <>

            <div className='container text-center my-3'>
                <button onClick={(() => ImageCategory('nature'))} type="button" className="btn btn-outline-primary mx-3">Nature</button>
                <button onClick={(() => ImageCategory('science'))} type="button" className="btn btn-outline-secondary mx-3">Science</button>
                <button onClick={(() => ImageCategory('sports'))} type="button" className="btn btn-outline-success mx-3">Sports</button>
                <button onClick={(() => ImageCategory('computer'))} type="button" className="btn btn-outline-warning mx-3">Computer</button>
                <button onClick={(() => ImageCategory('buildings'))} type="button" className="btn btn-outline-secondary mx-3">Buildings</button>
                <button onClick={(() => ImageCategory('transportation'))} type="button" className="btn btn-outline-info mx-3">Transportation</button>
                <button onClick={(() => ImageCategory('travel'))} type="button" className="btn btn-outline-light mx-3">Travel</button>
                <button onClick={(() => ImageCategory('food'))} type="button" className="btn btn-outline-info mx-3">Food</button>
            </div>
            <div className="container" style={{width:'750px'}}>
                <input onChange={((e)=>setImageQuery(e.target.value))} type="text" className="form-control bg-dark text-light"/>

            </div>
        </>
    )
}

export default Navbar