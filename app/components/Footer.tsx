export function Footer() {
  return (
    <footer className="sticky bottom-0 left-0 right-0 p-4 bg-gray-900/50 backdrop-blur-lg border-t border-gray-700/50 text-center animate-slide-up">
      <div className="container mx-auto flex items-center justify-center gap-2 text-gray-400 text-sm">
        <svg
          className="w-5 h-5 text-green-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
          ></path>
        </svg>
        <span>
          Created by{" "}
          <a
            href="https://ramadhvni.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-400 hover:text-purple-400 transition-colors duration-300 relative group"
          >
            Rama
            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-green-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
          </a>{" "}
          © {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}
