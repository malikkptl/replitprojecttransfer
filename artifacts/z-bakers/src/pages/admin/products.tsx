import { useState, useRef } from "react";
import {
  useListProducts, useCreateProduct, useUpdateProduct, useDeleteProduct,
  useListCategories, useRequestUploadUrl,
} from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Edit, Trash2, Upload, Loader2, ImageIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const EMPTY_FORM = {
  name: "", description: "", price: 0, categoryId: 0, imageUrl: "",
  isGlutenFree: false, isVegan: false, isNutFree: false, inStock: true, featured: false,
  allergens: "", ingredients: "",
};

export default function AdminProducts() {
  const { data: products, refetch } = useListProducts();
  const { data: categories } = useListCategories();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();
  const requestUploadUrl = useRequestUploadUrl();
  const { toast } = useToast();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({ ...EMPTY_FORM });

  const resetForm = () => {
    setFormData({ ...EMPTY_FORM, categoryId: categories?.[0]?.id ?? 0 });
    setEditingId(null);
  };

  const handleEdit = (product: any) => {
    setFormData({ ...product, categoryId: product.categoryId });
    setEditingId(product.id);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct.mutate({ id }, {
        onSuccess: () => { refetch(); toast({ title: "Product deleted" }); },
      });
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setIsUploading(true);
      const res = await requestUploadUrl.mutateAsync({
        data: { name: file.name, size: file.size, contentType: file.type },
      });
      await fetch(res.uploadURL, {
        method: "PUT",
        body: file,
        headers: { "Content-Type": file.type },
      });
      const imageUrl = `/api/storage/objects/${res.objectPath}`;
      setFormData(prev => ({ ...prev, imageUrl }));
      toast({ title: "Image uploaded" });
    } catch {
      toast({ title: "Upload failed", variant: "destructive" });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const onSubmit = () => {
    if (!formData.name || !formData.description || !formData.price || !formData.categoryId) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }
    if (editingId) {
      updateProduct.mutate({ id: editingId, data: formData }, {
        onSuccess: () => { refetch(); setIsDialogOpen(false); toast({ title: "Product updated" }); },
      });
    } else {
      createProduct.mutate({ data: formData }, {
        onSuccess: () => { refetch(); setIsDialogOpen(false); toast({ title: "Product created" }); },
      });
    }
  };

  const imagePreviewSrc = formData.imageUrl
    ? (formData.imageUrl.startsWith("http") ? formData.imageUrl : formData.imageUrl)
    : null;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Products</h1>
        <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} data-testid="button-add-product">
              <Plus className="w-4 h-4 mr-2" /> Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit Product" : "Add New Product"}</DialogTitle>
            </DialogHeader>

            {/* Image Upload */}
            <div className="pt-2">
              <Label className="mb-2 block">Product Photo</Label>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleFileUpload}
                data-testid="input-product-image"
              />
              <div
                className="border-2 border-dashed rounded-xl overflow-hidden cursor-pointer hover:border-primary/50 transition-colors relative group"
                onClick={() => fileInputRef.current?.click()}
              >
                {imagePreviewSrc ? (
                  <div className="relative">
                    <img
                      src={imagePreviewSrc}
                      alt="Product preview"
                      className="w-full h-44 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      {isUploading
                        ? <Loader2 className="w-6 h-6 text-white animate-spin" />
                        : <><Upload className="w-5 h-5 text-white" /><span className="text-white text-sm font-medium">Change Photo</span></>
                      }
                    </div>
                  </div>
                ) : (
                  <div className="h-44 flex flex-col items-center justify-center gap-3 text-muted-foreground">
                    {isUploading
                      ? <Loader2 className="w-8 h-8 animate-spin text-primary" />
                      : <>
                          <ImageIcon className="w-10 h-10 opacity-40" />
                          <div className="text-center">
                            <p className="text-sm font-medium">Click to upload product photo</p>
                            <p className="text-xs opacity-60 mt-1">PNG, JPG, WEBP — recommended 600x600</p>
                          </div>
                        </>
                    }
                  </div>
                )}
              </div>
              {/* Or paste URL */}
              <div className="mt-2">
                <Label className="text-xs text-muted-foreground">Or paste an image URL</Label>
                <Input
                  className="mt-1"
                  placeholder="https://..."
                  value={formData.imageUrl.startsWith("http") ? formData.imageUrl : ""}
                  onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
                  data-testid="input-image-url"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 py-2">
              <div className="space-y-2 col-span-2 sm:col-span-1">
                <Label>Name <span className="text-destructive">*</span></Label>
                <Input
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  data-testid="input-product-name"
                />
              </div>
              <div className="space-y-2 col-span-2 sm:col-span-1">
                <Label>Category <span className="text-destructive">*</span></Label>
                <Select
                  value={formData.categoryId.toString()}
                  onValueChange={v => setFormData({ ...formData, categoryId: parseInt(v) })}
                >
                  <SelectTrigger data-testid="select-category"><SelectValue placeholder="Select Category" /></SelectTrigger>
                  <SelectContent>
                    {categories?.map(c => (
                      <SelectItem key={c.id} value={c.id.toString()}>{c.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 col-span-2 sm:col-span-1">
                <Label>Price (Rs.) <span className="text-destructive">*</span></Label>
                <Input
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                  data-testid="input-price"
                />
              </div>
              <div className="space-y-2 col-span-2">
                <Label>Description <span className="text-destructive">*</span></Label>
                <Textarea
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  data-testid="input-description"
                />
              </div>
              <div className="space-y-2 col-span-2 sm:col-span-1">
                <Label>Ingredients</Label>
                <Textarea
                  value={formData.ingredients}
                  onChange={e => setFormData({ ...formData, ingredients: e.target.value })}
                />
              </div>
              <div className="space-y-2 col-span-2 sm:col-span-1">
                <Label>Allergens</Label>
                <Textarea
                  value={formData.allergens}
                  onChange={e => setFormData({ ...formData, allergens: e.target.value })}
                />
              </div>

              <div className="col-span-2 flex flex-wrap gap-6 pt-2">
                <div className="flex items-center space-x-2">
                  <Switch checked={formData.inStock} onCheckedChange={c => setFormData({ ...formData, inStock: c })} />
                  <Label>In Stock</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch checked={formData.featured} onCheckedChange={c => setFormData({ ...formData, featured: c })} />
                  <Label>Featured on Homepage</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch checked={formData.isGlutenFree} onCheckedChange={c => setFormData({ ...formData, isGlutenFree: c })} />
                  <Label>Gluten Free</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch checked={formData.isVegan} onCheckedChange={c => setFormData({ ...formData, isVegan: c })} />
                  <Label>Vegan</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch checked={formData.isNutFree} onCheckedChange={c => setFormData({ ...formData, isNutFree: c })} />
                  <Label>Nut Free</Label>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)} data-testid="button-cancel">Cancel</Button>
              <Button
                onClick={onSubmit}
                disabled={createProduct.isPending || updateProduct.isPending || isUploading}
                data-testid="button-save-product"
              >
                {(createProduct.isPending || updateProduct.isPending) ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" />{editingId ? "Saving..." : "Creating..."}</>
                ) : (
                  editingId ? "Save Changes" : "Add Product"
                )}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted text-muted-foreground">
            <tr>
              <th className="px-6 py-3 font-medium">Product</th>
              <th className="px-6 py-3 font-medium">Category</th>
              <th className="px-6 py-3 font-medium">Price</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {products?.map(product => (
              <tr key={product.id} className="hover:bg-muted/50" data-testid={`row-product-${product.id}`}>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg object-cover border border-border"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center border border-border">
                        <ImageIcon className="w-5 h-5 text-muted-foreground" />
                      </div>
                    )}
                    <div>
                      <div className="font-medium">{product.name}</div>
                      {product.featured && (
                        <span className="text-[10px] bg-secondary/20 text-primary px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider">Featured</span>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-muted-foreground">{product.categoryName}</td>
                <td className="px-6 py-4 font-medium">Rs. {Number(product.price).toFixed(2)}</td>
                <td className="px-6 py-4">
                  {product.inStock
                    ? <span className="text-green-600 bg-green-50 border border-green-200 px-2 py-1 rounded text-xs font-medium">In Stock</span>
                    : <span className="text-red-600 bg-red-50 border border-red-200 px-2 py-1 rounded text-xs font-medium">Out of Stock</span>
                  }
                </td>
                <td className="px-6 py-4 text-right">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleEdit(product)}
                    data-testid={`button-edit-product-${product.id}`}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive"
                    onClick={() => handleDelete(product.id)}
                    data-testid={`button-delete-product-${product.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </td>
              </tr>
            ))}
            {(!products || products.length === 0) && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                  No products yet. Click "Add Product" to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
