import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Card from './Card';

const App = () => {
  const [index, setIndex] = useState(2);
  const [data, setData] = useState("");
  const fetchAllImages = async () => {
    try {
      setData("");
      const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`);
      setData(response.data);
    } catch (err) {
      console.log(err);
    }
  }
  useEffect(() => {
    fetchAllImages()
  }, [index]);
  const currentPage = `Page ${index}`;
  return (
    <>
      <div className="h-full flex justify-evenly items-center gap-3 flex-wrap p-4 overflow-y-auto my-10">
        {
          data === "" ? <h1 className='text-3xl font-bold absolute top-1/2 transform - translate-y-1/2'>Loading...</h1> :
            data.map((item) => <Card details={item} key={item.id} />)
        }
      </div>

      <footer className='fixed bottom-0 left-0 w-full bg-gray-900 py-4 flex justify-center items-center gap-6'>
        <button onClick={() => {
          if (index > 1) {
            setIndex(index - 1);
          }
        }} className={index > 1 ? "px-1.5 py-0.5 rounded text-2xl bg-cyan-600" : "px-1.5 py-0.5 rounded text-2xl bg-cyan-900"}>Prev</button>
        <span>{currentPage}</span>
        <button onClick={
          () => setIndex(index + 1)
        } className=' bg-cyan-600 px-1.5 py-0.5 rounded text-2xl'>Next</button>
      </footer>
    </>
  );
}

export default App