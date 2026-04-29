import { useState } from "react";

const Contact = () => {
  const initialState = {
    name: "",
    message: "",
    email: "",
  };

  const [formDetails, setFormDetails] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);

  const onValueChange = (fieldName, value) => {
    const updatedFormDetails = { ...formDetails, [fieldName]: value };
    setFormDetails(updatedFormDetails);
  };

  const FORMSPREE_URL = "https://formspree.io/f/mrerwwpb";

  const onHandleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formDetails),
      });
      if (response.ok) {
        setSubmitted(true);
        setFormDetails(initialState);
      }
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <section>
      <h1 className="text-4xl text-left font-bold my-6">Contact Me</h1>
      <div className="bg-white text-left rounded-xl p-8">
        <p>
          Interested in working together? Contact me{" "}
          <a href="mailto: liulina1004a@gmail.com">liulina1004a@gmail.com</a>
        </p>
        <form onSubmit={onHandleSubmit} className="mt-3 flex flex-col gap-6 ">
          <input
            type="text"
            placeholder="your name"
            className="text-md bg-background rounded-xl px-4 py-3 placeholder-opacity-50
            focus:outline-none
            border
            w-full"
            value={formDetails.name}
            onChange={(e) => onValueChange("name", e.target.value)}
          ></input>
          <input
            type="email"
            placeholder="your email"
            className="text-md bg-background rounded-xl px-4 py-3 placeholder-opacity-50
            focus:outline-none
            border
            w-full"
            value={formDetails.email}
            onChange={(e) => onValueChange("email", e.target.value)}
          ></input>
          <textarea
            placeholder="your message"
            rows="4"
            className="text-md bg-background rounded-xl px-4 py-3 placeholder-opacity-50
            focus:outline-none
            border
            w-full"
            value={formDetails.message}
            onChange={(e) => onValueChange("message", e.target.value)}
          />

          {submitted ? (
            <p className="text-green-600">Your message has been sent!</p>
          ) : null}
          <button
            type="submit"
            className="bg-blue-600 text-white hover:bg-blue-700 px-6 py-2 rounded-lg transition duration-300"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
