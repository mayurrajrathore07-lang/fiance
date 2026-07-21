import './about.css';

function About() {
  return (
    <section id="about" className="section-placeholder">

      <div className='freq'>
        <h2>frequently asked question</h2>
        <p> "Streamline team management with our all-in-one solution. Keep
          communication, tasks, and files organized and accessible from one
          central location..</p>
        <button className='try-btn'>try for free</button>
      </div>

      <div className='question'>

        <details class="faq-item">
          <summary class="faq-question">how does slice work</summary>
          <div class="faq-answer">
            <p>answer answer answer.</p>
          </div>
        </details>

        <details class="faq-item">
          <summary class="faq-question">how does slice work</summary>
          <div class="faq-answer">
            <p>answer answer answer.</p>
          </div>
        </details>

        <details class="faq-item">
          <summary class="faq-question">how does slice work</summary>
          <div class="faq-answer">
            <p>answer answer answer.</p>
          </div>
        </details>

        <details class="faq-item">
          <summary class="faq-question">how does slice work</summary>
          <div class="faq-answer">
            <p>answer answer answer.</p>
          </div>
        </details>


      </div>
    </section>
  );
}

export default About;
