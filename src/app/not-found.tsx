import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-page-bg flex flex-col items-center justify-center px-6 text-center">
      <div className="w-32 h-32 mb-8 opacity-20 text-gamusa-red">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 0C77.6142 0 100 22.3858 100 50C100 77.6142 77.6142 100 50 100C22.3858 100 0 77.6142 0 50C0 22.3858 22.3858 0 50 0ZM50 10C27.9086 10 10 27.9086 10 50C10 72.0914 27.9086 90 50 90C72.0914 90 90 72.0914 90 50C90 27.9086 72.0914 10 50 10ZM50 30L70 60H30L50 30Z" fill="currentColor"/>
        </svg>
      </div>
      <h1 className="font-serif text-5xl md:text-7xl text-gamusa-red mb-4">404</h1>
      <h2 className="font-serif text-2xl md:text-3xl text-text-primary mb-6">Page Not Found</h2>
      <p className="font-sans text-[15px] text-text-secondary max-w-md mx-auto mb-12">
        The page you are looking for has flown away. Let's get you back to exploring our heritage collections.
      </p>
      <Link href="/collections" className="bg-text-primary text-white px-8 py-3 font-sans text-[13px] uppercase tracking-widest hover:bg-gamusa-red transition-colors">
        Return to Shop
      </Link>
    </div>
  )
}
