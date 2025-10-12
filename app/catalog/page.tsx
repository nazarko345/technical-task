import Container from "@/components/Container/Container";
import Header from "@/components/Header/Header";
import TrucksList from "@/components/TrucksList/TrucksList";
import Filters from "@/components/Filters/Filters";
import css from "./page.module.css";

export default function Catalog() {
  return (
    <div>
      <Header />
      <Container className={css.container}>
        <Filters />
        <TrucksList />
      </Container>
    </div>
  );
}
