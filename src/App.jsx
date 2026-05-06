import axios from 'axios'
import EnlargedPhoto from './components/enlarged-photo'
import PhotoList from './components/photo-list'
import SearchBar from './components/search-bar'

import { useState, useEffect } from 'react'

function App() {
  const [query, setQuery] = useState("")
  const [categorie, setCategorie] = useState("")
  const [photos, setPhotos] = useState([])
  const [enlargedPhoto, setEnlargedPhoto] = useState(null)
  const [activateSearch, setActivateSearch] = useState(false)

  const fetchData = async ({ query, categorie }) => {

    const apiKey = import.meta.env.VITE_UNSPLASH_API_KEY

    if (query || categorie) {
      let searchQuery = query;

      if (query && categorie) {
        searchQuery = `${query} ${categorie}`
      } else if (categorie) {
        searchQuery = categorie;
      }
      const response = await axios.get('https://api.unsplash.com/search/photos', {
        params: {
          client_id: apiKey,
          query: searchQuery,
        },
      }
      )

      setPhotos(response.data.results)
      return
    }

    const response = await axios.get('https://api.unsplash.com/photos/random', {
      params: {
        client_id: apiKey,
        count: 20,
      },
    })

    setPhotos(response.data)
    console.log(response)
  }

  useEffect(() => {
    fetchData(query, categorie)
  }, [])

  useEffect(() => {
      if (activateSearch) {
        fetchData({query, categorie})
        setActivateSearch(false)
      }
  }, [activateSearch])

  return (
    <div className='container'>
      <SearchBar
        setQuery={setQuery}
        setCategorie={setCategorie}
        setActivateSearch={setActivateSearch}
      />
      <PhotoList photos={photos} setEnlargedPhoto={setEnlargedPhoto} />
      {enlargedPhoto && (
        <EnlargedPhoto photo={enlargedPhoto} setEnlargedPhoto={setEnlargedPhoto} />
      )}
    </div>
  )
}

export default App
