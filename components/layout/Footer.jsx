export default function Footer() {
return ( <footer className="bg-black text-white py-20"> <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

    <div>
      <h2 className="text-3xl font-bold mb-4">
        DUCKIE
      </h2>

      <p className="text-gray-400 leading-7">
        Sống thật – Sống chất.
        Thời trang không chỉ là quần áo,
        mà là cách bạn thể hiện bản thân.
      </p>
    </div>

    <div>
      <h3 className="text-lg font-semibold mb-4">
        Shop
      </h3>

      <ul className="space-y-3 text-gray-400">
        <li>T-Shirts</li>
        <li>Shirts</li>
        <li>Jackets</li>
        <li>Pants</li>
      </ul>
    </div>

    <div>
      <h3 className="text-lg font-semibold mb-4">
        Support
      </h3>

      <ul className="space-y-3 text-gray-400">
        <li>Contact Us</li>
        <li>Shipping Policy</li>
        <li>Return Policy</li>
        <li>Privacy Policy</li>
      </ul>
    </div>

    <div>
      <h3 className="text-lg font-semibold mb-4">
        Contact
      </h3>

      <ul className="space-y-3 text-gray-400">
        <li>Instagram: duckie_boiz</li>
        <li>Email: duckiebrand@gmail.com</li>
        <li>Phone: 0123 456 789</li>
        <li>Address: Ho Chi Minh City</li>
      </ul>
    </div>

  </div>

  <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500">
    © 2026 DUCKIE. All Rights Reserved.
  </div>
</footer>

);
}
