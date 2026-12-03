import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { BUSINESS, REVIEWS } from "@/data/business";

export const ReviewsSection = () => {
  return (
    <section id="reviews" className="py-6 md:py-10 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6 md:mb-10 space-y-3">
          <h2 className="text-3xl md:text-4xl font-bold">What Our Customers Say</h2>
          <p className="text-lg text-muted-foreground">
            5.0 on Google from customers in Mullingar
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {REVIEWS.map((review) => (
            <Card key={review.author} className="p-6 space-y-3">
              <div className="flex gap-1" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed">“{review.text}”</p>
              <p className="text-sm font-semibold">{review.author} · Google review</p>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={BUSINESS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-semibold underline underline-offset-4"
          >
            Read all reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
};
