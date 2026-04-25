import Container from "@/components/Container";
import HotelFilter from "@/components/HotelFilter";
import HotelList from "@/components/Hotels/HotelList";
import SearchBar from "@/components/SearchBar";

export default function page() {
  return (
    <Container>
      <SearchBar />
      <div className="flex mt-8 gap-4">
        <div className="flex-2">
          <HotelFilter />
        </div>
        <div className="flex-8">
          <HotelList />
        </div>
      </div>
    </Container>
  );
}
