import { useListGallery } from "@workspace/api-client-react";

export default function Gallery() {
  const { data: galleryItems, isLoading } = useListGallery();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-serif text-primary mb-6">Inspiration Gallery</h1>
        <p className="text-lg text-muted-foreground">
          Browse our portfolio of handcrafted cakes and pastries. Use these to inspire your own custom creations.
        </p>
      </div>

      {isLoading ? (
        <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className={`bg-muted animate-pulse rounded-lg w-full ${i % 2 === 0 ? 'h-64' : 'h-96'}`}></div>
          ))}
        </div>
      ) : galleryItems?.length === 0 ? (
        <div className="text-center py-20 bg-card rounded-lg border border-border">
          <p className="text-muted-foreground">Gallery is empty.</p>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
          {galleryItems?.map(item => (
            <div key={item.id} className="break-inside-avoid relative group rounded-lg overflow-hidden border border-border/50 bg-muted">
              <img 
                src={item.imageUrl.startsWith('/api') ? item.imageUrl : `/api/storage/public-objects/${item.imageUrl}`} 
                alt={item.title} 
                className="w-full h-auto object-cover"
                onError={(e) => {
                   // fallback if imageUrl is a direct URL or local asset
                   const target = e.target as HTMLImageElement;
                   if(!target.src.includes('unsplash')) {
                      target.src = item.imageUrl;
                   }
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-white font-serif text-xl font-medium mb-1">{item.title}</h3>
                {item.description && (
                  <p className="text-white/80 text-sm line-clamp-2">{item.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
