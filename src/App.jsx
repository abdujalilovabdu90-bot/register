import { useState } from "react";
import "./App.css";
import Box from "./components/Box/Box";
import img from "./assets/1.png";
import img1 from "./assets/2.png";
import img2 from "./assets/3.png";
import img3 from "./assets/4.png";
import img4 from "./assets/5.png";
import img5 from "./assets/6.png";
import img6 from "./assets/7.png";

function App() {
  const [form, setForm] = useState({
    username: '',
    password: '',
    email: '',
    number: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const [show, setShow] = useState(false);
  const categories = [
    {
      id: 1,
      img: img,
      title: "Tafsiri Hilol",
      subTitle: "Shayx Muhammad Sodiq Muhammad Yusuf ",
      description:
        "Roman XIX asr voqealarini oʻz ichiga olgan. Murakkab tarixiy hodisalar romanning bosh qahramonlari Otabek va Kumushbibining fojiaviy sevgi qissasi atrofida ifodalangan",
    },
    {
      id: 2,
      img: img4,
      title: "Ijtimoiy odoblar",
      subTitle: "Shayx Muhammad Sodiq Muhammad Yusuf ",
      description:
        "Roman XIX asr voqealarini oʻz ichiga olgan. Murakkab tarixiy hodisalar romanning bosh qahramonlari Otabek va Kumushbibining fojiaviy sevgi qissasi atrofida ifodalangan",
    },
    {
      id: 3,
      img: img1,
      title: "Ulamolar nazdida vaqtning qadri ",
      subTitle: "Abdulfattox Abu Gudda",
      description:
        "Roman XIX asr voqealarini oʻz ichiga olgan. Murakkab tarixiy hodisalar romanning bosh qahramonlari Otabek va Kumushbibining fojiaviy sevgi qissasi atrofida ifodalangan",
    },
    {
      id: 4,
      img: img5,
      title: "Oltin Silsila",
      subTitle: "Shayx Muhammad Sodiq Muhammad Yusuf  ",
      description:
        "Roman XIX asr voqealarini oʻz ichiga olgan. Murakkab tarixiy hodisalar romanning bosh qahramonlari Otabek va Kumushbibining fojiaviy sevgi qissasi atrofida ifodalangan",
    },
    {
      id: 5,
      img: img2,
      title: "Ikki Eshik orasi ",
      subTitle: "Abdulla Qodiriy ",
      description:
        "Roman XIX asr voqealarini oʻz ichiga olgan. Murakkab tarixiy hodisalar romanning bosh qahramonlari Otabek va Kumushbibining fojiaviy sevgi qissasi atrofida ifodalangan",
    },
    {
      id: 6,
      img: img6,
      title: "O’tkan kunlar",
      subTitle: "Abdulla Qodiriy ",
      description:
        "Roman XIX asr voqealarini oʻz ichiga olgan. Murakkab tarixiy hodisalar romanning bosh qahramonlari Otabek va Kumushbibining fojiaviy sevgi qissasi atrofida ifodalangan",
    },
    {
      id: 7,
      img: img3,
      title: "O’tkan kunlar",
      subTitle: "Abdulla Qodiriy",
      description:
        "Roman XIX asr voqealarini oʻz ichiga olgan. Murakkab tarixiy hodisalar romanning bosh qahramonlari Otabek va Kumushbibining fojiaviy sevgi qissasi atrofida ifodalangan",
    },
    {
      id: 8,
      img: img5,
      title: "O’tkan kunlar",
      subTitle: "Abdulla Qodiriy ",
      description:
        "Roman XIX asr voqealarini oʻz ichiga olgan. Murakkab tarixiy hodisalar romanning bosh qahramonlari Otabek va Kumushbibining fojiaviy sevgi qissasi atrofida ifodalangan",
    },
  ];
  return (
    <>
      <div className="container">
        <h1 className="h1">MY Books</h1>
        <br />
        <br />
        <button className="btn" onClick={() => setShow(true)}>
          Add Book
        </button>
        <br />
        <br />
      </div>
      {show && (
        <div className="modal">
          <button className="X" onClick={() => setShow(false)}>
            X
          </button>
          <form className="ota1" onSubmit={handleSubmit}>
            <div className="ota2">
              <br />
              <br />
              <br />
              <div className="ota3">
                <input
                  className="inp"
                  name="username"
                  type="text"
                  placeholder="name"
                  value={form.username}
                  onChange={handleChange}
                />
                <input
                  className="inp"
                  name="password"
                  type="text"
                  placeholder="author"
                  value={form.password}
                  onChange={handleChange}
                />
                <input
                  className="inp"
                  name="number"
                  type="text"
                  placeholder="img url"
                  value={form.number}
                  onChange={handleChange}
                />
                <input
                  className="inp1"
                  name="email"
                  type="email"
                  placeholder="descdescription "
                  value={form.email}
                  onChange={handleChange}
                />
                <button className="btn1" type="submit">
                  Add Book
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      <div className="container">
        <div className="ota">
          {categories.map((box, id) => (
            <Box
              key={box.id}
              img={box.img}
              title={box.title}
              subTitle={box.subTitle}
              description={box.description}
            />
          ))}
        </div>
      </div>
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
    </>
  );
}

export default App;
