function App() {

  const moveButton = (e: any) => {

    const button = e.currentTarget;

    const maxX = window.innerWidth - 140;
    const maxY = window.innerHeight - 80;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    button.style.position = "fixed";
    button.style.left = `${randomX}px`;
    button.style.top = `${randomY}px`;
  };

  const accepted = () => {
    document.body.innerHTML = `
      <div style="
        background:#ffeef2;
        height:100vh;
        display:flex;
        justify-content:center;
        align-items:center;
        font-family:sans-serif;
        text-align:center;
        padding:20px;
      ">
        <div style="
          background:white;
          padding:40px;
          border-radius:25px;
          box-shadow:0 10px 30px rgba(0,0,0,0.1);
          max-width:500px;
        ">
          <h1 style="color:#e75480;font-size:40px;">
          🎀 شكراً يا ملاكي
          </h1>
  
          <p style="
            color:#444;
            font-size:24px;
            line-height:2;
            margin-top:20px;
          ">
          ❤️وعد مني إني مزعلكيش تاني 
          </p>
        </div>
      </div>
    `;
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#ffeef2",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        padding: "20px",
        fontFamily: "sans-serif"
      }}
    >

      <audio autoPlay loop>
        <source
          src="https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3?filename=relaxing-music-11750.mp3"
          type="audio/mp3"
        />
      </audio>

      <div
        style={{
          background: "white",
          padding: "35px",
          borderRadius: "25px",
          maxWidth: "500px",
          width: "100%",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          position: "relative"
        }}
      >

        <h1
          style={{
            color: "#e75480",
            fontSize: "34px",
            marginBottom: "25px"
          }}
        >
         🎀 ملاكي 🎀
        </h1>

        <p
          style={{
            color: "#444",
            fontSize: "20px",
            lineHeight: "1.9",
            marginBottom: "35px"
          }}
        >
          أنا ندمان بجد على اللي عملته...
          <br /><br />
          ومكنش ينفع أزعلك بالشكل ده.
          <br /><br />
          عارف إني غلطت لما كتبت الكومنت،
          ووعد مني إن الموضوع ده مش هيتكرر تاني.
          <br /><br />
          انتي مهمة عندي ومش حابب أخسرك،
          فممكن تديني فرصة أصلّح غلطتي؟
        </p>

        <h2
          style={{
            marginBottom: "25px",
            color: "#333"
          }}
        >
          هتديني فرصه تانيه؟
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px"
          }}
        >

          <button
            onClick={accepted}
            style={{
              background: "#e75480",
              color: "white",
              border: "none",
              padding: "14px 30px",
              borderRadius: "16px",
              fontSize: "20px",
              cursor: "pointer"
            }}
          >
            Yes
          </button>

          <button
            onMouseEnter={moveButton}
            onTouchStart={moveButton}
            style={{
              background: "#ddd",
              color: "black",
              border: "none",
              padding: "14px 30px",
              borderRadius: "16px",
              fontSize: "20px",
              cursor: "pointer"
            }}
          >
            No
          </button>

        </div>

      </div>
    </div>
  );
}

export default App;