import { Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    id: 1,
    name: 'Ana Pérez',
    title: 'Propietaria',
    quote: 'El equipo de Granite Mesa fue increíblemente profesional. El mesón de mi cocina es ahora la pieza central de mi hogar. ¡La calidad es excepcional!',
    rating: 5,
    imageId: 'testimonial-1'
  },
  {
    id: 2,
    name: 'Carlos Rodríguez',
    title: 'Diseñador de Interiores',
    quote: 'Como diseñador, valoro la atención al detalle. Granite Mesa superó mis expectativas. Sus recomendaciones de material fueron perfectas para el proyecto.',
    rating: 5,
    imageId: 'testimonial-2'
  },
  {
    id: 3,
    name: 'Luisa Fernández',
    title: 'Propietaria',
    quote: 'Desde la cotización hasta la instalación, todo el proceso fue fluido y sin estrés. Estoy enamorada de mi nuevo baño con mesón de mármol.',
    rating: 5,
    imageId: 'testimonial-3'
  },
];

const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {Array(rating).fill(0).map((_, i) => (
            <Star key={i} className="w-5 h-5 text-accent fill-accent" />
        ))}
      </div>
    );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">Lo que dicen nuestros clientes</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Nuestro compromiso es la satisfacción total. Estas son algunas de sus historias.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => {
            const image = PlaceHolderImages.find(p => p.id === testimonial.imageId);
            return (
              <Card key={testimonial.id} className="flex flex-col">
                <CardContent className="pt-6 flex flex-col flex-grow">
                  {renderStars(testimonial.rating)}
                  <blockquote className="text-muted-foreground mt-4 flex-grow">"{testimonial.quote}"</blockquote>
                  <div className="mt-6 flex items-center gap-4">
                    {image && (
                      <Avatar>
                        <AvatarImage src={image.imageUrl} alt={image.description} data-ai-hint={image.imageHint} />
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                    )}
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  );
}
