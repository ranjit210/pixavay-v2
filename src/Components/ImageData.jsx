import React, { useContext } from 'react'
import PixabayContext from '../Context/PixabayContext'
import '../index.css'

const ImageData = () => {
    const{imageData} = useContext(PixabayContext)
  return (
    <div className="container my-5">
      <div className='flex'>
        {imageData.map((image)=><div key={image.id}>
            <div className='item'>
                <img src={image.largeImageURL} alt="Harsh" />
            </div>
        </div>)}
    </div>

    </div>
    
  )
}

export default ImageData