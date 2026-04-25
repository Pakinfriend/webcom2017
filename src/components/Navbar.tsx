import Link from "next/link";
import Container from "./Container";

export default function Navbar() {
  return (
    <div className="border-b border-gray-200">
      <Container className="max-w-6xl py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-8">
            <Link className="text-primary font-bold text-2xl" href={"/"}>
              T-Goda
            </Link>
            <div className="flex items-center gap-4">
              <Link
                className="text-gray-800 text-sm font-semibold"
                href={"/hotels"}
              >
                Hotels
              </Link>
              <Link className="text-gray-800 text-sm font-semibold" href={"#"}>
                Flights
              </Link>
              <Link className="text-gray-800 text-sm font-semibold" href={"#"}>
                Bundles
              </Link>
              <Link className="text-gray-800 text-sm font-semibold" href={"#"}>
                Activities
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link className="text-gray-800 text-sm font-semibold" href={"#"}>
              Sign In
            </Link>
            <Link
              className="text-white bg-primary hover:bg-primary-hover text-sm py-2 px-4 rounded-xl font-semibold"
              href={"#"}
            >
              Create Account
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
