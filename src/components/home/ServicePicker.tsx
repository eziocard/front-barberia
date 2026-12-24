import { useState } from "react";
import CategoryTabs from "./CategoryTabs";
import SectionHeading from "./SectionHeading";
import ServiceCard from "./ServiceCard";
import type { Service, ServiceCategory } from "./homeData";
import { services } from "./homeData";

type ServicePickerProps = {
  selectedService: Service;
  onServiceChange: (service: Service) => void;
};

export default function ServicePicker({
  selectedService,
  onServiceChange,
}: ServicePickerProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory>("Cortes");
  const filteredServices = services.filter(
    (service) => service.category === selectedCategory,
  );

  const handleCategoryChange = (category: ServiceCategory) => {
    setSelectedCategory(category);
    const firstService = services.find((service) => service.category === category);

    if (firstService) {
      onServiceChange(firstService);
    }
  };

  const handleServiceSelect = (service: Service) => {
    setSelectedCategory(service.category);
    onServiceChange(service);
  };

  return (
    <section aria-label="Servicios" id="servicios">
      <SectionHeading
        step="01 / SERVICIO"
        title="Elige tu servicio"
        hint="Ver menú completo"
      />
      <CategoryTabs
        onCategoryChange={handleCategoryChange}
        selectedCategory={selectedCategory}
      />
      <div className="max-h-[236px] space-y-2 overflow-y-auto">
        {filteredServices.map((service) => (
          <ServiceCard
            key={service.name}
            onSelect={() => handleServiceSelect(service)}
            selected={selectedService.name === service.name}
            service={service}
          />
        ))}
      </div>
      <p className="mt-2 text-right text-[8px] text-muted xl:hidden">
        desliza para ver más
      </p>
    </section>
  );
}
