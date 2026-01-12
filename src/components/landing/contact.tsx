import { Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ContactForm } from './contact-form';

export default function Contact() {
  const mapImage = PlaceHolderImages.find(p => p.id === 'map');

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">Contáctanos</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            ¿Listo para empezar tu proyecto? Rellena el formulario o contáctanos directamente.
          </p>
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-12 items-start">
          <div className="bg-card p-8 rounded-lg shadow-sm border">
            <h3 className="text-2xl font-bold mb-6 font-headline">Envíanos un mensaje</h3>
            <ContactForm />
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 font-headline">Información de Contacto</h3>
              <div className="space-y-4 text-foreground">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <span>Av. Principal 123, Ciudad, País</span>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                  <span>+1 (234) 567-890</span>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                  <span>hola@granitemesa.com</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4 font-headline">Nuestra Área de Servicio</h3>
              {mapImage && (
                <div className="aspect-video relative w-full overflow-hidden rounded-lg border">
                  <Image
                    src={mapImage.imageUrl}
                    alt={mapImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={mapImage.imageHint}
                  />
                </div>
              )}
               <p className="text-sm text-muted-foreground mt-2">Mapa de marcador de posición. En una aplicación real, esto sería un mapa interactivo.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
