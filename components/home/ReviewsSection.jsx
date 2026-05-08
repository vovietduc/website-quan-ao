"use client";
import React, { useState } from 'react';

const ReviewsSection = () => {
 
  const [reviews, setReviews] = useState([
    { id: 1, user: "Hoàng Nam", rating: 5, comment: "Vải rất dày dặn, form đẹp đúng chất Duckie!", date: "2024-05-20" },
    { id: 2, user: "Minh Thư", rating: 4, comment: "Giao hàng nhanh, đóng gói cẩn thận. Sẽ ủng hộ tiếp.", date: "2024-05-18" }
  ]);

  const [newName, setNewName] = useState("");
  const [newComment, setNewComment] = useState("");
  const [rating, setRating] = useState(5); 


  const handleSubmit = () => {
    if (!newName || !newComment) {
      alert("Vui lòng nhập đầy đủ tên và cảm nhận của bạn!");
      return;
    }

    const newEntry = {
      id: Date.now(),
      user: newName,
      rating: rating,
      comment: newComment,
      date: new Date().toISOString().split('T')[0] // Lấy ngày hiện tại (YYYY-MM-DD)
    };

    setReviews([newEntry, ...reviews]);

    setNewName("");
    setNewComment("");
    setRating(5);
    alert("Cảm ơn bạn đã để lại đánh giá!");
  };

  return (
    <section className="mt-20 border-t border-gray-800 pt-10 px-4 pb-20">
      <h2 className="text-3xl font-bold italic mb-8 uppercase tracking-widest text-center text-white">CUSTOMER REVIEWS</h2>
      
      <div className="max-w-4xl mx-auto space-y-8">
      
        {reviews.map((rev) => (
          <div key={rev.id} className="bg-[#111] p-6 rounded-2xl border border-gray-900 shadow-lg">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="font-bold text-lg text-white">{rev.user}</p>
                <p className="text-sm text-gray-500">{rev.date}</p>
              </div>
              <div className="text-yellow-500 text-xl">
                {/* Hiển thị sao dựa trên số rating */}
                {"★".repeat(rev.rating)}{"☆".repeat(5 - rev.rating)}
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed italic">"{rev.comment}"</p>
          </div>
        ))}

        <div className="mt-16 bg-[#1a1a1a] p-8 rounded-2xl border border-gray-800 shadow-2xl">
          <h3 className="text-xl font-bold mb-6 text-center uppercase text-white">Leave a Review</h3>
          
          <div className="space-y-6">
            {/* Chọn số sao bằng cách nhấn vào ngôi sao */}
            <div className="flex flex-col items-center gap-2">
              <p className="text-gray-400 text-sm uppercase">Your Rating</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button 
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`text-3xl transition-all ${rating >= star ? 'text-yellow-500 scale-110' : 'text-gray-600'}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <input 
              type="text" 
              placeholder="Your Name" 
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full p-4 bg-black border border-gray-800 text-white rounded-xl focus:border-white outline-none transition-all"
            />
            
            <textarea 
              placeholder="Share your thoughts about this product..." 
              rows="4" 
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="w-full p-4 bg-black border border-gray-800 text-white rounded-xl focus:border-white outline-none transition-all"
            ></textarea>

            <button 
              onClick={handleSubmit}
              className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition-all uppercase tracking-widest"
            >
              Submit Review
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;