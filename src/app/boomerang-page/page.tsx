"use client";
import { getToken } from "@/util/auth";
import axios from "axios";
import { useState } from "react";

type BoomerangInvite = {
  firstName: string;
  lastName: string;
  inviteeEmail: string;
  country: string;
};

export default function BoomerangPage() {
  const [error, setError] = useState(undefined);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [inviteeEmail, setInviteeEmail] = useState("");
  const [emailConfirmed, setEmailConfirmed] = useState(false);
  const [country, setCountry] = useState("");

  const [learnMoreTop, setLearnMoreTop] = useState(false);
  const [learnMoreBottom, setLearnMoreBottom] = useState(false);

  async function sendInvite(event: React.FormEvent) {
    event.preventDefault();
    const data: BoomerangInvite = {
      firstName,
      lastName,
      inviteeEmail,
      country,
    };

    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/boomerang-invite`,
        data,
        {
          timeout: 5000,
          headers: { "x-access-token": getToken() },
        }
      );
    } catch (e: any) {
      setError(e.message);
    }
  }

  function handleChangeFirstName(event: any) {
    setFirstName(event.target.value);
  }

  function handleChangeLastName(event: any) {
    setLastName(event.target.value);
  }

  function handleChangeInviteeEmail(event: any) {
    setInviteeEmail(event.target.value);
  }

  function handleChangeCountry(event: any) {
    setCountry(event.target.value);
  }

  function handleConfirmEmail(event: any) {
    setEmailConfirmed(
      inviteeEmail.toLowerCase() === event.target.value.toLowerCase()
    );
  }

  function toggleLearnMoreTop() {
    setLearnMoreTop(!learnMoreTop);
  }

  function toggleLearnMoreBottom() {
    setLearnMoreBottom(!learnMoreBottom);
  }

  async function health() {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/`);
    console.log(res.data);
  }

  return (
    <>
      <div>
        <button onClick={health}>HEALTH CHECK</button>
        <div>
          <h1>Boomerang Rewards</h1>
          <h2>Send Savings. Receive Rewards.</h2>
        </div>
        <div>
          <h2>Invite your friends and earn rewards!</h2>
          <h3>Send invite to your friends</h3>
          <h3>Friends create a free account</h3>
          <h3>Friends can book discounted travel</h3>
          <h3>You earn Reward Credits</h3>
        </div>
        <form onSubmit={sendInvite}>
          <input
            type="text"
            name="first-name"
            onChange={handleChangeFirstName}
            required
            placeholder="First Name"
            className="signin--inputEmail p-2 text-center border  rounded-3xl w-full placeholder-gray-500 mb-2"
          />
          <input
            type="text"
            name="last-name"
            onChange={handleChangeLastName}
            required
            placeholder="Last Name"
            className="signin--inputEmail p-2 text-center border  rounded-3xl w-full placeholder-gray-500 mb-2"
          />
          <input
            type="email"
            onChange={handleChangeInviteeEmail}
            name="email"
            autoComplete="email"
            required
            placeholder="Email"
            className="signin--inputEmail p-2 text-center border  rounded-3xl w-full placeholder-gray-500 mb-2"
          />
          <input
            type="email"
            onChange={handleConfirmEmail}
            name="confirm-email"
            autoComplete="email"
            required
            placeholder="Confirm Email"
            className="signin--inputEmail p-2 text-center border  rounded-3xl w-full placeholder-gray-500 mb-2"
          />
          <input
            type="text"
            onChange={handleChangeCountry}
            name="country"
            autoComplete="country"
            required
            placeholder="Country of Residence"
            className="signin--inputEmail p-2 text-center border  rounded-3xl w-full placeholder-gray-500 mb-2"
          />
          {error && (
            <p className="text-rose-600 pt-2 text-sm text-center">{error}</p>
          )}
          <h3>
            By inviting your friend, you agree to the{" "}
            <a href="">Boomerang Reward Terms and Conditions</a>
          </h3>
          <button type="submit" disabled={!emailConfirmed} className="btn">
            Send Invite
          </button>
        </form>
      </div>
      <div>
        Share
        <button>Copy Link to Clipboard</button>
      </div>
      <div>
        <h1>50% For YOu</h1>
        <h2>
          Earn 50% of the savings in Reward Credits when friends book hotels.
        </h2>
        <button onClick={toggleLearnMoreTop}>Learn More</button>
        {learnMoreTop ? (
          <div>
            <h2>How It Works</h2>
            <h1>Sample Hotel Savings: $500</h1>
            <p>Friends Save: $250</p>
            <p>You Earn: $250</p>
            <p>In Reward Credits</p>
          </div>
        ) : null}
      </div>
      <div>
        <h1>50% For Friends</h1>
        <h2>
          Friends receive 50% of your savings on top hotels and resorts
          worldwide.
        </h2>
        <button onClick={toggleLearnMoreBottom}>Learn More</button>
        {learnMoreBottom ? (
          <div>
            <h1>Friends Will Have Access to Book</h1>
            <div>Cars</div>
            <div>Hotels</div>
            <div>Activities</div>
          </div>
        ) : null}
      </div>
      <div>
        <h1>Learn More About Boomerang Rewards</h1>
        <button>Watch Video</button>
      </div>
    </>
  );
}
