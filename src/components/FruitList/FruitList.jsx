export default function FruitList() {

    const fruits = ["Apple", "Banana", "Cherry"]
    
  return (
    <ul>
      {fruits.map((fruit) => <li>{fruit}</li>)}
    </ul>
  );
}
