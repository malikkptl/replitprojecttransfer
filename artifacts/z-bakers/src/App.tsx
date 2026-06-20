import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { MainLayout } from "@/components/layout/main-layout";
import { AdminLayout } from "@/components/layout/admin-layout";

import Home from "@/pages/home";
import Menu from "@/pages/menu";
import ProductDetail from "@/pages/product-detail";
import CustomCake from "@/pages/custom-cake";
import Gallery from "@/pages/gallery";
import Cart from "@/pages/cart";
import FrontMenu from "@/pages/front-menu";
import OrderConfirmation from "@/pages/order-confirmation";
import CustomOrderConfirmation from "@/pages/custom-order-confirmation";

import AdminDashboard from "@/pages/admin/dashboard";
import AdminOrders from "@/pages/admin/orders";
import AdminCustomOrders from "@/pages/admin/custom-orders";
import AdminProducts from "@/pages/admin/products";
import AdminGallery from "@/pages/admin/gallery";
import AdminPickupSlots from "@/pages/admin/pickup-slots";
import AdminLoyalty from "@/pages/admin/loyalty";
import AdminLogin from "@/pages/admin/login";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Switch>
            <Route path="/admin/login" component={AdminLogin} />

            <Route path="/admin" nest>
              <AdminLayout>
                <Switch>
                  <Route path="/" component={AdminDashboard} />
                  <Route path="/orders" component={AdminOrders} />
                  <Route path="/custom-orders" component={AdminCustomOrders} />
                  <Route path="/products" component={AdminProducts} />
                  <Route path="/gallery" component={AdminGallery} />
                  <Route path="/pickup-slots" component={AdminPickupSlots} />
                  <Route path="/loyalty" component={AdminLoyalty} />
                  <Route component={NotFound} />
                </Switch>
              </AdminLayout>
            </Route>

            <Route path="/" nest>
              <MainLayout>
                <Switch>
                  <Route path="/" component={Home} />
                  <Route path="/menu" component={Menu} />
                  <Route path="/menu/:id" component={ProductDetail} />
                  <Route path="/custom-cake" component={CustomCake} />
                  <Route path="/gallery" component={Gallery} />
                  <Route path="/cart" component={Cart} />
                  <Route path="/front-menu" component={FrontMenu} />
                  <Route path="/order-confirmation/:id" component={OrderConfirmation} />
                  <Route path="/custom-order-confirmation/:id" component={CustomOrderConfirmation} />
                  <Route component={NotFound} />
                </Switch>
              </MainLayout>
            </Route>
          </Switch>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
