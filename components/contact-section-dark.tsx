import React, { FC, useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { animate } from "framer-motion";
import { trackLeadCreated } from '@/lib/tracking';

const Icons = {
    Email: <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.6665 9.33325L13.5531 16.9538C14.4346 17.5709 14.8754 17.8795 15.3549 17.999C15.7784 18.1046 16.2213 18.1046 16.6448 17.999C17.1243 17.8795 17.565 17.5709 18.4466 16.9538L29.3332 9.33325M9.0665 26.6666H22.9332C25.1734 26.6666 26.2935 26.6666 27.1491 26.2306C27.9018 25.8471 28.5137 25.2352 28.8972 24.4825C29.3332 23.6269 29.3332 22.5068 29.3332 20.2666V11.7333C29.3332 9.49304 29.3332 8.37294 28.8972 7.51729C28.5137 6.76464 27.9018 6.15272 27.1491 5.76923C26.2935 5.33325 25.1734 5.33325 22.9332 5.33325H9.0665C6.82629 5.33325 5.70619 5.33325 4.85054 5.76923C4.09789 6.15272 3.48597 6.76464 3.10248 7.51729C2.6665 8.37294 2.6665 9.49304 2.6665 11.7333V20.2666C2.6665 22.5068 2.6665 23.6269 3.10248 24.4825C3.48597 25.2352 4.09789 25.8471 4.85054 26.2306C5.70619 26.6666 6.82629 26.6666 9.0665 26.6666Z"
            stroke="#FFFFFF"
            strokeOpacity="0.7"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>,
};

interface ContactSectionDarkProps {
    titleStyle?: React.CSSProperties;
}

const ContactSectionDark: FC<ContactSectionDarkProps> = ({ titleStyle }) => {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (isSubmitting) return;
        const form = event.target as HTMLFormElement;
        const formData = new FormData(form);
        const pageUrl = window.location.href;

        const fullName = (formData.get('name') as string || '').trim();
        const email = (formData.get('email') as string || '').trim();
        const phone = (formData.get('contact') as string || '').trim().replace(/\D/g, '');
        const companyName = (formData.get('companyName') as string || '').trim();
        const city = (formData.get('city') as string || '').trim();
        const message = (formData.get('message') as string || '').trim();

        if (!fullName || !city) {
            alert('Please fill in all required fields.');
            return;
        }

        // Email validation
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        // Contact number validation: exactly 10 digits
        if (phone.length !== 10) {
            alert('Contact number must be exactly 10 digits.');
            return;
        }

        const payload = {
            fullName,
            email,
            phone,
            companyName,
            city,
            message,
            pageLink: pageUrl,
            type: 'general'
        };

        setIsSubmitting(true);
        try {
            const res = await fetch('/api/enquiries', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            const data = await res.json().catch(() => null);
            if (!res.ok || !data?.success) {
                throw new Error(data?.message || 'Failed to submit enquiry');
            }

            trackLeadCreated({ form_type: 'homepage_contact' });
            router.push('/thank-you');
        } catch (error: any) {
            console.error('Error submitting form:', error);
            alert(error.message || 'There was an error submitting the form. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w-full bg-black text-white flex flex-col md:flex-row justify-between items-start">
            {/* Left Side */}
            <div className="w-full md:w-[40%] flex flex-col pt-12 md:pt-0">
                <h2
                    className="text-[36px] md:text-[50px] font-normal mb-[16px] md:mb-[24px]"
                    style={{
                        fontFamily: "'Inter Tight', sans-serif",
                        fontWeight: 400,
                        fontStyle: 'normal',
                        fontSize: '50px',
                        lineHeight: '100%',
                        letterSpacing: '0%',
                        color: '#FFFFFF',
                        ...titleStyle
                    }}
                >
                    Dialogues
                </h2>
                <p
                    className="text-[12px] md:text-[18px]"
                    style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontWeight: 400,
                        lineHeight: '140%',
                        color: '#AEAEAE',
                        maxWidth: '350px'
                    }}
                >
                    A conversation worth beginning
                </p>

                <div style={{ height: '40px' }} />

                <div className="flex items-start gap-4">
                    <div className="mt-1">{Icons.Email}</div>
                    <div className="flex flex-col gap-2">
                        <p style={{
                            fontFamily: "'Manrope', sans-serif",
                            fontWeight: 400,
                            fontSize: '16px',
                            textDecoration: 'underline',
                            color: '#FFFFFF'
                        }}>
                            info@waecorp.com
                        </p>
                        <p style={{
                            fontFamily: "'Manrope', sans-serif",
                            fontWeight: 400,
                            fontSize: '16px',
                            textDecoration: 'underline',
                            color: '#FFFFFF'
                        }}>
                            marketing@waecorp.com
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full md:w-[50%] mt-8 md:mt-0">
                <form onSubmit={handleSubmit} className="flex flex-col gap-4 md:gap-5">
                    <style jsx>{`
                        input::placeholder, textarea::placeholder {
                            color: #8B8B8B !important;
                            font-size: 13px;
                            opacity: 1;
                        }
                    `}</style>
                    <div className="relative group">
                        <input
                            type="text"
                            name="name"
                            placeholder="Name*"
                            className="w-full bg-transparent border-b border-[#FFFFFF4D] py-2 md:py-2.5 focus:outline-none focus:border-[#FFFFFF4D] transition-colors font-manrope text-[13px]"
                            required
                        />
                    </div>
                    <div className="relative group">
                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email*"
                            pattern="[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}"
                            title="Please enter a valid email address"
                            className="w-full bg-transparent border-b border-[#FFFFFF4D] py-2 md:py-2.5 focus:outline-none focus:border-[#FFFFFF4D] transition-colors font-manrope text-[13px]"
                            required
                        />
                    </div>
                    <div className="relative group">
                        <input
                            type="tel"
                            name="contact"
                            placeholder="Contact No. (10 digits)*"
                            maxLength={10}
                            minLength={10}
                            pattern="[0-9]{10}"
                            inputMode="numeric"
                            title="Contact number must be exactly 10 digits"
                            className="w-full bg-transparent border-b border-[#FFFFFF4D] py-2 md:py-2.5 focus:outline-none focus:border-[#FFFFFF4D] transition-colors font-manrope text-[13px]"
                            required
                            onInput={(e) => {
                                const target = e.target as HTMLInputElement;
                                target.value = target.value.replace(/\D/g, '').slice(0, 10);
                            }}
                        />
                    </div>
                    <div className="relative group">
                        <input
                            type="text"
                            name="companyName"
                            placeholder="ABC Company*"
                            className="w-full bg-transparent border-b border-[#FFFFFF4D] py-2 md:py-2.5 focus:outline-none focus:border-[#FFFFFF4D] transition-colors font-manrope text-[13px]"
                        />
                    </div>
                    <div className="relative group">
                        <input
                            type="text"
                            name="city"
                            placeholder="City*"
                            className="w-full bg-transparent border-b border-[#FFFFFF4D] py-2 md:py-2.5 focus:outline-none focus:border-[#FFFFFF4D] transition-colors font-manrope text-[13px]"
                            required
                        />
                    </div>
                    <div className="relative group">
                        <textarea
                            name="message"
                            placeholder="Message"
                            maxLength={2000}
                            className="w-full bg-transparent border-b border-[#FFFFFF4D] py-2 md:py-2.5 focus:outline-none focus:border-[#FFFFFF4D] transition-colors font-manrope text-[13px] resize-none h-20"
                        />
                    </div>

                    <div className="mt-[34px] md:mt-[30px]">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full h-[50px] bg-transparent text-white border border-white flex items-center justify-center gap-4 group transition-all duration-300 hover:bg-white hover:text-black disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            <span style={{
                                fontFamily: "'Manrope', sans-serif",
                                fontWeight: 400,
                                fontSize: '14px',
                            }}>
                                {isSubmitting ? 'Submitting...' : 'Let’s Talk Possibilities'}
                            </span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ContactSectionDark;
