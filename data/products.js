const products = [
{
id: 1,
name: "Oversized Premium Shirt",
category: "Tops",
type: "New Arrival",
price: 490000,
oldPrice: 590000,
image: "/images/anh1.jpg",
images: [
"/images/anh1.jpg",
"/images/p1-2.jpg",
"/images/p1-3.jpg"
],
description:
"Vải cotton cao cấp với kiểu dáng rộng lớn, thiết kế tối giản và phong cách đường phố. Hoàn hảo cho phong cách hàng ngày.",
sizes: ["S", "M", "L", "XL"],
stock: 25,
rating: 4.8,
reviews: 128
},

{
id: 2,
name: "Premium Black Hoodie",
category: "Hoodie",
type: "Best Seller",
price: 750000,
oldPrice: 890000,
image: "/images/anh2.jpg",
images: [
"/images/anh2.jpg",
"/images/p2-1.jpg",
"/images/p2-2.jpg"
],
description:
" Áo hoodie oversized làm từ cotton dày cao cấp và thiết kế tối giản.",
sizes: ["M", "L", "XL"],
stock: 18,
rating: 4.9,
reviews: 203
},

{
id: 3,
name: "FLARE JEAN BLACK",
category: "Bottoms",
type: "Signature",
price: 520000,
oldPrice: 620000,
image: "/images/anh3.jpg",
images: [
    "/images/anh3.jpg",
    "/images/p3-1.jpg",
    "/images/p3-2.jpg"
],
description:
"Quần flare màu đen với thiết kế thời trang đường phố.",
sizes: ["S", "M", "L"],
stock: 30,
rating: 4.7,
reviews: 96
},

{
id: 4,
name: "Relaxed Cargo Pants",
category: "Bottoms",
type: "Best Seller",
price: 680000,
oldPrice: 790000,
image: "/images/anh4.jpg",
images: [
"/images/anh4.jpg",
"/images/p4-1.jpg",
],
description:
"Quần cargo rộng rãi cho phong cách đường phố và styling hàng ngày.",
sizes: ["M", "L", "XL"],
stock: 20,
rating: 4.6,
reviews: 85
},

{
id: 5,
name: "TOTE BAG DUCKIE",
category: "Tote",
type: "Luxury",
price: 1290000,
oldPrice: 1490000,
image: "/images/anh5.jpg",
images: [
"/images/anh5.jpg",
"/images/p5-1.jpg",
],
description:
"Túi tote cao cấp với thiết kế tối giản sang trọng.",
sizes: ["Cân nặng: 0,8 kg, Kích thước: 40cm x 35cm x 10cm"],
stock: 12,
rating: 4.9,
reviews: 155

},

{
id: 6,
name: "Signature Silver Necklace",
category: "Accessory",
type: "Best Seller",
price: 390000,
oldPrice: 490000,
image: "/images/anh6.jpg",
images: [
"/images/p6.jpg",
"/images/p6-1.jpg",

],
description:
"Dây chuyền tối giản mang phong cách thời trang đường phố hiện đại.",
sizes: ["Free Size"],
stock: 40,
rating: 4.8,
reviews: 110
},
{
id: 7,
name: "ILLUSION RED DISTRESSED TSHIRT",
category: "Tops",
type: "New Arrival",
price: 390000,
oldPrice: 500000,
image: "/images/anh7.jpg",
images: [
"/images/anh7.jpg",
"/images/p7-1.jpg",
],
description:
"Áo thun distored màu đỏ với thiết kế độc đáo.",
sizes: ["S", "M", "L", "XL"],
stock: 42,
rating: 4.8,
reviews: 110
},

{
id: 8,
name: " LOVE YOURSELF  TSHIRT",
category: "Tops",
type: "New Arrival",
price: 390000,
oldPrice: 500000,
image: "/images/anh8.jpg",
images: [
"/images/anh8.jpg",
"/images/p8-1.jpg",
],
description:
"Áo thun màu trắng dòng chữ LOVE YOURSELF đầy sáng tạo.",
sizes: ["S", "M", "L", "XL"],
stock: 50,
rating: 4.9,
reviews: 116  
},
{
id: 9,
name: "RIVET BELT",
category: "Accessory",
type: "Hot Trend",
price: 500000,
oldPrice: 650000,
image: "/images/anh9.jpg",
images: [
"/images/anh9.jpg",
"/images/p9-1.jpg",

],
description:
"thắt lưng đầy gai góc với thiết kế thời trang đường phố.",
sizes: ["Free Size"],
stock: 40,
rating: 4.8,
reviews: 110
},
{
id: 10,
name: "PILLBOX CAP ",
category: "Accessories",
type: "Best Seller",
price: 290000,
oldPrice: 390000,
image: "/images/anh10.jpg",
images: [
"/images/anh10.jpg",
"/images/p10-1.jpg",

],
description:
"nón pillbox thời trang với thiết kế đơn giản.",
sizes: ["Free Size"],
stock: 30,
rating: 4.7,
reviews: 95
},
{
id: 11,
name: " Silver Ring",
category: "Accessory",
type: "Hot Trend",
price: 1200000,
oldPrice: 1900000,
image: "/images/anh11.jpg",
images: [
"/images/anh11.jpg",
"/images/p11-1.jpg",
"/images/p11-2.jpg"
],
description:
"Nhẫn bạc thời trang với thiết kế tinh tế.",
sizes: ["Free Size"],
stock: 40,
rating: 4.8,
reviews: 110
}
];
export default products;
