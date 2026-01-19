import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center">
      <div className="container max-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Inventory Management System
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl max-auto inline-block">
            Streamline  your inventory tracking with our powerful,easy-to-use 
            management system.Track product,monitor levels,and gain valuable insights.
          </p>
          <div className="flex gap-4 justify-center">
            <Link className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors" 
            href="/sign-in">
            Sign In
            </Link>
            <Link className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold border-2 hover:bg-purple-600" 
            href="#">
           Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
