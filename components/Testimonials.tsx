import { Star } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Raj Patel",
      initial: "R",
      bgColor: "bg-blue-600",
      info: "Local Guide · 14 reviews",
      time: "2 weeks ago",
      text: "Outstanding experience with ION Care. Dr. Nirav visited my elderly father at home. He was incredibly patient, thorough, and professional. Having a doctor come to our home instead of waiting in a clinic was an absolute lifesaver.",
    },
    {
      id: 2,
      name: "Sneha Desai",
      initial: "S",
      bgColor: "bg-rose-500",
      info: "4 reviews",
      time: "a month ago",
      text: "Dr. Yashraj is fantastic. Called them for an urgent checkup and he arrived promptly. The level of care and detailed explanation he provided right in our living room was unmatched. Highly recommend their 'Doctor at Home' service!",
    },
    {
      id: 3,
      name: "Amit Mehta",
      initial: "A",
      bgColor: "bg-teal-600",
      info: "Local Guide · 32 reviews",
      time: "2 months ago",
      text: "Very convenient and highly professional. Dr. Nikunj was very knowledgeable and empathetic. The entire process from booking the home visit to the actual medical consultation was incredibly smooth. 10/10.",
    },
    {
      id: 4,
      name: "Pooja Shah",
      initial: "P",
      bgColor: "bg-purple-600",
      info: "1 review",
      time: "3 months ago",
      text: "I cannot thank the ION Care team enough. They provided exceptional medical care for my mother at home. It's rare to find doctors who genuinely care this much. Truly the best home healthcare service available.",
    }
  ];

  return (
    <section className="py-32 bg-white relative overflow-hidden z-10" id="testimonials">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-black tracking-widest text-accent uppercase mb-4 flex items-center gap-3">
              <span className="w-8 h-1 bg-accent rounded-full inline-block"></span>
              Patient Testimonials
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
              Trusted by our community.
            </h3>
            
            {/* Google Rating Header */}
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 bg-white rounded-full shadow-md border border-gray-100 shrink-0">
                <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
                  <g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
                    <path fill="#4285F4" d="M -3.264,51.509 C -3.264,50.719 -3.334,49.969 -3.454,49.239 L -14.754,49.239 L -14.754,53.749 L -8.284,53.749 C -8.574,55.229 -9.424,56.479 -10.684,57.329 L -10.684,60.329 L -6.824,60.329 C -4.564,58.239 -3.264,55.159 -3.264,51.509 Z"/>
                    <path fill="#34A853" d="M -14.754,63.239 C -11.514,63.239 -8.804,62.159 -6.824,60.329 L -10.684,57.329 C -11.764,58.049 -13.134,58.489 -14.754,58.489 C -17.884,58.489 -20.534,56.379 -21.484,53.529 L -25.464,53.529 L -25.464,56.619 C -23.494,60.539 -19.444,63.239 -14.754,63.239 Z"/>
                    <path fill="#FBBC05" d="M -21.484,53.529 C -21.734,52.809 -21.864,52.039 -21.864,51.239 C -21.864,50.439 -21.724,49.669 -21.484,48.949 L -21.484,45.859 L -25.464,45.859 C -26.284,47.479 -26.754,49.299 -26.754,51.239 C -26.754,53.179 -26.284,54.999 -25.464,56.619 L -21.484,53.529 Z"/>
                    <path fill="#EA4335" d="M -14.754,43.989 C -12.984,43.989 -11.404,44.599 -10.154,45.789 L -6.734,41.939 C -8.804,40.009 -11.514,38.989 -14.754,38.989 C -19.444,38.989 -23.494,41.689 -25.464,45.859 L -21.484,48.949 C -20.534,46.099 -17.884,43.989 -14.754,43.989 Z"/>
                  </g>
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  <span className="text-xl font-bold text-gray-900 mr-2">5.0</span>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <div className="text-sm text-gray-600 font-medium">Based on Google Reviews</div>
              </div>
            </div>
          </div>
          
          <div className="flex gap-2">
            <a href="https://www.google.com/search?q=ION+CARE+-+DOCTOR+AT+HOME+Reviews" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 text-primary bg-primary/5 border border-primary/20 px-6 py-3 rounded-xl font-bold hover:bg-primary hover:text-white transition-all text-sm w-max">
              Write a Review
            </a>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white border border-gray-200 p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-lg transition-all duration-300 flex flex-col hover:-translate-y-1">
              
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-3 items-center">
                  <div className={`w-10 h-10 rounded-full ${review.bgColor} text-white flex items-center justify-center font-bold text-lg shadow-sm`}>
                    {review.initial}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{review.name}</h4>
                    <p className="text-xs text-gray-500">{review.info}</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-1.5 rounded-full border border-gray-100">
                  <svg viewBox="0 0 24 24" width="16" height="16" xmlns="http://www.w3.org/2000/svg">
                    <g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
                      <path fill="#4285F4" d="M -3.264,51.509 C -3.264,50.719 -3.334,49.969 -3.454,49.239 L -14.754,49.239 L -14.754,53.749 L -8.284,53.749 C -8.574,55.229 -9.424,56.479 -10.684,57.329 L -10.684,60.329 L -6.824,60.329 C -4.564,58.239 -3.264,55.159 -3.264,51.509 Z"/>
                      <path fill="#34A853" d="M -14.754,63.239 C -11.514,63.239 -8.804,62.159 -6.824,60.329 L -10.684,57.329 C -11.764,58.049 -13.134,58.489 -14.754,58.489 C -17.884,58.489 -20.534,56.379 -21.484,53.529 L -25.464,53.529 L -25.464,56.619 C -23.494,60.539 -19.444,63.239 -14.754,63.239 Z"/>
                      <path fill="#FBBC05" d="M -21.484,53.529 C -21.734,52.809 -21.864,52.039 -21.864,51.239 C -21.864,50.439 -21.724,49.669 -21.484,48.949 L -21.484,45.859 L -25.464,45.859 C -26.284,47.479 -26.754,49.299 -26.754,51.239 C -26.754,53.179 -26.284,54.999 -25.464,56.619 L -21.484,53.529 Z"/>
                      <path fill="#EA4335" d="M -14.754,43.989 C -12.984,43.989 -11.404,44.599 -10.154,45.789 L -6.734,41.939 C -8.804,40.009 -11.514,38.989 -14.754,38.989 C -19.444,38.989 -23.494,41.689 -25.464,45.859 L -21.484,48.949 C -20.534,46.099 -17.884,43.989 -14.754,43.989 Z"/>
                    </g>
                  </svg>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <span className="text-gray-500 text-[11px] font-bold tracking-wider">{review.time}</span>
              </div>
              
              <p className="text-gray-600 text-sm leading-relaxed">
                &quot;{review.text}&quot;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
