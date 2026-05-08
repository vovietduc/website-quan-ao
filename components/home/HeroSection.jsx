export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">
        {/* Cột trái - Text */}
        <div className="flex flex-col justify-center">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Hiphop for live <br />
            Sống thật, sống chất
          </h1>
          <p className="text-gray-600 mb-8 max-w-lg">
            Thời trang không chỉ là quần áo,
            mà là cách bạn thể hiện bản thân.
          </p>
          <div className="flex gap-4">
            <button className="bg-black text-white px-8 py-4 rounded-lg">
              Shop Now
            </button>
            <button className="border border-black px-8 py-4 rounded-lg">
              Explore More
            </button>
          </div>
        </div>

        {/* Cột phải - Ảnh */}
        <div className="flex justify-center items-center">
          <img
            src="/images/hero.jpg"
            alt="fashion"
            className="rounded-2xl w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
}