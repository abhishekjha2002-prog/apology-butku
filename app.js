const { useState, useEffect } = React;

function App() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const music = document.getElementById("bgMusic");
    if (music) {
      music.volume = 0.4;
    }
  }, []);

  const next = () => {
    const music = document.getElementById("bgMusic");
    if (music && music.paused) {
      music.play().catch(() => {});
    }
    setStep(step + 1);
  };

  return (
    <div className="container">
      <div className="heart">❤️</div>

      {step === 0 && (
        <div className="card">
          <h2>Shuga</h2>
          <p>
            
Pta hai shuga har baar jb v tumhare baare mai sochte hai na ek ajeeb si shanti milta h jaise sab kuch thik ho sakta hai. Tum sirf meri life ka part nai ho tum meri life ho
          </p>
          <button onClick={next}>Click once</button>
        </div>
      )}

      {step === 1 && (
        <div className="card">
          <p>
            Humko pata hai hum tumko bahut hurt kiye hai aur shayad utna ki tumhe ab kuch feel bhi nai hota. Par sach bole har ek galti ka bojh hum roz mehsoos karte hai.
          </p>
          <button onClick={next}>Next</button>
        </div>
      )}

      {step === 2 && (
        <div className="card">
          <p>
           Shuga hum perfect nai hai par mera pyaar tumhare liye sach hai. Na koi ego na koi shart bas tum ho. Tumhari har chota sa baat tumhara har smile sab kuch mere liye special h.
          </p>
          <button onClick={next}>Next</button>
        </div>
      )}

      {step === 3 && (
        <div className="card">
          <p>
            Shuga hum sab kuch thik kar denge. Slowly, patiently bina pressure ke bina force kiye bina jhuth na drama kr k
          </p>
          <button onClick={next}>Next</button>
        </div>
      )}

      {step === 4 && (
        <div className="card">
          <p>
            Ek aur chiz.
Ab hum jhooth bolne wale insaan nai rahe shuga. Tumko ab mere baare mai sab pata hai koi chhupa hua hissa nai h. Hum bas sach ke saath tumhare saath rehna chahte hai.
          </p>
          <button onClick={next}>Next</button>
        </div>
      )}

      {step === 5 && (
        <div className="card">
          <p>
           Hum bas itna chahte h ki tum dheere dheere phir se hum par trust kar pao. Hum prove karenge actions se, time se, aur consistency se. Kyuki ab hum sach mein badal gaye hai sirf tumhare liye nai, balki hum khud ke liye bhi.
          </p>
          <button onClick={next}>Last</button>
        </div>
      )}

      {step === 6 && (
        <div className="card">
          <p>
            Tumhara cc
          </p>
          <p>❤️</p>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);