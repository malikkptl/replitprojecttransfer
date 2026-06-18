import { useState, useRef } from "react";
import { useListGallery, useCreateGalleryItem, useDeleteGalleryItem, useRequestUploadUrl } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Trash2, Plus, Upload, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function AdminGallery() {
  const { data: gallery, refetch } = useListGallery();
  const createItem = useCreateGalleryItem();
  const deleteItem = useDeleteGalleryItem();
  const requestUploadUrl = useRequestUploadUrl();
  const { toast } = useToast();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    imageUrl: "",
    featured: false
  });

  const resetForm = () => {
    setFormData({ title: "", description: "", imageUrl: "", featured: false });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const res = await requestUploadUrl.mutateAsync({
        data: { name: file.name, size: file.size, contentType: file.type }
      });
      
      await fetch(res.uploadURL, {
        method: 'PUT',
        body: file,
        headers: { 'Content-Type': file.type }
      });

      setFormData(prev => ({ ...prev, imageUrl: res.objectPath }));
      toast({ title: "Image uploaded successfully" });
    } catch (err) {
      toast({ title: "Upload failed", variant: "destructive" });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = () => {
    if (!formData.imageUrl || !formData.title) {
      toast({ title: "Image and title required", variant: "destructive" });
      return;
    }
    
    createItem.mutate({ data: formData }, {
      onSuccess: () => {
        refetch();
        setIsDialogOpen(false);
        resetForm();
        toast({ title: "Gallery item added" });
      }
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this image?")) {
      deleteItem.mutate({ id }, {
        onSuccess: () => { refetch(); toast({ title: "Item deleted" }); }
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Gallery Management</h1>
        <Dialog open={isDialogOpen} onOpenChange={(o) => { setIsDialogOpen(o); if(!o) resetForm(); }}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-2" /> Add Image</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add to Gallery</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="border-2 border-dashed rounded-lg p-6 text-center">
                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
                {formData.imageUrl ? (
                  <div className="flex flex-col items-center">
                    <img src={formData.imageUrl.startsWith('/api') ? formData.imageUrl : `/api/storage/objects/${formData.imageUrl}`} alt="preview" className="h-32 object-cover rounded mb-4" />
                    <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} disabled={isUploading}>
                      {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Change Image'}
                    </Button>
                  </div>
                ) : (
                  <div className="cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm font-medium">Click to upload image</p>
                    {isUploading && <p className="text-sm text-primary mt-2">Uploading...</p>}
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <Label>Title</Label>
                <Input value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              </div>
              <div className="flex items-center space-x-2 pt-2">
                <Switch checked={formData.featured} onCheckedChange={c => setFormData({...formData, featured: c})} />
                <Label>Feature on homepage</Label>
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleSubmit} disabled={isUploading || !formData.imageUrl || !formData.title}>Save to Gallery</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {gallery?.map(item => (
          <div key={item.id} className="relative group rounded-lg overflow-hidden border border-border bg-card">
            <img 
              src={item.imageUrl.startsWith('/api') ? item.imageUrl : `/api/storage/objects/${item.imageUrl}`} 
              alt={item.title} 
              className="w-full aspect-square object-cover" 
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4">
              <div className="flex justify-between items-start">
                {item.featured && <span className="bg-primary text-primary-foreground text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">Featured</span>}
                <Button variant="destructive" size="icon" className="h-7 w-7 ml-auto" onClick={() => handleDelete(item.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <div>
                <p className="text-white font-medium text-sm line-clamp-1">{item.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
