import { useState, useEffect } from 'react'
import Header from './components/Header'
import UrlForm from './components/UrlForm'
import UrlList from './components/UrlList'

function App() {
    // State to store all shortened URLs
    const [urls, setUrls] = useState([])

    // Load URLs from LocalStorage when app mounts
    useEffect(() => {
        const savedUrls = localStorage.getItem('shortify-urls')
        if (savedUrls) {
            try {
                setUrls(JSON.parse(savedUrls))
            } catch (error) {
                console.error('Error loading URLs from LocalStorage:', error)
            }
        }
    }, [])

    // Save URLs to LocalStorage whenever they change
    useEffect(() => {
        localStorage.setItem('shortify-urls', JSON.stringify(urls))
    }, [urls])

    // Function to add a new shortened URL
    const addUrl = (newUrl) => {
        setUrls([newUrl, ...urls]) // Add to beginning of array
    }

    // Function to delete a URL by its ID
    const deleteUrl = (id) => {
        setUrls(urls.filter(url => url.id !== id))
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            <Header />

            <main className="container mx-auto px-4 py-8 max-w-4xl">
                {/* URL Form Section */}
                <div className="mb-12">
                    <UrlForm onAddUrl={addUrl} />
                </div>

                {/* URL List Section */}
                <div>
                    <UrlList urls={urls} onDeleteUrl={deleteUrl} />
                </div>
            </main>

            {/* Footer */}
            <footer className="text-center py-6 text-gray-600 text-sm">
                <p>Made with ❤️ using React + Vite + Tailwind CSS</p>
            </footer>
        </div>
    )
}

export default App
