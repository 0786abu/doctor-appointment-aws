
// const About = () => {
//   return (
//     <div className=" my-10 mx-2">
//         <div className="wrapper flex items-center gap-10 max-w-7xl mx-auto">
//             <div className="img-section relative">
//                 <img src="/images/about.jpg" className="w-[600px] h-[600px] border-8 border-white rounded-full object-cover" alt="" />
//                 {/* <div className=" w-40 h-40 rounded-full border-[16px] border-white absolute top-10 left-18">

//                 </div> */}
//             </div>
//             <div className="content">
//                 <p className=" px-4 py-1 bg-blue-50 text-xl font-sans font-[400] rounded-sm">About Medically</p>

//             </div>
//         </div>
//     </div>
//   )
// }

// export default About
import { Trophy } from "lucide-react"

export default function About() {
    const images = [
        "https://www.hazirsiteuzmani.com/demo/saglik/assets/uploads/doctor-7.jpg",
        "https://wp.nootheme.com/medicus/wp-content/uploads/2015/05/doctor152.jpg",
        "https://drpiimplants.com/wp-content/uploads/2017/02/doctor-2.jpg",
        "https://orthotraum.net/wp-content/uploads/2019/12/p-9-600x600.jpg",
    ]
  return (
    <section className="py-16 max-w-7xl mx-auto bg-white relative overflow-hidden">
      {/* Background curved line */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-0 left-0 w-3/4 h-3/4 border-t border-l border-gray-100 rounded-tl-full"></div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left side - Image */}
          <div className="lg:w-1/2 relative">
            <div className="rounded-full overflow-hidden border-8 border-white shadow-xl w-[300px] h-[300px] min-[400px]:w-[350px] min-[400px]:h-[350px]  md:w-[450px] md:h-[450px] relative">
              <img
                src="https://medically-react.wpolive.com/static/media/about.7357c6a0be72447a02fd.jpg"
                alt="Doctor with patient"
                className="object-cover w-full h-full"
              />
            </div>

            {/* Available Doctors */}
            <div className="absolute -bottom-6 max-md:left-[50%] max-md:-translate-x-[50%] md:-left-6 bg-white rounded-2xl shadow-lg p-4 z-10">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-4">
                  {images.map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full overflow-hidden border-2 border-white">
                      <img
                        src={i}
                        alt={i}
                        width={50}
                        height={50}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  ))}
                  <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold border-2 border-white">
                    95+
                  </div>
                </div>
                <span className="font-bold text-lg text-blue-900 ml-2">Available Doctors</span>
              </div>
            </div>

            {/* Years of Experience */}
            <div className="absolute hidden md:block -bottom-6 right-0 bg-white rounded-2xl shadow-lg p-6 z-10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center">
                  <Trophy className="w-8 h-8 text-blue-500" />
                </div>
                <div>
                  <div className="text-4xl font-bold text-blue-900">
                    25<span className="text-blue-500">+</span>
                  </div>
                  <div className="text-gray-500 text-sm">Years Of Experience</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="lg:w-1/2">
            <div className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-medium mb-4">
              About Medicare
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4 leading-tight">
              Your Smile & Happiness
              <br />
              Is Our Mission
            </h2>

            <div className="space-y-4 text-gray-600 text-lg font-sans font-[300]">
              <p>
                Our health and hospital policy encompasses the strategies, guidelines, and practices that technology
                companies use to achieve their goals and objectives. The policies may vary depending on the company's
                size, market position, and competitive landscape. Commodo erat amet vitae consectetur consectetur
                feugiat.
              </p>

              <p>
                Tellus viverra eu risus ut ipsum magna sed odio elit. Sed sem purus tincidunt condimentum amet
                condimentum massa. Nunc vel nascetur id cras.
              </p>
            </div>

            <div className="mt-4">
              <div className="text-2xl font-bold text-blue-900">Abu Bakar</div>
              <div className="text-gray-500">CEO & Founder of Medicare</div>
              <div className="mt-2">
                <img
                  src="/images/logo.png"
                  alt="Signature"
                  width={200}
                  height={60}
                  className="h-12 w-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

