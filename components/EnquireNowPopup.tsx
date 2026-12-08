"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { trackLeadCreated } from "@/lib/tracking";

interface EnquireNowPopupProps {
  isOpen: boolean;
  onClose: () => void;
  pageLink: string;
  downloadUrl?: string;
  formType?: string;
  productName?: string;
  productCategory?: string;
}

export default function EnquireNowPopup({
  isOpen,
  onClose,
  pageLink,
  downloadUrl,
  formType = "enquiry_popup",
  productName = "",
  productCategory = "",
}: EnquireNowPopupProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    city: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const numericValue = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, [name]: numericValue }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!formData.fullName.trim() || !formData.companyName.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.city.trim()) {
      setError("Please fill in all required fields (*)");
      return;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(formData.email.trim())) {
      setError("Please enter a valid email address");
      return;
    }

    if (formData.phone.length !== 10) {
      setError("Contact number must be exactly 10 digits");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          pageLink,
          type: formType === "sustainability_enquiry" ? "general" : "product",
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success) {
        if (downloadUrl) {
          const a = document.createElement("a");
          a.href = downloadUrl;
          a.download = downloadUrl.split("/").pop() || "download";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        }
        trackLeadCreated({
          form_type: formType,
          product_name: productName,
          product_category: productCategory,
        });
        router.push("/thank-you");
      } else {
        setError(data?.message || "Failed to submit enquiry. Please try again.");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000CC]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        className="relative bg-[#092238] overflow-hidden"
        style={{
          width: "100%",
          maxWidth: "734px",
          height: "540px",
          backgroundColor: "#0F2E45"
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-[26px] right-[26px] w-[34px] h-[34px] text-white flex items-center justify-center hover:opacity-80 transition-opacity"
        >
          <X size={34} strokeWidth={1} />
        </button>

        <div className="w-full h-full flex flex-col items-center justify-center px-8 py-10 md:px-[162px] md:py-[55px]">
          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center w-full h-full"
            >
              <img
                src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/a55238d4-7851-4d1a-72a4-829c47bab400/public"
                alt="Success Tick"
                className="w-[60px] h-[60px]"
              />
              <div style={{ height: "37px" }}></div>
              <p
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 300,
                  fontSize: "28px",
                  lineHeight: "130%",
                  textAlign: "center",
                  color: "white"
                }}
              >
                Your Enquiry has<br />been successfully submitted
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="w-full flex flex-col h-full">
              <h2
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 400,
                  fontSize: "28px",
                  lineHeight: "105%",
                  color: "white",
                  margin: 0
                }}
              >
                Enquire Now
              </h2>

              <div style={{ height: "27px" }}></div>

              <div className="flex flex-col gap-[17px]">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name*"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  style={{
                    height: "39px",
                    border: "1px solid #AEAEAE",
                    backgroundColor: "transparent",
                    padding: "0 14px",
                    color: "white",
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 500,
                    fontSize: "12px",
                  }}
                  className="placeholder-[#C5C5C580] focus:outline-none focus:border-white transition-colors text-[10px]"
                />

                <input
                  type="text"
                  name="companyName"
                  placeholder="Company Name*"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                  style={{
                    height: "39px",
                    border: "1px solid #AEAEAE",
                    backgroundColor: "transparent",
                    padding: "0 14px",
                    color: "white",
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 500,
                    fontSize: "12px",
                  }}
                  className="placeholder-[#C5C5C580] focus:outline-none focus:border-white transition-colors text-[10px]"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email*"
                  value={formData.email}
                  onChange={handleChange}
                  pattern="[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}"
                  title="Please enter a valid email address"
                  required
                  style={{
                    height: "39px",
                    border: "1px solid #AEAEAE",
                    backgroundColor: "transparent",
                    padding: "0 14px",
                    color: "white",
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 500,
                    fontSize: "12px",
                  }}
                  className="placeholder-[#C5C5C580] focus:outline-none focus:border-white transition-colors text-[10px]"
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone (10 digits)*"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength={10}
                  minLength={10}
                  pattern="[0-9]{10}"
                  inputMode="numeric"
                  title="Contact number must be exactly 10 digits"
                  required
                  style={{
                    height: "39px",
                    border: "1px solid #AEAEAE",
                    backgroundColor: "transparent",
                    padding: "0 14px",
                    color: "white",
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 500,
                    fontSize: "12px",
                  }}
                  className="placeholder-[#C5C5C580] focus:outline-none focus:border-white transition-colors text-[10px]"
                />

                <input
                  type="text"
                  name="city"
                  placeholder="Location*"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  style={{
                    height: "39px",
                    border: "1px solid #AEAEAE",
                    backgroundColor: "transparent",
                    padding: "0 14px",
                    color: "white",
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 500,
                    fontSize: "12px",
                  }}
                  className="placeholder-[#C5C5C580] focus:outline-none focus:border-white transition-colors text-[10px]"
                />
              </div>

              {error && <div className="text-red-400 text-xs mt-2">{error}</div>}

              <div style={{ height: "31px" }}></div>

              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  height: "39px",
                  backgroundColor: "white",
                  color: "black",
                  border: "none",
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 600,
                  fontSize: "12px",
                  cursor: isSubmitting ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                }}
                className="hover:bg-gray-200 transition-colors"
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
