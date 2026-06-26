import "./App.css";
import Header from "./components/Header";
import Nav from "./components/Nav";
import Figure from "./components/Figure";
import Controls from "./components/Controls";

import { useState } from "react";

let works = [
  {
    id: 1,
    title: "work 1",
    url: "images/img-1.jpg",
    desc: "Work 1 description",
  },
  {
    id: 2,
    title: "work 2",
    url: "images/img-2.jpg",
    desc: "Work 2 description",
  },
  {
    id: 3,
    title: "work 3",
    url: "images/img-3.jpg",
    desc: "Work 3 description",
  },
  {
    id: 4,
    title: "work 4",
    url: "images/img-4.jpg",
    desc: "Work 4 description",
  },
];

function App() {
  const [id, setId] = useState(1);
  const work = works.find(w => w.id === id);
  const activeIndex = works.findIndex(w => w.id === id);
  const prevWork = activeIndex > 0 ? works[activeIndex - 1] : null;
  const nextWork =
    activeIndex < works.length - 1 ? works[activeIndex + 1] : null;

  return (
    <>
      <Header />
      <Nav data={works} activeId={id} onChangeMode={_id => {
        setId(_id);
      }} />
      {work && <Figure data={work} />}
      <Controls
        prevWork={prevWork}
        nextWork={nextWork}
        onChangeMode={_id => {
          setId(_id);
        }}
      />
    </>
  );
}
export default App;
