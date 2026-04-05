
import './App.css'
import Actor from './Actor';
import Singer from './singer';
import Library from './library';
function App() {
  const actors = ['Bappa Ra', 'Omar Sunny','Salman Shah','Jasim', 'Anwar'];

  const singer = [
    {id:1, name:'Dr. Mahfuz', age:68},
    {id:2, name: 'Tahsan', age: 45},
    {id:3, name:'shuvo dev', age:57}
  ];
  
  const books = [
    {id:1, name: 'physics', price:250},
    {id:2, name:'Chemistry', price:45},
    {id:3, name:'Math', price:255},
    {id:4, name:'Biology', price:290},
  ];
  return (
    <>
    <h1>Ract Core concepts</h1>
    <Library books={books}></Library>
    {
      singers.map(singer => <Singer singer={singer}></Singer>)
    }

    {
      // actors.map(actor => <Actor actor={actor}></Actor>)
    }
    </>
  )
}

export default App
