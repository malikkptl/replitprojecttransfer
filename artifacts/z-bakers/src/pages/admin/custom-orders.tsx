import { useState } from "react";
import { useListCustomOrders, useUpdateCustomOrderStatus } from "@workspace/api-client-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function AdminCustomOrders() {
  const [statusFilter, setStatusFilter] = useState("all");
  const { data: orders, isLoading } = useListCustomOrders(statusFilter !== "all" ? { status: statusFilter } : undefined);
  const updateStatus = useUpdateCustomOrderStatus();
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  const handleStatusChange = (id: number, newStatus: string) => {
    updateStatus.mutate({ data: { status: newStatus } });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Custom Cake Requests</h1>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Requests</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-muted-foreground animate-pulse">Loading custom requests...</div>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="bg-muted text-muted-foreground">
              <tr>
                <th className="px-6 py-3 font-medium">Req ID</th>
                <th className="px-6 py-3 font-medium">Customer</th>
                <th className="px-6 py-3 font-medium">Details</th>
                <th className="px-6 py-3 font-medium">Pickup Date</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {orders?.map(order => (
                <tr key={order.id} className="hover:bg-muted/50">
                  <td className="px-6 py-4 font-medium">#{order.id}</td>
                  <td className="px-6 py-4">
                    <div>{order.customerName}</div>
                    <div className="text-xs text-muted-foreground">{order.customerPhone}</div>
                  </td>
                  <td className="px-6 py-4 text-xs">
                    <div>{order.size}</div>
                    <div className="text-muted-foreground line-clamp-1">{order.flavor}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div>{format(new Date(order.pickupDate), 'MMM d')}</div>
                  </td>
                  <td className="px-6 py-4">
                    <Select value={order.status} onValueChange={(val) => handleStatusChange(order.id, val)}>
                      <SelectTrigger className="h-8 w-[110px] text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="approved">Approved</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="rejected">Rejected</SelectItem>
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="outline" size="sm" onClick={() => setSelectedOrder(order)}>View Full Details</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Dialog open={!!selectedOrder} onOpenChange={(o) => !o && setSelectedOrder(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">Custom Cake Request #{selectedOrder?.id}</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-6 mt-4">
              <div className="grid grid-cols-2 gap-6 bg-muted/30 p-4 rounded-lg border">
                <div>
                  <h4 className="font-semibold text-muted-foreground mb-1 text-xs uppercase tracking-wider">Customer</h4>
                  <p className="font-medium">{selectedOrder.customerName}</p>
                  <p className="text-sm">{selectedOrder.customerEmail}</p>
                  <p className="text-sm">{selectedOrder.customerPhone}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-muted-foreground mb-1 text-xs uppercase tracking-wider">Pickup Schedule</h4>
                  <p className="font-medium">{format(new Date(selectedOrder.pickupDate), 'PPPP')}</p>
                  <p className="text-sm">{selectedOrder.pickupTime}</p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-lg border-b pb-2 mb-4">Cake Specifications</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground block text-xs">Size</span>
                    <span className="font-medium">{selectedOrder.size}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block text-xs">Flavor</span>
                    <span className="font-medium">{selectedOrder.flavor}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block text-xs">Filling</span>
                    <span className="font-medium">{selectedOrder.filling}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block text-xs">Frosting</span>
                    <span className="font-medium">{selectedOrder.frosting}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-muted-foreground block text-xs">Decoration Style</span>
                    <span className="font-medium">{selectedOrder.decorationType || 'Not specified'}</span>
                  </div>
                </div>
              </div>

              {selectedOrder.customDescription && (
                <div>
                  <h4 className="font-semibold text-sm mb-2">Customer Description</h4>
                  <p className="p-4 bg-muted/50 rounded-lg text-sm border whitespace-pre-wrap leading-relaxed">{selectedOrder.customDescription}</p>
                </div>
              )}

              {selectedOrder.inspirationImageUrl && (
                <div>
                  <h4 className="font-semibold text-sm mb-2">Inspiration Image</h4>
                  <div className="border rounded-lg overflow-hidden max-w-sm">
                    <img 
                      src={selectedOrder.inspirationImageUrl.startsWith('/api') ? selectedOrder.inspirationImageUrl : `/api/storage/objects/${selectedOrder.inspirationImageUrl}`} 
                      alt="Inspiration" 
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
