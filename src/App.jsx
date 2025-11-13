import { useState } from 'react';
import User from "./Profile.jsx";
import Button from "./components/button.jsx";

const App = () => {
  const [likeCount,setLikeCount] = useState(0);

  function like(){
    setLikeCount(likeCount +1);
  }
  return <>
  <User username="Nagabtac" role="admin"/>
  <h1>Likes: {likeCount}</h1>
  <Button title="Like" handler={like} />
  </>


}
export default App;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        