import Button from "./Button";

function Banner({title, text, priBtn, secBtn}) {
  return (
    <section className="banner">
      <h2>{title}</h2>
      <p>{text}</p>

      <div className="bannerBtn">
        <Button text={priBtn} type="primary" />
        <Button text={secBtn} type="secondary" />
      </div>
    </section>
  )
}
export default Banner;