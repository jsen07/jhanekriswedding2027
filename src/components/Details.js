import React from "react";

const Details = () => {
  const itinerary = [
    {
      time: "1:30 PM",
      title: "Guests to Be Seated",
      description: "Please take your seats in the chapel.",
    },
    {
      time: "2:00 PM",
      title: "Wedding Ceremony",
      description: "Join us as we say 'I do'.",
    },
    {
      time: "2:30 PM",
      title: "Drinks Reception",
      description: "Enjoy drinks, canapés and garden games.",
    },
    {
      time: "4:00 PM",
      title: "Wedding Breakfast",
      description: "Followed by speeches and toasts.",
    },
    {
      time: "8:00 PM",
      title: "Cake Cutting & First Dance",
      description: "A special moment before the celebrations continue.",
    },
    {
      time: "9:00 PM",
      title: "Evening BBQ",
      description: "An evening BBQ served under the Portico.",
    },
    {
      time: "12:00 AM",
      title: "Carriages",
      description: "Time to say goodnight!",
    },
  ];

  return (
    <>
      <section
        id="details"
        className="relative flex flex-col items-center bg-sage px-6 py-28 text-[#676b57]"
      >
        <div className="relative flex max-w-6xl flex-col gap-12 md:flex-row md:gap-4 lg:gap-28">
          {/* Left content */}
          <div className="flex flex-col md:w-[40%]">
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#8e8f7c] sm:text-sm">
              Wedding Details
            </p>

            <h2 className="font-tangerine text-[5rem] leading-none sm:text-[6rem] lg:text-[8rem]">
              The Day
            </h2>

            <div className="mt-6 h-px w-24 bg-[#D6C27A] sm:mt-8 sm:w-28" />

            <p className="mt-6 max-w-md text-base leading-8 text-[#676b57]/80 sm:mt-8 sm:text-lg">
              Your presence is the greatest gift we could ask for. We are so
              excited to celebrate this special chapter of our lives with our
              closest family and friends. Below you'll find everything you need
              to know about our wedding day, from the ceremony and reception to
              our dress code and venue details. We can't wait to share this
              unforgettable day with you.
            </p>
          </div>

          {/* Right content */}
          <div className="flex flex-col gap-4 md:flex-1">
            {/* Date */}
            <div className="bg-white/45 p-6 backdrop-blur-sm sm:p-8">
              <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#8e8f7c]">
                Date
              </p>
              <h3 className="text-xl font-light sm:text-2xl">
                Wednesday, 07 July 2027
              </h3>
            </div>

            {/* Venue */}
            <div className="bg-white/45 p-6 backdrop-blur-sm sm:p-8">
              <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#8e8f7c]">
                Venue
              </p>
              <h3 className="mb-3 text-xl font-light sm:text-2xl">
                Bourton Hall
              </h3>
              <p className="text-sm leading-7 text-[#676b57]/80 sm:text-base">
                Main St, Bourton on Dunsmore, Rugby CV23 9QZ
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Order of the Day */}
      <div className="bg-white/45 mx-auto max-w-6xl p-10 backdrop-blur-sm sm:p-8 lg:p-10 mt-10">
        <div className="mb-8 text-center flex flex-col">
          <h3 className="font-tangerine text-5xl text-[#676b57] sm:text-6xl">
            Order of the Day
          </h3>

          <div className="mx-auto mt-4 h-px w-16 bg-[#D6C27A]" />
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:mt-10">
          {itinerary.map((item, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D6C27A]/60 text-xs text-[#8e8f7c]">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="mt-2 h-full w-px bg-[#D6C27A]/30 sm:hidden" />
              </div>

              <div className="pb-2">
                <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.25em] text-[#8e8f7c] sm:text-xs">
                  {item.time}
                </p>

                <h4 className="text-base font-light text-[#676b57] sm:text-lg">
                  {item.title}
                </h4>

                <p className="mt-1 text-sm leading-6 text-[#676b57]/70">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Details;
