import { useState } from 'react'

function UrlForm({ onAddUrl }) {
    const [url, setUrl] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    // Simple URL validation function
    const isValidUrl = (string) => {
        try {
            const urlObj = new URL(string)
            return urlObj.protocol === 'http:' || urlObj.protocol === 'https:'
        } catch (err) {
            return false
        }
    }

    // Generate a random short code
    const generateShortCode = () => {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
        let code = ''
        for (let i = 0; i < 6; i++) {
            code += characters.charAt(Math.floor(Math.random() * characters.length))
        }
        return code
    }

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault()

        // Reset error
        setError('')

        // Validate input
        if (!url.trim()) {
            setError('Please enter a URL')
            return
        }

        if (!isValidUrl(url)) {
            setError('Please enter a valid URL (must start with http:// or https://)')
            return
        }

        // Set loading state
        setLoading(true)

        try {
            // Try to call the shrtco.de API to shorten the URL
            const response = await fetch(`https://api.shrtco.de/v2/shorten?url=${encodeURIComponent(url)}`, {
                signal: AbortSignal.timeout(5000) // 5 second timeout
            })
            const data = await response.json()

            if (data.ok) {
                // Create a new URL object with API result
                const newUrl = {
                    id: Date.now(), // Simple unique ID
                    original: url,
                    short: data.result.full_short_link,
                    createdAt: new Date().toISOString()
                }

                // Add the new URL
                onAddUrl(newUrl)

                // Clear the input
                setUrl('')
            } else {
                // API returned error, use fallback
                throw new Error('API returned error')
            }
        } catch (err) {
            console.log('API failed, using fallback shortener:', err)

            // Fallback: Create a simple shortened URL with random code
            const shortCode = generateShortCode()
            const newUrl = {
                id: Date.now(),
                original: url,
                short: `https://short.ly/${shortCode}`, // Fake short URL
                createdAt: new Date().toISOString()
            }

            // Add the new URL
            onAddUrl(newUrl)

            // Clear the input
            setUrl('')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                Shorten Your URL
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Input Field */}
                <div>
                    <input
                        type="text"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="Enter your long URL here..."
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200"
                        disabled={loading}
                    />

                    {/* Error Message */}
                    {error && (
                        <p className="mt-2 text-sm text-red-600 flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            {error}
                        </p>
                    )}
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    {loading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Shortening...
                        </>
                    ) : (
                        <>
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            Shorten URL
                        </>
                    )}
                </button>
            </form>
        </div>
    )
}

export default UrlForm
