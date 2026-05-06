import React from 'react'

const Photo = ({data, setEnlargedPhoto}) => {
  return (
    <div className="photo" onClick={() => setEnlargedPhoto(data)}>
        {console.log('Photo data:', Photo)}
        <img src={data.urls.small} alt={data.alt_description}></img>
    </div>
  )
}

export default Photo