function ReviewSection({ title, children }) {
  return (
    <div className="mb-8 rounded-3xl border border-green-200 bg-green-50 p-6">

      <h2 className="text-2xl font-bold text-green-800 mb-5">
        {title}
      </h2>

      <div className="space-y-3">
        {children}
      </div>

    </div>
  );
}

export default ReviewSection;