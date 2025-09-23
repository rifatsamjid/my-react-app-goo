import { Suspense } from "react";
import "./App.css";
import Countries from "./component/Countries/Countries";
const countriesFetch = async () => {
  const rest = await fetch("https://openapi.programming-hero.com/api/all");
  return rest.json();
};

function App() {
  const countriesPromise = countriesFetch();

  return (
    <>
      <h1>React World On The Go...</h1>
      <Suspense fallback={<h2>Countries are loading...</h2>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </>
  );
}

export default App;
