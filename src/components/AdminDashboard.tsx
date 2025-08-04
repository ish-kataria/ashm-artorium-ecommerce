"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Package,
  ShoppingCart,
  Users,
  Calendar,
  TrendingUp,
  DollarSign,
  Mail,
  Settings,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Search,
  Filter,
  MoreHorizontal,
  CheckCircle,
  XCircle,
  Clock,
  Truck,
  AlertCircle,
  BarChart3,
  Star,
  MessageSquare
} from "lucide-react";

// Enhanced mock data for admin dashboard
const dashboardStats = {
  totalRevenue: 15420,
  totalOrders: 89,
  totalCustomers: 156,
  totalBookings: 34,
  revenueChange: 12.3,
  ordersChange: 8.7,
  customersChange: 15.2,
  bookingsChange: -4.1,
  monthlyRevenue: [8500, 9200, 11200, 13400, 15420],
  topCategories: [
    { name: "Abstract", sales: 45, revenue: 6750 },
    { name: "Landscape", sales: 28, revenue: 4200 },
    { name: "Mixed Media", sales: 16, revenue: 2400 }
  ]
};

const recentOrders = [
  {
    id: "ART-2024-001",
    customer: "Sarah Johnson",
    email: "sarah.j@email.com",
    items: ["Venetian Sunset"],
    total: 750,
    status: "pending",
    date: "2024-12-20",
    shippingAddress: "123 Main St, Minneapolis, MN",
    paymentMethod: "Credit Card"
  },
  {
    id: "ART-2024-002",
    customer: "Mike Chen",
    email: "mike.chen@email.com",
    items: ["Abstract Texture Study", "Cosmic Geode"],
    total: 1100,
    status: "processing",
    date: "2024-12-19",
    shippingAddress: "456 Oak Ave, St. Paul, MN",
    paymentMethod: "PayPal"
  },
  {
    id: "ART-2024-003",
    customer: "Emily Rodriguez",
    email: "emily.r@email.com",
    items: ["Ocean Dreams"],
    total: 550,
    status: "shipped",
    date: "2024-12-18",
    shippingAddress: "789 Pine St, Minnetonka, MN",
    paymentMethod: "Credit Card"
  }
];

const customersList = [
  {
    id: "CUST-001",
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    phone: "(555) 123-4567",
    totalOrders: 3,
    totalSpent: 1850,
    lastOrder: "2024-12-20",
    status: "active",
    joinDate: "2024-08-15",
    location: "Minneapolis, MN"
  },
  {
    id: "CUST-002",
    name: "Mike Chen",
    email: "mike.chen@email.com",
    phone: "(555) 234-5678",
    totalOrders: 2,
    totalSpent: 1650,
    lastOrder: "2024-12-19",
    status: "active",
    joinDate: "2024-09-22",
    location: "St. Paul, MN"
  },
  {
    id: "CUST-003",
    name: "Emily Rodriguez",
    email: "emily.r@email.com",
    phone: "(555) 345-6789",
    totalOrders: 4,
    totalSpent: 2200,
    lastOrder: "2024-12-18",
    status: "vip",
    joinDate: "2024-06-10",
    location: "Minnetonka, MN"
  }
];

const inventoryItems = [
  {
    id: 1,
    title: "Abstract Texture Study",
    price: 450,
    cost: 180,
    stock: 1,
    status: "available",
    category: "Abstract",
    size: "16x20 inches",
    medium: "Mixed Media on Canvas",
    dateCreated: "2024-11-15",
    views: 234,
    likes: 18
  },
  {
    id: 2,
    title: "Venetian Sunset",
    price: 750,
    cost: 300,
    stock: 1,
    status: "available",
    category: "Landscape",
    size: "24x30 inches",
    medium: "Acrylic on Canvas",
    dateCreated: "2024-10-28",
    views: 456,
    likes: 32
  },
  {
    id: 3,
    title: "Cosmic Geode",
    price: 650,
    cost: 260,
    stock: 0,
    status: "sold",
    category: "Abstract",
    size: "20x24 inches",
    medium: "Mixed Media with Resin",
    dateCreated: "2024-11-03",
    views: 189,
    likes: 24
  }
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isAddingItem, setIsAddingItem] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
      case "shipped":
      case "available":
      case "active":
        return "bg-green-100 text-green-800";
      case "processing":
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "cancelled":
      case "sold":
        return "bg-red-100 text-red-800";
      case "vip":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const filteredOrders = recentOrders.filter(order => {
    const matchesSearch = order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredCustomers = customersList.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || customer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    // In real app, this would update the backend
    console.log(`Updating order ${orderId} to status: ${newStatus}`);
  };

  return (
    <div className="space-y-8">
      {/* Enhanced Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900">${dashboardStats.totalRevenue.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
            <div className="mt-2 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-green-600">+{dashboardStats.revenueChange}%</span>
              <span className="text-gray-500 ml-1">vs last month</span>
            </div>
            <div className="mt-2 h-2 bg-gray-200 rounded-full">
              <div className="h-2 bg-green-500 rounded-full" style={{ width: '75%' }}></div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardStats.totalOrders}</p>
              </div>
              <ShoppingCart className="h-8 w-8 text-blue-600" />
            </div>
            <div className="mt-2 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-green-600">+{dashboardStats.ordersChange}%</span>
              <span className="text-gray-500 ml-1">vs last month</span>
            </div>
            <div className="mt-2 h-2 bg-gray-200 rounded-full">
              <div className="h-2 bg-blue-500 rounded-full" style={{ width: '65%' }}></div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Customers</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardStats.totalCustomers}</p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
            <div className="mt-2 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-green-600">+{dashboardStats.customersChange}%</span>
              <span className="text-gray-500 ml-1">vs last month</span>
            </div>
            <div className="mt-2 h-2 bg-gray-200 rounded-full">
              <div className="h-2 bg-purple-500 rounded-full" style={{ width: '80%' }}></div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Class Bookings</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardStats.totalBookings}</p>
              </div>
              <Calendar className="h-8 w-8 text-orange-600" />
            </div>
            <div className="mt-2 flex items-center text-sm">
              <span className="text-red-600">-{Math.abs(dashboardStats.bookingsChange)}%</span>
              <span className="text-gray-500 ml-1">vs last month</span>
            </div>
            <div className="mt-2 h-2 bg-gray-200 rounded-full">
              <div className="h-2 bg-orange-500 rounded-full" style={{ width: '45%' }}></div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Dashboard Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Orders */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Recent Orders
                  <Button variant="outline" size="sm" onClick={() => setActiveTab("orders")}>
                    View All
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.slice(0, 3).map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{order.id}</p>
                        <p className="text-sm text-gray-600">{order.customer}</p>
                        <p className="text-xs text-gray-500">{order.items.join(", ")}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">${order.total}</p>
                        <Badge className={getStatusColor(order.status)}>
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Categories */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Top Categories
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dashboardStats.topCategories.map((category, index) => (
                    <div key={category.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{category.name}</p>
                          <p className="text-sm text-gray-600">{category.sales} sales</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">${category.revenue.toLocaleString()}</p>
                        <div className="w-16 h-2 bg-gray-200 rounded-full mt-1">
                          <div
                            className="h-2 bg-blue-500 rounded-full"
                            style={{ width: `${(category.sales / 50) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button className="h-auto p-4 justify-start" onClick={() => setActiveTab("inventory")}>
                  <Plus className="h-5 w-5 mr-3" />
                  <div className="text-left">
                    <p className="font-medium">Add New Artwork</p>
                    <p className="text-sm opacity-80">Upload and list new pieces</p>
                  </div>
                </Button>

                <Button variant="outline" className="h-auto p-4 justify-start" onClick={() => setActiveTab("orders")}>
                  <Package className="h-5 w-5 mr-3" />
                  <div className="text-left">
                    <p className="font-medium">Process Orders</p>
                    <p className="text-sm opacity-80">Review pending orders</p>
                  </div>
                </Button>

                <Button variant="outline" className="h-auto p-4 justify-start" onClick={() => setActiveTab("customers")}>
                  <Mail className="h-5 w-5 mr-3" />
                  <div className="text-left">
                    <p className="font-medium">Send Newsletter</p>
                    <p className="text-sm opacity-80">Contact your customers</p>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Enhanced Orders Tab */}
        <TabsContent value="orders" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <CardTitle>Order Management</CardTitle>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search orders..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 w-64"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="processing">Processing</SelectItem>
                      <SelectItem value="shipped">Shipped</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredOrders.map((order) => (
                  <div key={order.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-4">
                        <div>
                          <p className="font-medium text-gray-900">{order.id}</p>
                          <p className="text-sm text-gray-600">{order.customer}</p>
                          <p className="text-xs text-gray-500">{order.email}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Items: {order.items.join(", ")}</p>
                          <p className="text-xs text-gray-500">Payment: {order.paymentMethod}</p>
                          <p className="text-xs text-gray-500">Date: {new Date(order.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">${order.total}</p>
                          <Badge className={getStatusColor(order.status)}>
                            {order.status}
                          </Badge>
                        </div>
                        <div className="flex gap-1">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Order Details - {order.id}</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <h4 className="font-medium mb-2">Customer Information</h4>
                                    <p className="text-sm text-gray-600">Name: {order.customer}</p>
                                    <p className="text-sm text-gray-600">Email: {order.email}</p>
                                    <p className="text-sm text-gray-600">Address: {order.shippingAddress}</p>
                                  </div>
                                  <div>
                                    <h4 className="font-medium mb-2">Order Information</h4>
                                    <p className="text-sm text-gray-600">Date: {new Date(order.date).toLocaleDateString()}</p>
                                    <p className="text-sm text-gray-600">Payment: {order.paymentMethod}</p>
                                    <p className="text-sm text-gray-600">Total: ${order.total}</p>
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-medium mb-2">Items</h4>
                                  <ul className="text-sm text-gray-600">
                                    {order.items.map((item, idx) => (
                                      <li key={idx}>• {item}</li>
                                    ))}
                                  </ul>
                                </div>
                                <div className="flex gap-2">
                                  <Select defaultValue={order.status} onValueChange={(value) => updateOrderStatus(order.id, value)}>
                                    <SelectTrigger className="w-40">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="pending">Pending</SelectItem>
                                      <SelectItem value="processing">Processing</SelectItem>
                                      <SelectItem value="shipped">Shipped</SelectItem>
                                      <SelectItem value="delivered">Delivered</SelectItem>
                                    </SelectContent>
                                  </Select>
                                  <Button size="sm">
                                    <Mail className="h-4 w-4 mr-2" />
                                    Email Customer
                                  </Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Enhanced Inventory Tab */}
        <TabsContent value="inventory" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Inventory Management</CardTitle>
                <Dialog open={isAddingItem} onOpenChange={setIsAddingItem}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Artwork
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Add New Artwork</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Title</Label>
                          <Input placeholder="Artwork title" />
                        </div>
                        <div>
                          <Label>Price</Label>
                          <Input type="number" placeholder="0.00" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Category</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="abstract">Abstract</SelectItem>
                              <SelectItem value="landscape">Landscape</SelectItem>
                              <SelectItem value="mixed-media">Mixed Media</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label>Medium</Label>
                          <Input placeholder="e.g., Acrylic on Canvas" />
                        </div>
                      </div>
                      <div>
                        <Label>Description</Label>
                        <Textarea placeholder="Describe the artwork..." />
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setIsAddingItem(false)}>
                          Cancel
                        </Button>
                        <Button onClick={() => setIsAddingItem(false)}>
                          Add Artwork
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {inventoryItems.map((item) => (
                  <div key={item.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                          <Package className="h-6 w-6 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{item.title}</p>
                          <p className="text-sm text-gray-600">{item.category} • {item.size}</p>
                          <p className="text-xs text-gray-500">{item.medium}</p>
                          <div className="flex items-center gap-4 mt-1">
                            <div className="flex items-center gap-1">
                              <Eye className="h-3 w-3 text-gray-400" />
                              <span className="text-xs text-gray-500">{item.views}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 text-gray-400" />
                              <span className="text-xs text-gray-500">{item.likes}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">${item.price}</p>
                          <p className="text-sm text-gray-600">Cost: ${item.cost}</p>
                          <Badge className={getStatusColor(item.status)}>
                            {item.status}
                          </Badge>
                        </div>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Enhanced Customers Tab */}
        <TabsContent value="customers" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <CardTitle>Customer Management</CardTitle>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search customers..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 w-64"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="vip">VIP</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm">
                    <Mail className="h-4 w-4 mr-2" />
                    Send Newsletter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredCustomers.map((customer) => (
                  <div key={customer.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                          <Users className="h-6 w-6 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{customer.name}</p>
                          <p className="text-sm text-gray-600">{customer.email}</p>
                          <p className="text-xs text-gray-500">{customer.phone} • {customer.location}</p>
                          <p className="text-xs text-gray-500">Member since: {new Date(customer.joinDate).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-center">
                          <p className="text-sm font-medium text-gray-900">{customer.totalOrders}</p>
                          <p className="text-xs text-gray-500">Orders</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm font-medium text-gray-900">${customer.totalSpent.toLocaleString()}</p>
                          <p className="text-xs text-gray-500">Total Spent</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm font-medium text-gray-900">{new Date(customer.lastOrder).toLocaleDateString()}</p>
                          <p className="text-xs text-gray-500">Last Order</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(customer.status)}>
                            {customer.status}
                          </Badge>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Mail className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MessageSquare className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="h-32 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg flex items-end justify-around p-4">
                    {dashboardStats.monthlyRevenue.map((revenue, index) => (
                      <div key={index} className="flex flex-col items-center">
                        <div
                          className="bg-blue-500 rounded-t"
                          style={{
                            width: '20px',
                            height: `${(revenue / Math.max(...dashboardStats.monthlyRevenue)) * 80}px`
                          }}
                        ></div>
                        <span className="text-xs text-gray-600 mt-1">
                          {new Date(2024, index + 7).toLocaleDateString('en', { month: 'short' })}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Monthly Revenue Growth</p>
                    <p className="text-lg font-semibold text-green-600">+18.5% this quarter</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Popular Artworks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {inventoryItems
                    .sort((a, b) => b.views - a.views)
                    .slice(0, 3)
                    .map((item, index) => (
                    <div key={item.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs font-medium">
                          {index + 1}
                        </span>
                        <div>
                          <p className="text-sm font-medium">{item.title}</p>
                          <p className="text-xs text-gray-600">{item.views} views • {item.likes} likes</p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(item.status)}>
                        {item.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Key Performance Indicators</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">92%</p>
                  <p className="text-sm text-gray-600">Customer Satisfaction</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">$485</p>
                  <p className="text-sm text-gray-600">Average Order Value</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <p className="text-2xl font-bold text-purple-600">3.2</p>
                  <p className="text-sm text-gray-600">Orders per Customer</p>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <p className="text-2xl font-bold text-orange-600">89%</p>
                  <p className="text-sm text-gray-600">Artwork Sell-through Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
