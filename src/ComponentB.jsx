import './ComponentB.css';
function ComponentB(){
    function TestB(){
        alert("Hi from Component B!!");
    }
    return(
        <>
        <div className="compB">
          <h1>Hello from Component B</h1>
        </div>
        <button onClick={TestB}>Click for B</button>
         </>
    );

}
export default ComponentB;