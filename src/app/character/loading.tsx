export default function CharacterLoading() {
  return (
    <div className="px-6 py-10 max-w-7xl mx-auto animate-pulse">
      {/* Header skeleton */}
      <div className="mb-10">
        <div className="h-12 w-80 bg-gray-800 rounded-xl mb-3" />
        <div className="h-5 w-48 bg-gray-800 rounded-lg" />
      </div>

      {/* Grid skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800">
            <div className="w-full h-48 bg-gray-800" />
            <div className="p-4 space-y-2">
              <div className="h-4 w-3/4 bg-gray-800 rounded" />
              <div className="h-3 w-1/2 bg-gray-800 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
