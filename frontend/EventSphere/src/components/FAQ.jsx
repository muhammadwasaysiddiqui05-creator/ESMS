import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function FAQ() {
  const [faqs, setFaqs] = useState([]);

  // Fetch FAQs from backend
  const fetchFaqs = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/faqs");

      console.log("API Response:", res.data); // Debugging

      // ⭐ Correct handling (backend may return {faqs: [...]})
      const data = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data.faqs)
        ? res.data.faqs
        : [];

      const faqsWithOpen = data.map((faq) => ({ ...faq, open: false }));
      setFaqs(faqsWithOpen);
    } catch (err) {
      console.error("Failed to fetch FAQs", err);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  const toggleFAQ = (index) => {
    setFaqs(
      faqs.map((faq, i) =>
        i === index ? { ...faq, open: !faq.open } : { ...faq, open: false }
      )
    );
  };

  return (
    <>
      <Navbar />

      <div style={{ backgroundColor: "#F5F5F5", minHeight: "100vh" }}>
        {/* HERO BANNER */}
        <div
          style={{
            backgroundImage:
              "linear-gradient(to bottom right, rgba(10,10,40,0.75), rgba(30,20,60,0.85)), url('/mnt/data/ee.PNG')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            padding: "80px 20px",
            color: "white",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontSize: "3rem",
              fontWeight: "800",
              marginBottom: "20px",
            }}
          >
            EventSphere <span style={{ color: "#F8B324" }}>FAQs</span>
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              opacity: 0.9,
              maxWidth: "750px",
              margin: "0 auto",
            }}
          >
            Find answers to the most asked questions about our event management
            services.
          </p>
        </div>

        {/* FAQ LIST */}
        <div className="container py-5">
          <div className="mx-auto" style={{ maxWidth: "850px" }}>
            {faqs.length === 0 && <p>Loading FAQs...</p>}

            {faqs.map((faq, index) => (
              <div
                key={index}
                className="mb-3 p-3 rounded"
                style={{
                  backgroundColor: "#FFFFFF",
                  borderLeft: "6px solid #F8B324",
                  cursor: "pointer",
                  transition: "0.3s",
                  boxShadow: faq.open
                    ? "0 4px 16px rgba(0,0,0,0.18)"
                    : "0 2px 10px rgba(0,0,0,0.1)",
                }}
                onClick={() => toggleFAQ(index)}
              >
                <h5
                  style={{
                    color: "#1D1A3A",
                    fontWeight: "600",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  {faq.question}
                  <span style={{ color: "#4A2E80", fontSize: "28px" }}>
                    {faq.open ? "−" : "+"}
                  </span>
                </h5>

                {faq.open && (
                  <p style={{ marginTop: "10px", color: "#444", lineHeight: "1.6" }}>
                    {faq.answer}
                  </p>
                )}

                {faq.category && (
                  <small className="text-muted">Category: {faq.category}</small>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
