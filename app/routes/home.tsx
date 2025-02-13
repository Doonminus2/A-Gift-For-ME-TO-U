import type { Route } from "./+types/home";
import { Welcome } from "../component/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Vanlentine Gift For ME ❤️" },
    { name: "For Chitsanupat", content: "Hop You Like IT " },
  ];
}

export default function Home() {
  return <Welcome />;
}
