import { useState } from "react";
import { useListPickupSlots, useCreatePickupSlot, useUpdatePickupSlot, useDeletePickupSlot } from "@workspace/api-client-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Plus, Trash2, Edit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminPickupSlots() {
  const { data: slots, refetch } = useListPickupSlots();
  const createSlot = useCreatePickupSlot();
  const updateSlot = useUpdatePickupSlot();
  const deleteSlot = useDeletePickupSlot();
  const { toast } = useToast();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: "10:00 AM",
    maxOrders: 5,
    isBlocked: false,
    note: ""
  });

  const resetForm = () => {
    setFormData({
      date: new Date().toISOString().split('T')[0],
      time: "10:00 AM",
      maxOrders: 5,
      isBlocked: false,
      note: ""
    });
    setEditingId(null);
  };

  const handleSubmit = () => {
    if (editingId) {
      updateSlot.mutate({ 
        id: editingId, 
        data: { maxOrders: formData.maxOrders, isBlocked: formData.isBlocked, note: formData.note } 
      }, {
        onSuccess: () => { refetch(); setIsDialogOpen(false); toast({ title: "Slot updated" }); }
      });
    } else {
      createSlot.mutate({ data: formData }, {
        onSuccess: () => { refetch(); setIsDialogOpen(false); toast({ title: "Slot created" }); }
      });
    }
  };

  const handleEdit = (slot: any) => {
    setFormData({
      date: slot.date,
      time: slot.time,
      maxOrders: slot.maxOrders,
      isBlocked: slot.isBlocked,
      note: slot.note || ""
    });
    setEditingId(slot.id);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this slot?")) {
      deleteSlot.mutate({ id }, {
        onSuccess: () => { refetch(); toast({ title: "Slot deleted" }); }
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Pickup Slots</h1>
        <Dialog open={isDialogOpen} onOpenChange={(o) => { setIsDialogOpen(o); if(!o) resetForm(); }}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}><Plus className="w-4 h-4 mr-2" /> Add Slot</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingId ? 'Edit Slot' : 'Add Pickup Slot'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} disabled={!!editingId} />
                </div>
                <div className="space-y-2">
                  <Label>Time</Label>
                  <Input type="text" value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} disabled={!!editingId} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Max Orders</Label>
                <Input type="number" min="1" value={formData.maxOrders} onChange={e => setFormData({...formData, maxOrders: parseInt(e.target.value)})} />
              </div>
              <div className="space-y-2">
                <Label>Admin Note (Optional)</Label>
                <Input value={formData.note} onChange={e => setFormData({...formData, note: e.target.value})} />
              </div>
              <div className="flex items-center space-x-2 pt-2">
                <Switch checked={formData.isBlocked} onCheckedChange={c => setFormData({...formData, isBlocked: c})} />
                <Label>Block this slot</Label>
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleSubmit}>{editingId ? 'Update' : 'Create'}</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted text-muted-foreground">
            <tr>
              <th className="px-6 py-3 font-medium">Date</th>
              <th className="px-6 py-3 font-medium">Time</th>
              <th className="px-6 py-3 font-medium">Capacity</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {slots?.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).map(slot => (
              <tr key={slot.id} className="hover:bg-muted/50">
                <td className="px-6 py-4 font-medium">{format(new Date(slot.date), 'MMM d, yyyy')}</td>
                <td className="px-6 py-4">{slot.time}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${slot.currentOrders >= slot.maxOrders ? 'bg-red-500' : 'bg-green-500'}`} 
                        style={{ width: `${(slot.currentOrders / slot.maxOrders) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-muted-foreground">{slot.currentOrders}/{slot.maxOrders}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  {slot.isBlocked ? (
                    <span className="text-red-600 bg-red-100 px-2 py-1 rounded text-xs font-medium">Blocked</span>
                  ) : slot.currentOrders >= slot.maxOrders ? (
                    <span className="text-amber-600 bg-amber-100 px-2 py-1 rounded text-xs font-medium">Full</span>
                  ) : (
                    <span className="text-green-600 bg-green-100 px-2 py-1 rounded text-xs font-medium">Available</span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(slot)}><Edit className="w-4 h-4" /></Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(slot.id)}><Trash2 className="w-4 h-4" /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
