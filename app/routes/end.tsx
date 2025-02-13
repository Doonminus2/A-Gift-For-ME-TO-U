import type { Route } from "./+types/home";
import { ThankYou} from "../component/thankyou";

export function meta({}: Route.MetaArgs) {
  return [
    { title: " Thank You for being my Valentine!" },
    { name: "For Chitsanupat", content: " Hop U Love Me" },
  ];
}

export default function Home() {
  return <ThankYou />;
}