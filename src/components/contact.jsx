import './contact.css';

function Contact() {
  return (
    <section id="contact" className="section-contact">

      <div className="contact-container">
        <h2>Get started today for <br /> better future Fiance</h2>
      </div>

      <div className="contact-form">
        <p className="contact-desc">
          Fiance Move is a compass for business leaders,
          scale with checking and saving accounts, custom
          tools, and access to our investor box.
        </p>
        <form action="" className="contact-form-inner">
          <input type="email" placeholder='Email address' />
          <textarea name="" id="" style={{ display: 'none' }}></textarea>
          <button type="submit">Get started</button>
        </form>
      </div>

    </section>
  );
}

export default Contact;
