export function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-700 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">BuildToLast</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Your platform for sharing knowledge and experiences.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium mb-4">Navigation</h4>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li><a href="/" className="hover:text-blue-600 transition-colors">Home</a></li>
              <li><a href="/posts" className="hover:text-blue-600 transition-colors">Posts</a></li>
              <li><a href="/videos" className="hover:text-blue-600 transition-colors">Videos</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li><a href="/privacy" className="hover:text-blue-600 transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-blue-600 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors">Twitter</a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors">GitHub</a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8 text-center text-gray-500 dark:text-gray-400">
          <p>&copy; {new Date().getFullYear()} BuildToLast. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}