import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "What time should I arrive?",
      answer:
        "Please arrive by 1 pm so you have plenty of time to get settled before the ceremony begins promptly at 2pm.",
    },
    {
      question: "Is there parking available?",
      answer: "Yes, there is on-site free parking available at the venue.",
    },
    {
      question: "Can I bring a plus one?",
      answer:
        "Due to venue capacity, we can only accommodate named guests on the invitation.",
    },
    {
      question: "Can I bring children?",
      answer: "we love your little ones, and children are warmly invited",
    },
    {
      question: "Will food and drinks be provided?",
      answer:
        " Yes! We’ll be serving food along with welcome drinks, drinks with the wedding breakfast. After that, there will be a cash bar available for the rest of the evening—please bring card or cash if you’d like to purchase additional drinks.",
    },
    {
      question: "Do you cater for dietary requirements?",
      answer:
        " Absolutely. Please let us know about any allergies, intolerances, or dietary preferences such as vegetarian, vegan, or gluten-free when you submit your RSVP.",
    },
    {
      question: "When should I RSVP by?",
      answer:
        "Please RSVP by May 26th 2027  via the RSVP on this website so we can finalise numbers with our venue and suppliers.",
    },
    {
      question: "Can I take photos during the ceremony?",
      answer:
        "We kindly ask for an unplugged ceremony—please keep phones and cameras tucked away and on silent while we say our vows so everyone can be fully present and our photographer can capture the moment cleanly. Once the ceremony ends, snap away! ",
    },
    {
      question: "Are there nearby hotels?",
      answer:
        "We have a limited number of bedrooms on-site at Bourton Hall which are reserved for immediate family and the wedding party. For other guests, there are plenty of great hotels just a 3 to 12-minute drive away: ​Draycote Hotel (5 mins away) – Mid-range golf hotel overlooking Draycote Water with free parking. ​Travelodge Rugby Dunchurch (3 mins away) – Simple, budget-friendly stopover right off the A45 with free parking. ​The Dun Cow, Dunchurch (6 mins away) – Cosy traditional village pub with boutique rooms and free parking. ​Brandon Hall Hotel & Spa (10 mins away) – 4-star country house hotel with a spa and pool if you’d like to make a weekend of it.",
    },
    {
      question: "What happens if I can no longer attend?",
      answer:
        "We’ll miss celebrating with you! If your plans change after you’ve RSVP’d, please let us know as soon as possible by contacting Jaiah De Castro so we can update our guest list and catering counts. ",
    },
    {
      question: "Who should I contact if I have any questions?",
      answer:
        "​If you need anything ahead of the big day, please reach out to Jaiah De Castro at 07821129525",
    },
  ];

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#FDF1EE] py-28 px-6 text-[#676b57]"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-[#8e8f7c]">
            Everything You Need To Know
          </p>

          <h2 className="font-tangerine text-[5rem] leading-none md:text-[7rem]">
            FAQ
          </h2>

          <div className="my-8 flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-[#D6C27A]" />
            <div className="h-2 w-2 rotate-45 bg-[#D6C27A]" />
            <div className="h-px w-16 bg-[#D6C27A]" />
          </div>

          <p className="mx-auto max-w-2xl leading-8 text-[#676b57]/80">
            If you can't find the answer you're looking for, please don't
            hesitate to get in touch with us.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between py-6 md:p-6 text-left"
                >
                  <h3 className="text-sm lg:text-md text-[#676b57] font-light">
                    {faq.question}
                  </h3>

                  <ChevronDown
                    size={22}
                    className={`text-[#D6C27A] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`flex overflow-hidden transition-all duration-500 ease-in-out ${
                    isOpen ? "max-h-60 border-b border-[#676b57]/10" : "max-h-0"
                  }`}
                >
                  <p className="py-5 md:px-6 leading-7 text-sm text-[#676b57]/75">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
