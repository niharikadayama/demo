import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [data, setData] = useState();
  const [isLoading, setIsLoading] = useState(false);

  const handleText = (e) => {
    setText(e.target.value);
  };

  const handleClear = () => {
    setText("");
    setData([]);
  };

  useEffect(() => {
    let timeout;
    if (text?.length >= 2) {
      setIsLoading(true);
      timeout = setTimeout(() => {
        fetch(`https://dummyjson.com/products/search?q=${text}`).then(
          (data) => {
            data.json().then((json) => {
              setData(json);
              setIsLoading(false);
            });
          },
        );
      }, 300);
    }

    return () => clearTimeout(timeout);
  }, [text]);

  return (
    <>
      <label>Search</label>
      <input value={text} onChange={(e) => handleText(e)} />
      <button onClick={handleClear}>Clear</button>
      {isLoading ? (
        <p>"Loading..."</p>
      ) : (
        <div>
          {data?.products?.length === 0 ? (
            <p>No product Found!!</p>
          ) : (
            data?.products?.map((item) => {
              return <p>{item?.title}</p>;
            })
          )}
        </div>
      )}
    </>
  );
}

export default App;
