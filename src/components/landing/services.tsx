import Image from 'next/image';
import { Gem, Mountain, FlaskConical } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const services = [
  {
    id: 'granite',
    title: 'Instalación de Granito',
    description: 'El granito ofrece una durabilidad inigualable y una belleza natural única para tus mesones.',
    icon: <Mountain className="h-8 w-8 text-accent" />,
    imageId: 'service-granite'
  },
  {
    id: 'marble',
    title: 'Instalación de Mármol',
    description: 'Añade un toque de lujo y sofisticación atemporal con nuestros exclusivos mesones de mármol.',
    icon: <Gem className="h-8 w-8 text-accent" />,
    imageId: 'service-marble'
  },
  {
    id: 'quartz',
    title: 'Instalación de Cuarzo',
    description: 'El cuarzo combina diseño moderno, fácil mantenimiento y una vasta gama de colores y patrones.',
    icon: <FlaskConical className="h-8 w-8 text-accent" />,
    imageId: 'service-quartz'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">Nuestros Servicios</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Ofrecemos soluciones a medida con materiales de la más alta calidad para cocinas, baños y más.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {services.map((service) => {
            const image = PlaceHolderImages.find(p => p.id === service.imageId);
            return (
              <Card key={service.id} className="text-center flex flex-col hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="items-center">
                  {service.icon}
                  <CardTitle className="mt-4">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  {image && (
                    <div className="aspect-video relative w-full overflow-hidden rounded-md mb-4">
                        <Image
                            src={image.imageUrl}
                            alt={image.description}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 33vw"
                            data-ai-hint={image.imageHint}
                        />
                    </div>
                  )}
                  <CardDescription className="flex-grow">{service.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
