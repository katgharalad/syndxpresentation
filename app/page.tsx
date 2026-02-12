import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gray-50 p-8">
      <h1 className="text-2xl font-semibold text-gray-900">Presentation</h1>
      <div className="flex gap-4">
        <Link
          href="/presentation"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          View presentation
        </Link>
        <Link
          href="/presentation/presenter"
          className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900"
        >
          Presenter view
        </Link>
      </div>
    </div>
  )
}
