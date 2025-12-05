function Header() {
    return (
        <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
            <div className="container mx-auto px-4 py-6">
                <div className="flex items-center justify-center">
                    <div className="flex items-center space-x-3">
                        {/* Logo/Icon */}
                        <div className="bg-white rounded-lg p-2 shadow-md">
                            <svg
                                className="w-8 h-8 text-indigo-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                                />
                            </svg>
                        </div>

                        {/* App Name */}
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                                Shortify
                            </h1>
                            <p className="text-indigo-100 text-sm md:text-base">
                                Shorten your URLs instantly
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header
