import Header from "@/components/Header/Header";
import Container from "@/components/Container/Container";
import CatalogTabs from "@/components/CatalogTabs/CatalogTabs";
import { getTrucksById } from "@/lib/api/api";
import { Truck } from "@/lib/store/globalStore.js";

export default async function CatalogItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params; 
  const truck: Truck = await getTrucksById(resolvedParams.id);

  return (
    <>
      <Header /> 
      <Container>
        <CatalogTabs truck={truck} />
      </Container>
    </>
  );
}