import { useState } from "react";
import { useListProducts, useCreateProduct, useUpdateProduct, useDeleteProduct, useListCategories } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminProducts() {
  const { data: products, refetch } = useListProducts();
  const { data: categories } = useListCategories();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();
  const { toast } = useToast();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  
  const [formData, setFormData] = useState({
    name: "", description: "", price: 0, categoryId: 0, imageUrl: "",
    isGlutenFree: false, isVegan: false, isNutFree: false, inStock: true, featured: false,
    allergens: "", ingredients: ""
  });

  const resetForm = () => {
    setFormData({
      name: "", description: "", price: 0, categoryId: categories?.[0]?.id || 0, imageUrl: "",
      isGlutenFree: false, isVegan: false, isNutFree: false, inStock: true, featured: false,
      allergens: "", ingredients: ""
    });
    setEditingId(null);
  };

  const handleEdit = (product: any) => {
    setFormData({
      ...product,
      categoryId: product.categoryId,
    });
    setEditingId(product.id);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct.mutate({ id }, {
        onSuccess: () => { refetch(); toast({ title: "Product deleted" }); }
      });
    }
  };

  const onSubmit = () => {
    if (editingId) {
      updateProduct.mutate({ id: editingId, data: formData }, {
        onSuccess: () => { refetch(); setIsDialogOpen(false); toast({ title: "Product updated" }); }
      });
    } else {
      createProduct.mutate({ data: formData }, {
        onSuccess: () => { refetch(); setIsDialogOpen(false); toast({ title: "Product created" }); }
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Products</h1>
        <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open); if(!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}><Plus className="w-4 h-4 mr-2" /> Add Product</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingId ? 'Edit Product' : 'Add New Product'}</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2 col-span-2 sm:col-span-1">
                <Label>Name</Label>
                <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="space-y-2 col-span-2 sm:col-span-1">
                <Label>Category</Label>
                <Select value={formData.categoryId.toString()} onValueChange={v => setFormData({...formData, categoryId: parseInt(v)})}>
                  <SelectTrigger><SelectValue placeholder="Select Category" /></SelectTrigger>
                  <SelectContent>
                    {categories?.map(c => <SelectItem key={c.id} value={c.id.toString()}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 col-span-2 sm:col-span-1">
                <Label>Price ($)</Label>
                <Input type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} />
              </div>
              <div className="space-y-2 col-span-2 sm:col-span-1">
                <Label>Image URL</Label>
                <Input value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
              </div>
              <div className="space-y-2 col-span-2">
                <Label>Description</Label>
                <Textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              </div>
              
              <div className="space-y-2 col-span-2 sm:col-span-1">
                <Label>Ingredients</Label>
                <Textarea value={formData.ingredients} onChange={e => setFormData({...formData, ingredients: e.target.value})} />
              </div>
              <div className="space-y-2 col-span-2 sm:col-span-1">
                <Label>Allergens</Label>
                <Textarea value={formData.allergens} onChange={e => setFormData({...formData, allergens: e.target.value})} />
              </div>

              <div className="col-span-2 flex flex-wrap gap-6 pt-2">
                <div className="flex items-center space-x-2">
                  <Switch checked={formData.inStock} onCheckedChange={c => setFormData({...formData, inStock: c})} />
                  <Label>In Stock</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch checked={formData.featured} onCheckedChange={c => setFormData({...formData, featured: c})} />
                  <Label>Featured</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch checked={formData.isGlutenFree} onCheckedChange={c => setFormData({...formData, isGlutenFree: c})} />
                  <Label>Gluten Free</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch checked={formData.isVegan} onCheckedChange={c => setFormData({...formData, isVegan: c})} />
                  <Label>Vegan</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch checked={formData.isNutFree} onCheckedChange={c => setFormData({...formData, isNutFree: c})} />
                  <Label>Nut Free</Label>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button onClick={onSubmit}>{editingId ? 'Update' : 'Create'}</Button>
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
              <tr key={product.id} className="hover:bg-muted/50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={product.imageUrl} alt="" className="w-10 h-10 rounded object-cover" />
                    <div className="font-medium">{product.name}</div>
                  </div>
                </td>
                <td className="px-6 py-4">{product.categoryName}</td>
                <td className="px-6 py-4">${product.price.toFixed(2)}</td>
                <td className="px-6 py-4">
                  {product.inStock ? 
                    <span className="text-green-600 bg-green-100 px-2 py-1 rounded text-xs">In Stock</span> : 
                    <span className="text-red-600 bg-red-100 px-2 py-1 rounded text-xs">Out of Stock</span>}
                </td>
                <td className="px-6 py-4 text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(product)}><Edit className="w-4 h-4" /></Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(product.id)}><Trash2 className="w-4 h-4" /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
