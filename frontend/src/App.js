import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AddMedicines } from "./components/Customer/AddMedicines";
import { Home } from "./components/Customer/Home";
import { MedicinesList } from "./components/Customer/MedicineList";
import { NavigationBar } from "./components/Customer/NavigationBar";

function App() {
  return (
    <>
    <BrowserRouter>
    <NavigationBar></NavigationBar>
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route path='/medicine-List' element={<MedicinesList></MedicinesList>}></Route>
        <Route path='/Add-medicines' element={<AddMedicines></AddMedicines>}></Route>
        
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;