function Contact() {
  return (
    <div>
      <h1>Contact</h1>

      <form>
        <input type="text" placeholder="Your Name" />
        <br /><br />

        <input type="email" placeholder="Your Email" />
        <br /><br />

        <textarea placeholder="Your Message"></textarea>
        <br /><br />

        <button>Send</button>
      </form>
    </div>
  );
}

export default Contact;