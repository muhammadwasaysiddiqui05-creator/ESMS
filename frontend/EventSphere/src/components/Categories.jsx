// const Categories = ({categories}) => {


//   return (
//     <div className="text-center p-5" id="categories">
//       {/* Elegant Subheading */}
//       <h5
//         className="text-uppercase"
//         style={{
//           color: '#B8905B', // aesthetic gold-beige
//           fontWeight: '600',
//           letterSpacing: '2px',
//           fontSize: '14px'
//         }}
//       >
//         Curated Selections
//       </h5>

//       {/* Main Stylish Heading */}
//       <h2
//         style={{
//           fontFamily: 'Playfair Display, serif',
//           fontSize: '2.8rem',
//           color: "#a05260",
//           fontStyle: 'italic'
//         }}
//       >
//         Discover Beauty in Every Detail
//       </h2>

//       {/* Categories Grid */}
//       <div className="d-flex justify-content-center flex-wrap gap-4 mt-4">
//         {categories.map((item, index) => (
//           <div
//             className="border p-3 rounded text-center shadow-sm"
//             key={index}
//             style={{ width: "120px", backgroundColor: "#f9f9f9" }}
//           >
//             <img
//               src="data:image/jpeg;base64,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"
//               alt={item.title}
//               className="img-fluid mb-2"
//               style={{
//                 width: "100%",
//                 height: "80px",
//                 objectFit: "cover",
//                 borderRadius: "8px"
//               }}
//             />
//             <p
//               className="mb-0 fw-semibold"
//               style={{ fontSize: '14px', fontFamily: 'Poppins, sans-serif' }}
//             >
//               {item.title}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Categories;








// const Categories = ({ categories }) => {
//   return (
//     <div id="categories" className="py-5">

//       {/* Section Heading */}
//       <h2
//         className="text-center fw-bold"
//         style={{
//           fontFamily: "Playfair Display, serif",
//           fontSize: "2.6rem",
//           color: "#4A2E80",
//         }}
//       >
//         Event Categories
//       </h2>

//       <p className="text-center mt-2" style={{ color: "#6f6f6f" }}>
//         Whether it's weddings, concerts or birthdays — find everything you need.
//       </p>

//       {/* Categories Grid */}
//       <div className="d-flex justify-content-center flex-wrap gap-4 mt-4">

//         {categories.map((item, index) => (
//           <div
//             key={index}
//             style={{
//               width: "260px",
//               height: "150px",
//               borderRadius: "18px",
//               backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.45)), url(${item.image})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//               color: "white",
//               display: "flex",
//               alignItems: "flex-end",
//               padding: "18px",
//               boxShadow: "0 8px 18px rgba(0,0,0,0.15)",
//               cursor: "pointer",
//               transition: "0.3s",
//             }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = "translateY(-6px)";
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = "translateY(0)";
//             }}
//           >
//             <h4
//               style={{
//                 fontWeight: "600",
//                 textShadow: "0 3px 6px rgba(0,0,0,0.5)",
//               }}
//             >
//               {item.title}
//             </h4>
//           </div>
//         ))}

//       </div>
//     </div>
//   );
// };

// export default Categories;



// import React from "react";

// const eventCategories = [
//   {
//     title: "Technology & Innovation",
//     subtitle: "Explore cutting‑edge advancements",
    
//   },
//   {
//     title: "Automobile & Engineering",
//     subtitle: "Showcase modern engineering marvels",
    
//   },
//   {
//     title: "Health & Medical Expo",
//     subtitle: "Healthcare innovations and solutions",
    
//   },
//   {
//     title: "Education & Training",
//     subtitle: "Expand learning opportunities",
    
//   },
//   {
//     title: "Fashion & Lifestyle",
//     subtitle: "Discover new trends and styles",
    
//   },
//   {
//     title: "Food & Beverage Expo",
//     subtitle: "Taste the world of food innovation",
    
//   },
// ];

// const Categories = () => {
//   return (
//     <div id="categories" className="py-5">
//       <h2
//         className="text-center fw-bold"
//         style={{
//           fontFamily: "Playfair Display, serif",
//           fontSize: "2.6rem",
//           color: "#4A2E80",
//         }}
//       >
//         Event Categories
//       </h2>

//       <p className="text-center mt-2" style={{ color: "#6f6f6f" }}>
//         Explore industry-focused expos and trade shows across multiple sectors.
//       </p>

//       {/* GRID LIKE THE REFERENCE IMAGE */}
//       <div
//         className="d-flex justify-content-center flex-wrap gap-4 mt-4"
//         style={{ maxWidth: "1100px", margin: "0 auto" }}
//       >
//         {eventCategories.map((item, index) => (
//           <div
//             key={index}
//             style={{
//               width: "340px",
//               height: "180px",
//               borderRadius: "18px",
//               backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.15), rgba(0,0,0,0.55)), url(${item.image})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//               boxShadow: "0 8px 18px rgba(0,0,0,0.15)",
//               cursor: "pointer",
//               transition: "0.3s",
//               position: "relative",
//               overflow: "hidden",
//             }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = "translateY(-6px)";
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = "translateY(0)";
//             }}
//           >
//             <div
//               style={{
//                 position: "absolute",
//                 bottom: "15px",
//                 left: "15px",
//                 color: "white",
//                 textShadow: "0 3px 6px rgba(0,0,0,0.6)",
//               }}
//             >
//               <h4 style={{ margin: 0, fontWeight: "700" }}>{item.title}</h4>
//               <p style={{ margin: 0, fontSize: "14px", opacity: 0.85 }}>
//                 {item.subtitle}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Categories;





// image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSCaq37QZe1f6zhJ4V5hCYFhkWfyzmsA2P1g&s", // replace with your actual image if needed
// image: "data:image/jpeg;base64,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",
// image: "data:image/jpeg;base64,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",
// image: "data:image/jpeg;base64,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",
// image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=60",
// image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=60",









// import React, { useEffect, useState } from "react";

// const Categories = () => {
//   // State to hold categories from API
//   const [eventCategories, setEventCategories] = useState([
//   ]);

//   // API Call to fetch categories
//   useEffect(() => {
//   const fetchCategories = async () => {
//     try {
//       const res = await fetch("http://localhost:3000/api/category/all");
//       const json = await res.json();

//       if (json.success && Array.isArray(json.categories)) {
//         setEventCategories(json.categories);
//       }
//     } catch (error) {
//       console.log("API Failed, showing fallback data", error);
//     }
//   };

//   fetchCategories();
// }, []);


//   return (
//     <div id="categories" className="py-5">
//       <h2
//         className="text-center fw-bold"
//         style={{
//           fontFamily: "Playfair Display, serif",
//           fontSize: "2.6rem",
//           color: "#4A2E80",
//         }}
//       >
//         Event Categories
//       </h2>

//       <p className="text-center mt-2" style={{ color: "#6f6f6f" }}>
//         Explore industry-focused expos and trade shows across multiple sectors.
//       </p>

//       {/* GRID LIKE THE REFERENCE IMAGE */}
//       <div
//         className="d-flex justify-content-center flex-wrap gap-4 mt-4"
//         style={{ maxWidth: "1100px", margin: "0 auto" }}
//       >
//         {eventCategories.map((item, index) => (
//           <div
//             key={index}
//             style={{
//               width: "340px",
//               height: "180px",
//               borderRadius: "18px",
//               backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.15), rgba(0,0,0,0.55)), url(${item.image || ""})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//               boxShadow: "0 8px 18px rgba(0,0,0,0.15)",
//               cursor: "pointer",
//               transition: "0.3s",
//               position: "relative",
//               overflow: "hidden",
//             }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = "translateY(-6px)";
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = "translateY(0)";
//             }}
//           >
//             <div
//               style={{
//                 position: "absolute",
//                 bottom: "15px",
//                 left: "15px",
//                 color: "white",
//                 textShadow: "0 3px 6px rgba(0,0,0,0.6)",
//               }}
//             >
//               <h4 style={{ margin: 0, fontWeight: "700" }}>{item.title}</h4>
//               <p style={{ margin: 0, fontSize: "14px", opacity: 0.85 }}>
//                 {item.subtitle}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Categories;



import React, { useEffect, useState } from "react";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Fetch categories from API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/category/all");
        const data = await res.json();
        if (data.success) setCategories(data.categories);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div id="categories" className="py-5" style={{ fontFamily: "'Playfair Display', serif" }}>
      <h2
        className="text-center fw-bold"
        style={{ fontSize: "2.6rem", color: "#4A2E80" }}
      >
        Event Categories
      </h2>
      <p className="text-center mt-2" style={{ color: "#6f6f6f", fontSize: "1rem" }}>
        Explore industry-focused expos and trade shows across multiple sectors.
      </p>

      {/* Category Cards */}
      <div
        className="d-flex justify-content-center flex-wrap gap-4 mt-4"
        style={{ maxWidth: "1100px", margin: "0 auto" }}
      >
        {categories.map((item) => (
          <div
            key={item._id}
            style={{
              width: "320px",
              height: "180px",
              borderRadius: "20px",
              backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.6)), url(${item.image || ""})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
              cursor: "pointer",
              transition: "all 0.3s ease",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-6px) scale(1.02)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0) scale(1)")}
            onClick={() => setSelectedCategory(item)}
          >
            <div
              style={{
                position: "absolute",
                bottom: "15px",
                left: "15px",
                color: "white",
                textShadow: "0 4px 8px rgba(0,0,0,0.7)",
              }}
            >
              <h4 style={{ margin: 0, fontWeight: "700", fontSize: "1.3rem" }}>{item.title}</h4>
              <p style={{ margin: 0, fontSize: "0.85rem", opacity: 0.9 }}>{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedCategory && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
            padding: "15px",
          }}
          onClick={() => setSelectedCategory(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "white",
              borderRadius: "15px",
              padding: "25px 20px",
              maxWidth: "600px",
              width: "100%",
              textAlign: "center",
              boxShadow: "0 15px 30px rgba(0,0,0,0.3)",
              overflowY: "auto",
              maxHeight: "90vh",
            }}
          >
            <h2 style={{ fontWeight: "700", color: "#4A2E80" }}>{selectedCategory.title}</h2>
            <p style={{ fontStyle: "italic", color: "#555" }}>{selectedCategory.subtitle}</p>
            <p style={{ marginTop: "10px", lineHeight: "1.5" }}>{selectedCategory.description}</p>
            <p style={{ fontWeight: "600" }}>
              <strong>Venue:</strong> {selectedCategory.venue}
            </p>
            <p style={{ fontWeight: "600" }}>
              <strong>Date:</strong> {selectedCategory.date}
            </p>
            {selectedCategory.speakers && selectedCategory.speakers.length > 0 && (
              <p style={{ fontWeight: "600" }}>
                <strong>Speakers:</strong> {selectedCategory.speakers.join(", ")}
              </p>
            )}
            <img
              
  src={selectedCategory.image}
  alt={selectedCategory.title}
  style={{
    width: "60%",
    height: "auto",
    borderRadius: "12px",
    marginTop: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    display: "block",     // center alignment ke liye
    marginLeft: "auto",
    marginRight: "auto",
  }}
/>

{/* Button image ke neeche center me */}
<button
  onClick={() => setSelectedCategory(null)}
  style={{
    marginTop: "15px",
    padding: "10px 25px",
    borderRadius: "8px",
    background: "#4A2E80",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "1rem",
    display: "block",       // button ko center me lane ke liye
    marginLeft: "auto",
    marginRight: "auto",
  }}
      >
        Close
      </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;
