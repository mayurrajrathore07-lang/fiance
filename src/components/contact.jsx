import './contact.css';

function Contact() {
  return (
    <section id="contact" className="section-contact">

      <div className="contact-container">
        <h2>get started today for <br /> better future Fiance</h2>
      </div>

      <div className="contact-form">
        <h2>Fiance Move is a compass for business leaders,<br /> scale with checking and saving accounts, custom <br /> tools, and access to our investor box.</h2>
        <form action="" style={{ background: '#ffffff', borderRadius: '24px' }}>
          <input type="email" placeholder='Email' />
          <textarea name="" id=""></textarea>
          <button>get started</button>
        </form>
      </div>

    </section>
  );
}

export default Contact;
