import { useRef } from "react";
import { toast } from "react-toastify";

const Contact = () => {
  const nameRef = useRef(null);
  const emailRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = nameRef.current.value;
    const email = emailRef.current.value;

    if (!name || !email) {
      toast.error("Please fill all fields!");
      return;
    }

    toast.success("Message Sent Successfully 🚀");

    nameRef.current.value = "";
    emailRef.current.value = "";
  };

  return (
    <section className="contact">
      <h2>Contact Me</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Your Name" ref={nameRef} />
        <input type="email" placeholder="Your Email" ref={emailRef} />
        <button type="submit">Send</button>
      </form>
    </section>
  );
};

export default Contact;
