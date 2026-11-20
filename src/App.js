import Desk from "./components/Desk/Desk";
import FloatingObjects from "./components/FloatingObjects/FloatingObjects";
import Diary from "./components/Diary/Diary";
import Grain from "./components/Grain/Grain";

export default function App() {
  return (
    <Desk>
      <FloatingObjects />
      <Diary />
      <Grain />
    </Desk>
  );
}
