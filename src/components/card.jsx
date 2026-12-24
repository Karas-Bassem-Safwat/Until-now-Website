export const Card = ({ name, location, img , topics }) => {
  return (
    <>
      <div className="card">
        <div>
          <img src={img} className="imggg" />
        </div>
        <div style={{ flex: 1 , direction:"rtl" }}>{name}</div>
        <div>
          {" "}
          <a
            href={location}
            target="_blank"
            className="fa-solid fa-location-dot fa-lg"
            style={{
              color: "var(---accent)",
              fontSize: "clamp(1rem, 2.5vw, 2rem)",
              justifySelf: "center",
            }}
          ></a>
        </div>
      <div
  style={{
    width: "100%",          // عشان ياخد عرض الكارت كله
    textAlign: "left",       // تبدأ من الشمال
    marginRight: "auto",     // يضمن محاذاة النص من أول السطر
    marginTop: "10px",       // يحل محل الـ \n عشان تسيب مسافة
  }}
>
  {`\n`}
  Topics (Courses) :
  {topics}
</div>
      </div>
    </>
  );
};
