import UrlItem from './UrlItem'

function UrlList({ urls, onDeleteUrl }) {
    // If no URLs, show empty state
    if (urls.length === 0) {
        return (
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
                <div className="flex flex-col items-center justify-center">
                    <svg
                        className="w-24 h-24 text-gray-300 mb-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                        />
                    </svg>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">
                        No URLs Yet
                    </h3>
                    <p className="text-gray-500">
                        Start by shortening your first URL above!
                    </p>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Your Shortened URLs
                <span className="ml-3 text-sm font-normal text-gray-500">
                    ({urls.length} {urls.length === 1 ? 'URL' : 'URLs'})
                </span>
            </h2>

            <div className="space-y-4">
                {urls.map((url) => (
                    <UrlItem
                        key={url.id}
                        url={url}
                        onDelete={onDeleteUrl}
                    />
                ))}
            </div>
        </div>
    )
}

export default UrlList
