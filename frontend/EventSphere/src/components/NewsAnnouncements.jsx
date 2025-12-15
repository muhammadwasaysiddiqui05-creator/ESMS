// import React from "react";

// const newsItems = [
//   {
//     title: "New Events Added",
//     subtitle: "Check out the latest events added to our platform.",
//     image: "",
//   },
//   {
//     title: "Venue Policy Updates",
//     subtitle: "Important updates regarding event venue policies.",
//     image: "",
//   },
//   {
//     title: "Festival Line-Ups",
//     subtitle: "Discover the line-ups for upcoming festivals.",
//     image: "",
//   },
// ];

// const NewsAnnouncements = () => {
//   return (
//     <div id="news-announcements" className="py-5">
//       <h2
//         className="text-center fw-bold"
//         style={{
//           fontFamily: "Playfair Display, serif",
//           fontSize: "2.6rem",
//           color: "#4A2E80",
//         }}
//       >
//          News & Announcements
//       </h2>

//       <p className="text-center mt-2" style={{ color: "#6f6f6f" }}>
//         Stay updated with the latest happenings and festival info.
//       </p>

//       <div
//         className="d-flex justify-content-center flex-wrap gap-4 mt-4"
//         style={{ maxWidth: "1100px", margin: "0 auto" }}
//       >
//         {newsItems.map((item, index) => (
//           <div
//             key={index}
//             style={{
//               width: "340px",
//               height: "180px",
//               borderRadius: "18px",
//               backgroundImage: `linear-gradient(
//                 rgba(74, 46, 128, 0.55), 
//                 rgba(29, 26, 58, 0.55)
//               ), url(${item.image})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//               cursor: "pointer",
//               display: "flex",
//               flexDirection: "column",
//               justifyContent: "flex-end",
//               padding: "18px",
//               color: "#fff",
//               transition: "transform 0.3s ease",
//             }}
//             onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
//             onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
//           >
//             <h4
//               style={{
//                 fontSize: "1.3rem",
//                 marginBottom: "4px",
//                 fontWeight: "700",
//               }}
//             >
//               {item.title}
//             </h4>
//             <p style={{ margin: 0, opacity: 0.9 }}>{item.subtitle}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default NewsAnnouncements;








import React, { useEffect, useState } from "react";

const NewsAnnouncements = () => {
  const [newsItems, setNewsItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedNews, setSelectedNews] = useState(null); // modal state

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/announcement");
        const data = await res.json();
        setNewsItems(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching news:", error);
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <p style={{ fontSize: "1.5rem", color: "#4A2E80" }}>Loading news...</p>
      </div>
    );
  }

  return (
    <div id="news-announcements" className="py-5">
      <h2
        className="text-center fw-bold"
        style={{
          fontFamily: "Playfair Display, serif",
          fontSize: "2.6rem",
          color: "#4A2E80",
        }}
      >
        News & Announcements
      </h2>

      <p className="text-center mt-2" style={{ color: "#6f6f6f" }}>
        Stay updated with the latest happenings and festival info.
      </p>

      <div
        className="d-flex justify-content-center flex-wrap gap-4 mt-4"
        style={{ maxWidth: "1100px", margin: "0 auto" }}
      >
        {newsItems.length === 0 ? (
          <p style={{ color: "#4A2E80" }}>No news available.</p>
        ) : (
          newsItems.map((item, index) => (
            <div
              key={index}
              style={{
                width: "340px",
                height: "180px",
                borderRadius: "18px",
                backgroundImage: `linear-gradient(
                  rgba(74, 46, 128, 0.55), 
                  rgba(29, 26, 58, 0.55)
                ), url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: "18px",
                color: "#fff",
                transition: "transform 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              onClick={() => setSelectedNews(item)} // open modal
            >
              <h4
                style={{
                  fontSize: "1.3rem",
                  marginBottom: "4px",
                  fontWeight: "700",
                }}
              >
                {item.title}
              </h4>
              <p style={{ margin: 0, opacity: 0.9 }}>{item.subtitle}</p>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {selectedNews && (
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
            zIndex: 9999,
          }}
          onClick={() => setSelectedNews(null)} // click background to close
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "12px",
              maxWidth: "600px",
              width: "90%",
              padding: "20px",
            }}
            onClick={(e) => e.stopPropagation()} // prevent closing inside modal
          >
            <img
              src={selectedNews.image}
              alt={selectedNews.title}
              style={{ width: "100%", borderRadius: "12px", marginBottom: "15px" }}
            />
            <h3 style={{ color: "#4A2E80", marginBottom: "10px" }}>{selectedNews.title}</h3>
            <p style={{ color: "#6f6f6f", marginBottom: "10px" }}>{selectedNews.subtitle}</p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
              malesuada lacus ex, sit amet blandit leo lobortis eget.
            </p>

            {/* Centered Close Button */}
            <button
              onClick={() => setSelectedNews(null)}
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
                display: "block",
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

export default NewsAnnouncements;
