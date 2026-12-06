export default function Loading() {
  return (
    <div
      className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-20 space-y-6 animate-pulse"
      role="status"
      aria-label="Loading page content"
    >
      <div className="h-4 w-36 rounded bg-[#F5F8FC]" />
      <div className="h-10 w-2/3 max-w-xl rounded bg-[#F5F8FC]" />
      <div className="h-5 w-1/2 max-w-md rounded bg-[#F5F8FC]" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        <div className="h-56 rounded-xl bg-[#F5F8FC] border border-[#E5EAF2]" />
        <div className="h-56 rounded-xl bg-[#F5F8FC] border border-[#E5EAF2]" />
        <div className="h-56 rounded-xl bg-[#F5F8FC] border border-[#E5EAF2]" />
      </div>
    </div>
  );
}
