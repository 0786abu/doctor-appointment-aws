
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

export default function BlogSection() {
  const blogPosts = [
    {
      id: 1,
      category: "Surgery",
      image: "/images/blog-1.png",
      date: "Sep 03, 2024",
      author: "Anne William",
      title: "Tips for Orthopedic Surgery Patients",
      slug: "tips-for-orthopedic-surgery-patients",
    },
    {
      id: 2,
      category: "Orthopedic",
      image: "/images/blog-2.jpg",
      date: "Sep 03, 2024",
      author: "Anne William",
      title: "Transfusion strategy and heart surgery",
      slug: "transfusion-strategy-and-heart-surgery",
    },
    {
      id: 3,
      category: "Surgery",
      image: "/images/blog-4.webp",
      date: "Sep 03, 2024",
      author: "Anne William",
      title: "Get the Exercise for Limited Mobility",
      slug: "get-the-exercise-for-limited-mobility",
    },
  ]

  return (
    <section className="py-16 mt-10 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col items-center mb-12">
        <span className="bg-blue-50 text-blue-600 px-6 py-2 rounded-full text-sm font-medium mb-4">Our Blog</span>
        <h2 className="text-4xl md:text-5xl font-bold text-navy-900 text-center">Latest Post & Article</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <article key={post.id} className="flex flex-col">
            <div className="relative rounded-2xl overflow-hidden mb-6">
              <img
                src={post.image}
                alt={post.title}
                width={600}
                height={400}
                className="w-full h-64 object-cover"
              />
              <span className="absolute top-4 left-4 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                {post.category}
              </span>
            </div>

            <div className="flex items-center text-gray-500 mb-2">
              <span>{post.date}</span>
              <span className="mx-2">•</span>
              <span>{post.author}</span>
            </div>

            <h3 className="text-2xl font-bold text-navy-900 mb-4">{post.title}</h3>

            <div className="mt-auto">
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-500 text-white transition-all duration-300 hover:bg-blue-600"
                aria-label={`Read more about ${post.title}`}
              >
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

