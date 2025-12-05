import { useState } from 'react'

function UrlItem({ url, onDelete }) {
    const [copied, setCopied] = useState(false)

    // Function to copy URL to clipboard
    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(url.short)
            setCopied(true)

            // Reset copied state after 2 seconds
            setTimeout(() => {
                setCopied(false)
            }, 2000)
        } catch (err) {
            console.error('Failed to copy:', err)
        }
    }

    // Function to handle delete
    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this URL?')) {
            onDelete(url.id)
        }
    }

    // Function to truncate long URLs for display
    const truncateUrl = (urlString, maxLength = 50) => {
        if (urlString.length <= maxLength) return urlString
        return urlString.substring(0, maxLength) + '...'
    }

    return (
        <div className="border-2 border-gray-200 rounded-xl p-4 md:p-5 hover:border-indigo-300 hover:shadow-md transition-all duration-200">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                {/* URL Information */}
                <div className="flex-1 min-w-0">
                    {/* Original URL */}
                    <div className="mb-3">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 block">
                            Original URL
                        </label>
                        <a
                            href={url.original}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-700 hover:text-indigo-600 break-all text-sm md:text-base transition-colors duration-150"
                            title={url.original}
                        >
                            {truncateUrl(url.original, 60)}
                        </a>
                    </div>

                    {/* Shortened URL */}
                    <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 block">
                            Shortened URL
                        </label>
                        <a
                            href={url.short}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 font-medium break-all text-sm md:text-base transition-colors duration-150"
                            title={url.short}
                        >
                            {url.short}
                        </a>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 md:flex-col md:gap-2">
                    {/* Copy Button */}
                    <button
                        onClick={handleCopy}
                        className={`flex-1 md:flex-none px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 ${copied
                                ? 'bg-green-500 text-white'
                                : 'bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300'
                            }`}
                        title="Copy to clipboard"
                    >
                        {copied ? (
                            <>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="text-sm">Copied!</span>
                            </>
                        ) : (
                            <>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                                <span className="text-sm">Copy</span>
                            </>
                        )}
                    </button>

                    {/* Delete Button */}
                    <button
                        onClick={handleDelete}
                        className="flex-1 md:flex-none px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-300 transition-all duration-200 flex items-center justify-center gap-2"
                        title="Delete URL"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        <span className="text-sm">Delete</span>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default UrlItem
