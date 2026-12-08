import React, { useEffect, useMemo, useState } from "react";
import { db } from "../firebase";
import { useKeyboardOpen } from "./keyboardOpenHook";

const GuestDetails2 = ({ guest, updateGuest, next, back }) => {
  const [guestList, setGuestList] = useState([]);
  const [loadingGuests, setLoadingGuests] = useState(true);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [error, setError] = useState("");

  const keyboardOpen = useKeyboardOpen();

  useEffect(() => {
    const guestListRef = db.ref("guestList");

    const handleValue = (snapshot) => {
      const data = snapshot.val();

      setGuestList(Array.isArray(data) ? data.filter(Boolean) : []);
      setLoadingGuests(false);
    };

    guestListRef.on("value", handleValue);

    return () => {
      guestListRef.off("value", handleValue);
    };
  }, []);

  const normaliseName = (name) =>
    name.trim().toLowerCase().replace(/\s+/g, " ");

  const searchValue = normaliseName(
    `${guest.firstName || ""} ${guest.lastName || ""}`,
  );

  const matchingGuests = useMemo(() => {
    const firstName = normaliseName(guest.firstName || "");
    const lastName = normaliseName(guest.lastName || "");

    if (!firstName && !lastName) return [];

    return guestList
      .filter((fullName) => {
        const normalisedGuestName = normaliseName(fullName);

        const matchesFirstName =
          !firstName || normalisedGuestName.includes(firstName);

        const matchesLastName =
          !lastName || normalisedGuestName.includes(lastName);

        return matchesFirstName && matchesLastName;
      })
      .slice(0, 6);
  }, [guest.firstName, guest.lastName, guestList]);

  const canContinue =
    guest.firstName.trim().length > 0 &&
    guest.lastName.trim().length > 0 &&
    selectedGuest !== null;

  const splitGuestName = (fullName) => {
    const nameParts = fullName.trim().split(/\s+/);

    return {
      firstName: nameParts[0] || "",
      lastName: nameParts.slice(1).join(" "),
    };
  };

  const handleSelectGuest = (fullName) => {
    const selectedName = splitGuestName(fullName);

    updateGuest({
      firstName: selectedName.firstName,
      lastName: selectedName.lastName,
      fullName,
    });

    setSelectedGuest(fullName);
    setShowSuggestions(false);
    setError("");
  };

  const handleFirstNameChange = (event) => {
    updateGuest({ firstName: event.target.value });
    setSelectedGuest(null);
    setShowSuggestions(true);
    setError("");
  };

  const handleLastNameChange = (event) => {
    updateGuest({ lastName: event.target.value });
    setSelectedGuest(null);
    setShowSuggestions(true);
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const exactMatch = guestList.find(
      (fullName) => normaliseName(fullName) === searchValue,
    );

    if (!exactMatch) {
      setError(
        "We could not find this name on the guest list. Please select your name from the suggestions.",
      );
      setShowSuggestions(true);
      return;
    }

    setSelectedGuest(exactMatch);
    setError("");
    next();
  };

  useEffect(() => {
    if (!keyboardOpen) {
      setTimeout(() => {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }, 100);
    }
  }, [keyboardOpen]);

  return (
    <form onSubmit={handleSubmit} className="max-w-6xl flex-col px-4 relative">
      <p className="text-center text-xs uppercase tracking-[0.4em] text-[#8e8f7c]">
        Guest Details
      </p>

      <h2 className="mt-4 text-center font-tangerine text-5xl leading-none text-[#676b57]">
        Tell Us Who You Are
      </h2>

      <p className="mx-auto mt-6 max-w-md text-center text-sm leading-7 text-[#676b57]/70">
        Please enter the name of the guest you are completing this RSVP for.
      </p>

      {/* <p className="mx-auto mt-6 max-w-md text-center text-sm leading-7 text-[#676b57]/70">
        Begin typing your name and select it from the guest list.
      </p> */}

      <div className="relative mt-12">
        <div className="space-y-4">
          <div>
            <label
              htmlFor="firstName"
              className="mb-3 block text-xs uppercase tracking-[0.3em] text-[#8e8f7c]"
            >
              First Name
            </label>

            <input
              id="firstName"
              type="text"
              autoCapitalize="words"
              value={guest.firstName}
              onChange={handleFirstNameChange}
              onFocus={() => setShowSuggestions(true)}
              placeholder="First name"
              className="w-full rounded-3xl border border-[#D6C27A]/30 bg-white/60 px-6 py-4 text-[#676b57] outline-none transition placeholder:text-[#8e8f7c]/60 focus:border-[#D6C27A]"
            />
          </div>

          {/* <div>
            <label
              htmlFor="lastName"
              className="mb-3 block text-xs uppercase tracking-[0.3em] text-[#8e8f7c]"
            >
              Last Name
            </label>

            <input
              id="lastName"
              type="text"
              autoCapitalize="words"
              value={guest.lastName}
              onChange={handleLastNameChange}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Last name"
              className="w-full rounded-3xl border border-[#D6C27A]/30 bg-white/60 px-6 py-4 text-[#676b57] outline-none transition placeholder:text-[#8e8f7c]/60 focus:border-[#D6C27A]"
            />
          </div> */}
        </div>

        {!loadingGuests && !selectedGuest && guest.firstName.trim() && (
          <div className="mt-4 border border-[#D6C27A]/25 bg-[#fffdf8]">
            {matchingGuests.length > 0 ? (
              <div className="max-h-64 overflow-y-auto p-2">
                <p className="px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-[#8e8f7c]">
                  Select your name
                </p>

                {matchingGuests.map((fullName) => (
                  <button
                    key={fullName}
                    type="button"
                    onClick={() => handleSelectGuest(fullName)}
                    className="w-full rounded-2xl px-4 py-3 text-left text-sm text-[#676b57] transition hover:bg-[#D6C27A]/10"
                  >
                    {fullName}
                  </button>
                ))}
              </div>
            ) : (
              <p className="px-5 py-4 text-sm text-[#676b57]/60">
                No matching guests found.
              </p>
            )}
          </div>
        )}
      </div>

      {selectedGuest && (
        <div className="mt-5 rounded-2xl border border-[#676b57]/15 bg-[#676b57]/5 px-5 py-4">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#8e8f7c]">
            Guest selected
          </p>

          <p className="mt-1 text-sm font-medium text-[#676b57]">
            {selectedGuest}
          </p>
        </div>
      )}

      {error && (
        <p
          role="alert"
          className="mt-5 rounded-2xl bg-[#f2c1bd]/20 px-5 py-4 text-sm leading-6 text-[#a16f68]"
        >
          {error}
        </p>
      )}

      <div className="mt-12 flex items-center justify-between gap-4 relative">
        {back ? (
          <button
            type="button"
            onClick={back}
            className="rounded-full border border-[#676b57]/20 px-8 py-4 text-xs uppercase tracking-[0.25em] text-[#676b57] transition hover:bg-white/50"
          >
            Back
          </button>
        ) : (
          <div />
        )}
      </div>
      <button
        type="submit"
        disabled={!canContinue}
        className={`
    relative z-30
    transition-all duration-300
    rounded-full px-8 py-4
    text-xs uppercase tracking-[0.25em]
    text-white
    ${keyboardOpen ? "bottom-4" : "bottom-18"}
    ${canContinue ? "bg-[#676b57]" : "cursor-not-allowed bg-[#676b57]/35"}
  `}
      >
        Continue
      </button>
    </form>
  );
};

export default GuestDetails2;
