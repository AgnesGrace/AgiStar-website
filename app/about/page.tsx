import { Metadata } from "next";
import { title } from "process";

export const metadata: Metadata = {
  title: "About",
};
export default function page() {
  return <div>about</div>;
}
