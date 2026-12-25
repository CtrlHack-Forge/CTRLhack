import { Hero } from "../components/sections/Hero";
import { ServiceDetail } from "../components/sections/ServiceDetail";
import { CTABand } from "../components/sections/CTABand";
import { Reveal } from "../components/ui/Reveal";
import { Meta } from "../components/seo/Meta";
import { serviceDetails, type ServiceDetail as ServiceDetailData } from "../data/serviceDetails";

// Página genérica de una categoría de servicio (ciberseguridad, automatizaciones, IA).
export default function ServicioView({ id }: { id: ServiceDetailData["id"] }) {
  const detail = serviceDetails[id];
  return (
    <>
      <Meta title={`${detail.title} — Ctrlhack`} description={detail.lead} />
      <div className="page-hero-block">
        <Hero eyebrow={detail.eyebrow} title={detail.title} lead={detail.lead} variant="page" paddingBottom={56} />
        <ServiceDetail detail={detail} />
      </div>

      <Reveal>
        <CTABand title={detail.ctaTitle} description={detail.ctaDescription} ctaLabel={detail.ctaLabel} ctaHref="/#contacto" />
      </Reveal>
    </>
  );
}
