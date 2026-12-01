import Button from "../component/Button";
import Card from "../component/ui/Card";
import Counter from "../component/ui/Counter";
import List from "../component/ui/List";
import Post from "../component/ui/Post";

export default function Home() {
  return (
    <div>
      <h1>Welcome to React</h1>
      <Button />
      <Card name="Card Name" description="Card Description" />
      <Card name="Jak" description="Jak Description" />
      <h3>Interactive Counter:</h3>
      <Counter />
      <h3>User List:</h3>
      <List />
      <h3>Posts Feed:</h3>
      <Post />
    </div>
  );
}
