function Employee({name,salary,department}){
  return(
    <div>
    <h2>{name}</h2>
    <h2>{salary}</h2>
    <h2>{department}</h2>
    </div>
  );
}

function App(){
  return(
     <div>
      <Employee name="Arkam"
      salary={20000}
      department="IT" />
     </div>
  );
}

export default App;