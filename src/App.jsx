import "./App.css";
import Header from './components/Header';
import Nav from './components/Nav';
import Figure from './components/Figure';
import { useState } from 'react';

let works = [
  { id: 1, title: 'work 1', url: 'images/img-1.jpg', desc: 'Work 1 description' },
  { id: 2, title: 'work 2', url: 'images/img-2.jpg', desc: 'Work 2 description' },
  { id: 3, title: 'work 3', url: 'images/img-3.jpg', desc: 'Work 3 description' },
  { id: 4, title: 'work 4', url: 'images/img-4.jpg', desc: 'Work 4 description' }
];
function App() {
  const [id, setId] = useState(1);
  const selectedWork = works.find((work) => work.id === selectedId);
  const work = works.find((w) => w.id === id);

  const handlePrev = () => {
    setId((prevId) => (prevId === 1 ? works.length : prevId - 1));
  };
  const handleNext = () => {
    setId((prevId) => (prevId === works.length ? 1 : prevId + 1));
  };



  return (
    <div>
      <Header />
      <Nav data={works} currentId={id} onChangeMode={(id) => setId(id)} />
      {work ? <Figure data={work} /> : <p>정보가 존재하지 않습니다.</p>}
    </div>
  );
}
export default App;