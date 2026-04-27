export default function Loading() {
  return (
    <div className="min-h-screen bg-page-bg flex items-center justify-center">
      <div className="w-16 h-16 animate-pulse opacity-50 text-muga-gold">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 0C77.6142 0 100 22.3858 100 50C100 77.6142 77.6142 100 50 100C22.3858 100 0 77.6142 0 50C0 22.3858 22.3858 0 50 0ZM50 10C27.9086 10 10 27.9086 10 50C10 72.0914 27.9086 90 50 90C72.0914 90 90 72.0914 90 50C90 27.9086 72.0914 10 50 10ZM50 30L70 60H30L50 30Z" fill="currentColor"/>
        </svg>
      </div>
    </div>
  )
}
