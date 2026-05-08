import Link from "next/link";

export default function ProductCard({
  id, // Thêm id vào đây
  image,
  name,
  category,
  price,
}) {
  return (
    // Sửa đường dẫn từ "/product/1" thành biến động `${id}`
    <Link href={`/product/${id}`}> 
      <div className="group cursor-pointer">
        <div className="overflow-hidden rounded-2xl">
          <img
            src={image}
            alt={name}
            className="w-full h-[420px] object-cover group-hover:scale-105 duration-500"
          />
        </div>

        <div className="mt-4">
          <h3 className="text-lg font-semibold text-white">
            {name}
          </h3>

          <p className="text-gray-400 text-sm mt-1">
            {category}
          </p>

          <div className="flex items-center justify-between mt-3">
            <p className="text-lg font-bold text-white">
              {price?.toLocaleString()}đ
            </p>

            <button className="border border-white text-white px-4 py-2 rounded-lg hover:bg-white hover:text-black transition-all">
              View
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}