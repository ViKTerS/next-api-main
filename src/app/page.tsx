import Link from "next/link";
import PostSearch from "./(user)/post/components/PostSearch";

const quickIds = [1, 2, 3, 4, 5]; // ตัวอย่างข้อมูล

export default function HomePage() {
  return (
    <main className="container mx-auto px-6 py-10">
      {/* Hero Section */}
      <header className="flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl shadow-lg p-10 mb-12">
        <div>
          <h1 className="text-4xl font-bold mb-3">Shortcut to Post Comments</h1>
          <p className="text-lg opacity-90">Quick Shortcut</p>
        </div>
        <div className="mt-6 md:mt-0">
          <PostSearch />
        </div>
      </header>

      {/* Quick Links Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">🚀 Quick Test Links</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {quickIds.map((id) => (
            <article
              key={id}
              className="bg-white rounded-2xl shadow hover:shadow-xl transition p-6 flex flex-col justify-between"
            >
              {/* Card Head */}
              <div className="mb-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 text-sm font-medium text-white bg-blue-600 rounded-full">
                    post #{id}
                  </span>
                  <span className="text-sm text-gray-500">Comments shortcut</span>
                </div>
              </div>

              {/* Card Body */}
              <p className="text-gray-700 mb-6">
                เปิดดูคอมเมนต์ของโพสต์ <strong>#{id}</strong>
              </p>

              {/* Card Actions */}
              <div className="flex gap-3">
                <Link
                  href={`/post/${id}/comments`}
                  className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition"
                >
                  เปิดหน้า
                </Link>
                <a
                  href={`https://jsonplaceholder.typicode.com/posts/${id}/comments`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 text-center border border-gray-300 hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium transition"
                >
                  ดู API
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
