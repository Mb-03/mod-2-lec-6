import DetailFruits from "./components/DeatilFruits/DetailFruits";
import FruitList from "./components/FruitList/FruitList";
import HeroComponent from "./components/HeroComponent/HeroComponent";
import ProductList from "./components/Productlist/ProductList";
import "./global.css";

export default function App() {
  return (
    <>
      <FruitList />
      <ProductList />
      <DetailFruits />
      <HeroComponent />
    </>
  );
}
